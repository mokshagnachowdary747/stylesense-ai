from fastapi import APIRouter, Query
from typing import Optional
from backend.services.fashion_service import fashion_service
from backend.services.shopping_service import shopping_service

router = APIRouter(prefix="/api", tags=["Catalog"])

@router.get("/catalog")
async def get_catalog(
    gender: Optional[str] = Query(None, description="men, women, unisex"),
    category: Optional[str] = Query(None, description="Shirt, Trousers, Sneakers, etc."),
    style: Optional[str] = Query(None, description="Casual, Formal, Streetwear, etc."),
    store: Optional[str] = Query(None, description="myntra, ajio, tatacliq"),
    age_group: Optional[str] = Query(None, description="teens, young_adult, mid_adult, mature"),
    max_price: Optional[int] = Query(None, description="Filter items below or equal to this price in INR")
):
    catalog = fashion_service.get_catalog()
    filtered = []

    for raw_item in catalog:
        item = shopping_service.enrich_product(raw_item)
        if gender and gender.lower() != "all" and item.get("gender") not in [gender.lower(), "unisex"]:
            continue
        if category and category.lower() != "all" and item.get("category", "").lower() != category.lower():
            continue
        if style and style.lower() != "all":
            item_styles = [s.lower() for s in item.get("style", [])]
            if style.lower() not in item_styles:
                continue
        if store and store.lower() != "all":
            item_store = item.get("store", "").lower()
            offers = item.get("store_offers", [])
            has_store = item_store == store.lower() or any(o.get("store_id") == store.lower() for o in offers)
            if not has_store:
                continue
        if age_group and age_group.lower() != "all":
            item_ages = [a.lower() for a in item.get("age_groups", [])]
            if age_group.lower() not in item_ages:
                continue
        if max_price and item.get("price", 0) > max_price:
            continue
        filtered.append(item)

    return {
        "status": "success",
        "demo_mode": True,
        "count": len(filtered),
        "data": filtered
    }
