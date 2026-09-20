from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class OutfitResponseSchema(BaseModel):
    status: str
    data: Dict[str, Any]
