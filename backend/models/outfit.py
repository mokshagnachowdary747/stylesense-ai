from dataclasses import dataclass
from typing import List, Optional, Dict, Any
from .product import ProductModel

@dataclass
class OutfitModel:
    id: str
    name: str
    style: str
    occasion: str
    color_palette: List[Dict[str, str]]
    top: Dict[str, Any]
    bottom: Dict[str, Any]
    shoes: Dict[str, Any]
    estimated_budget: int
    is_within_budget: bool
    budget_status_message: str
    ai_recommendation_score: int
    score_breakdown: Dict[str, Any]
    why_this_works: str
    image: str
    accessory: Optional[Dict[str, Any]] = None
    demo: bool = True
