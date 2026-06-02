from datetime import time, datetime, timedelta
from typing import List, Dict, Tuple, Optional
from ..models import POI
from .routing import get_travel_time_between_pois, find_nearest_poi
from .scoring import calculate_poi_score, apply_diversity_penalty


def schedule_day(
    pois: List[POI],
    start_time: time,
    end_time: time,
    constraints: Dict[str, bool],
    interests: List[str],
    selected_ids: set,
    lunch_break_duration: int = 45
) -> Tuple[List[Dict], set]:
    schedule = []
    current_selected = set(selected_ids)
    
    available_minutes = (
        datetime.combine(datetime.min, end_time) - 
        datetime.combine(datetime.min, start_time)
    ).seconds // 60
    
    current_time = datetime.combine(datetime.min, start_time)
    end_datetime = datetime.combine(datetime.min, end_time)
    
    current_lat, current_lon = 30.8245, 78.0345
    
    lunch_scheduled = False
    lunch_time = time(12, 30)
    
    scores = {}
    for poi in pois:
        if poi.id not in current_selected:
            scores[poi.id] = calculate_poi_score(poi, interests, constraints)
    
    while current_time < end_datetime:
        if not lunch_scheduled and current_time.time() >= lunch_time:
            lunch_end = current_time + timedelta(minutes=lunch_break_duration)
            if lunch_end.time() <= end_time:
                schedule.append({
                    "type": "lunch",
                    "start": current_time.time(),
                    "end": lunch_end.time(),
                    "poi_id": None,
                    "poi_name": "Lunch Break",
                    "travel_min": 0,
                    "cost_est": 200
                })
                current_time = lunch_end
                lunch_scheduled = True
                continue
        
        scores = apply_diversity_penalty(scores, pois, list(current_selected))
        
        if not scores:
            break
        
        best_poi_id = max(scores, key=scores.get)
        best_poi = next((p for p in pois if p.id == best_poi_id), None)
        
        if not best_poi:
            del scores[best_poi_id]
            continue
        
        travel_time = get_travel_time_between_pois(
            current_lat, current_lon, best_poi.lat, best_poi.lon
        )
        
        visit_start = current_time + timedelta(minutes=travel_time)
        visit_end = visit_start + timedelta(minutes=best_poi.avg_duration_min)
        
        if visit_end.time() > end_time:
            del scores[best_poi_id]
            continue
        
        schedule.append({
            "type": "poi",
            "start": visit_start.time(),
            "end": visit_end.time(),
            "poi_id": best_poi.id,
            "poi_name": best_poi.name,
            "travel_min": travel_time,
            "cost_est": best_poi.typical_cost
        })
        
        current_selected.add(best_poi_id)
        current_time = visit_end
        current_lat, current_lon = best_poi.lat, best_poi.lon
        
        del scores[best_poi_id]
    
    return schedule, current_selected


def create_itinerary(
    pois: List[POI],
    num_days: int,
    start_time: time,
    end_time: time,
    constraints: Dict[str, bool],
    interests: List[str]
) -> List[Dict]:
    days = []
    selected_ids = set()
    
    city_pois = [p for p in pois if p.city in ["Dehradun", "Mussoorie", "Rishikesh"]]
    
    for day_index in range(num_days):
        day_schedule, selected_ids = schedule_day(
            city_pois,
            start_time,
            end_time,
            constraints,
            interests,
            selected_ids
        )
        
        days.append({
            "day_index": day_index + 1,
            "slots": day_schedule
        })
    
    return days


def calculate_summary(days: List[Dict]) -> Dict:
    total_cost = 0
    total_travel_min = 0
    total_pois = 0
    
    for day in days:
        for slot in day["slots"]:
            total_cost += slot.get("cost_est", 0)
            total_travel_min += slot.get("travel_min", 0)
            if slot.get("poi_id"):
                total_pois += 1
    
    return {
        "total_cost": total_cost,
        "total_travel_min": total_travel_min,
        "total_pois": total_pois,
        "days_count": len(days)
    }