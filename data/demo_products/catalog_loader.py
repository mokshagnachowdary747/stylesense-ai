import os
import json
from typing import List, Dict, Any

DATA_DIR = os.path.dirname(os.path.abspath(__file__))
CATALOG_FILE = os.path.join(DATA_DIR, "demo_products.json")

def load_demo_products() -> List[Dict[str, Any]]:
    """Loads all local demo products."""
    if not os.path.exists(CATALOG_FILE):
        return []
    with open(CATALOG_FILE, "r", encoding="utf-8") as f:
        return json.load(f)
