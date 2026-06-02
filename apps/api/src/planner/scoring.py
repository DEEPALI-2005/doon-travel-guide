from typing import List, Dict, Any
from ..models import POI


def calculate_poi_score(
    poi: POI,
    interests: List[str],
    constraints: Dict[str, bool],
    selected_categories: List[str] = None
) -> float:
    score = 0.0
    
    if interests:
        poi_tags = poi.tags or []
        matching_tags = set(interests) & set(poi_tags)
        score += len(matching_tags) * 10
    
    if selected_categories and poi.category in selected_categories:
        score += 15
    
    if constraints.get("senior_friendly"):
        if poi.category in ["museum", "spiritual", "shopping", "food"]:
            score += 5
        if poi.category in ["adventure", "wildlife"]:
            score -= 10
    
    if constraints.get("avoid_trekking"):
        if "trek" in (poi.tags or []):
            score -= 20
    
    if constraints.get("indoor_only"):
        if poi.category in ["museum", "spiritual", "shopping", "food"]:
            score += 5
        if poi.category in ["nature", "adventure", "wildlife"]:
            score -= 10
    
    time_multipliers = {
        "morning": {"morning": 1.2, "afternoon": 1.0, "evening": 0.8},
        "afternoon": {"morning": 0.8, "afternoon": 1.2, "evening": 1.0},
        "evening": {"morning": 0.8, "afternoon": 1.0, "evening": 1.2}
    }
    
    return max(0, score)


def apply_diversity_penalty(
    scores: Dict[str, float],
    pois: List[POI],
    selected_poi_ids: List[str],
    penalty_weight: float = 5.0
) -> Dict[str, float]:
    if not selected_poi_ids:
        return scores
    
    selected_pois = [p for p in pois if p.id in selected_poi_ids]
    selected_categories = [p.category for p in selected_pois]
    
    adjusted_scores = scores.copy()
    for poi in pois:
        if poi.id in adjusted_scores:
            category_count = selected_categories.count(poi.category)
            adjusted_scores[poi.id] -= category_count * penalty_weight
    
    return adjusted_scores