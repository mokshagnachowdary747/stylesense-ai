from dataclasses import dataclass, field
from typing import List, Optional

@dataclass
class UserModel:
    id: str
    preferred_styles: List[str] = field(default_factory=list)
    saved_outfit_ids: List[str] = field(default_factory=list)
