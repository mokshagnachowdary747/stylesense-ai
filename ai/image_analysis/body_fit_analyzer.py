"""
(Deprecated) Body Fit Analyzer module.
The fit recommendation system has been completely removed in favor of ageless,
body-neutral styling and pure color harmony.
"""

from typing import Dict, Any

FIT_PROFILES: Dict[str, Any] = {}
WOMEN_FIT_PROFILES: Dict[str, Any] = {}

def analyze_body_from_pil(image_bytes: bytes, gender: str = "men") -> Dict[str, Any]:
    """Deprecated stub returning empty dict."""
    return {}

def get_default_body_fit(gender: str = "men") -> Dict[str, Any]:
    """Deprecated stub returning empty dict."""
    return {}

