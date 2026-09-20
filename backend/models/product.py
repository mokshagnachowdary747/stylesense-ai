from dataclasses import dataclass, field
from typing import List, Optional

@dataclass
class ProductModel:
    id: str
    name: str
    category: str
    gender: str
    color: str
    hex: str
    style: List[str]
    occasion: List[str]
    price: int
    fit: str
    season: List[str]
    image: str
    description: str
    demo: bool = True
    brand: str = "StyleSense Select"
    store: str = "Myntra"
    store_url: str = ""
    original_price: Optional[int] = None
    discount: str = ""
    rating: float = 4.3
    store_offers: List[Dict[str, Any]] = field(default_factory=list)
    age_groups: List[str] = field(default_factory=lambda: ["young_adult", "mid_adult"])
    target_age_min: int = 16
    target_age_max: int = 65
