import math
from typing import Tuple


def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371
    
    lat1_rad = math.radians(lat1)
    lat2_rad = math.radians(lat2)
    delta_lat = math.radians(lat2 - lat1)
    delta_lon = math.radians(lon2 - lon1)
    
    a = math.sin(delta_lat / 2) ** 2 + \
        math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(delta_lon / 2) ** 2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    
    return R * c


def estimate_travel_time(distance_km: float, is_highway: bool = False) -> int:
    avg_speed = 40 if is_highway else 20
    travel_time_hours = distance_km / avg_speed
    return int(travel_time_hours * 60)


def get_travel_time_between_pois(poi1_lat: float, poi1_lon: float, poi2_lat: float, poi2_lon: float) -> int:
    distance = haversine_distance(poi1_lat, poi1_lon, poi2_lat, poi2_lon)
    is_highway = distance > 10
    return estimate_travel_time(distance, is_highway)


def find_nearest_poi(
    current_lat: float,
    current_lon: float,
    candidate_pois: list,
    selected_ids: set
) -> Tuple[object, int]:
    nearest_poi = None
    min_travel_time = float('inf')
    
    for poi in candidate_pois:
        if poi.id in selected_ids:
            continue
        
        travel_time = get_travel_time_between_pois(
            current_lat, current_lon, poi.lat, poi.lon
        )
        
        if travel_time < min_travel_time:
            min_travel_time = travel_time
            nearest_poi = poi
    
    return nearest_poi, min_travel_time