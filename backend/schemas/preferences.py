from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class UserPreferencesSchema(BaseModel):
    gender: Optional[str] = "men"
    age: Optional[int] = 24
    age_group: Optional[str] = "young_adult"
    styles: List[str] = ["Casual"]
    occasion: str = "Daily Wear"
    budget: int = 5000
    fit: str = "Regular"
    season: str = "All-Season"
    optimal_fit: Optional[str] = None
    preferred_colors: List[str] = []
    avoided_colors: List[str] = []

class RecommendRequestSchema(BaseModel):
    preferences: UserPreferencesSchema
    photo_analysis: Optional[Dict[str, Any]] = None
    count: Optional[int] = 24
    offset: Optional[int] = 0
    style_filter: Optional[str] = None
    occasion_filter: Optional[str] = None
    diversity_boost: Optional[bool] = True
    exclude_item_ids: Optional[List[str]] = None

class CustomizeRequestSchema(BaseModel):
    outfit: Dict[str, Any]
    action: str
    options: Optional[Dict[str, Any]] = None

class CompleteLookRequestSchema(BaseModel):
    product_id: str

class BuildCustomOutfitSchema(BaseModel):
    top_id: str
    bottom_id: Optional[str] = None
    shoes_id: Optional[str] = None
    accessory_id: Optional[str] = None
    name: Optional[str] = "Custom Curated Ensemble"
    occasion: Optional[str] = "Daily Wear"
    style: Optional[str] = "Smart Casual"

class SaveVsSplurgeRequestSchema(BaseModel):
    outfit: Dict[str, Any]

