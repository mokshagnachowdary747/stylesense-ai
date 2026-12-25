from pydantic import BaseModel, Field
from typing import Dict, Any, Optional, List

class VtonGenerateRequest(BaseModel):
    outfit: Dict[str, Any]
    pose: Optional[str] = Field("runway_editorial", description="runway_editorial, studio_standing, casual_street, cocktail_gala")
    environment: Optional[str] = Field("luxury_studio", description="luxury_studio, minimalist_loft, metropolitan_street, sunset_horizon")
    gender: Optional[str] = Field("men", description="men, women, unisex")

class VtonPreset(BaseModel):
    id: str
    name: str
    description: str
    icon: Optional[str] = None

class VtonPresetsResponse(BaseModel):
    poses: List[VtonPreset]
    environments: List[VtonPreset]
