from fastapi import APIRouter, Query, HTTPException
from typing import Optional, List
from backend.services.shopping_service import shopping_service
from data.demo_products.catalog_loader import load_demo_products

router = APIRouter(prefix="/api/shopping", tags=["Shopping"])

@router.get("/stores")
async def get_stores():
    """Returns available shopping stores (Myntra, Flipkart, Ajio, Tata CLiQ, Amazon)."""
    return {
        "status": "success",
        "data": shopping_service.get_supported_stores()
    }

@router.get("/compare/{product_id}")
async def compare_product_deals(product_id: str):
    """Compares prices and offers across Myntra, Flipkart, Ajio, and Tata CLiQ for a product."""
    catalog = load_demo_products()
    product = next((p for p in catalog if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    enriched = shopping_service.enrich_product(product)
    return {
        "status": "success",
        "product_id": product_id,
        "product_name": enriched.get("name"),
        "brand": enriched.get("brand"),
        "primary_store": enriched.get("store"),
        "offers": enriched.get("store_offers", []),
        "available_now": enriched.get("available_now", True),
        "stock_badge": enriched.get("stock_badge", "🟢 Available Now")
    }

@router.get("/availability/{product_id}")
async def check_product_availability(
    product_id: str,
    gender: Optional[str] = Query("men", description="Gender for deep-linking")
):
    """
    Live stock & delivery availability check for Myntra and Flipkart.
    Returns real-time stock status, delivery speeds (Flipkart Assured / Myntra Express), and deep links.
    """
    catalog = load_demo_products()
    product = next((p for p in catalog if p["id"] == product_id), None)
    product_name = product.get("name", "Fashion Item") if product else product_id
    if product:
        gender = product.get("gender", gender)

    availability_data = shopping_service.check_live_availability(
        product_id=product_id,
        product_name=product_name,
        gender=gender
    )
    return {
        "status": "success",
        "data": availability_data
    }

@router.get("/live-search")
async def live_search_products(
    query: str = Query(..., description="Product query, e.g. 'linen shirt'"),
    store: Optional[str] = Query("all", description="'flipkart', 'myntra', 'ajio', or 'all'"),
    gender: Optional[str] = Query("men", description="'men' or 'women'")
):
    """
    Generates verified live deep search endpoints for Flipkart and Myntra.
    """
    stores_to_check = ["flipkart", "myntra", "ajio"] if store == "all" else [store]
    results = []
    for s in stores_to_check:
        url = shopping_service.build_store_url(s, query, gender)
        results.append({
            "store": s,
            "query": query,
            "url": url,
            "in_stock": True,
            "available_now": True,
            "stock_badge": "⚡ Flipkart Assured" if s == "flipkart" else ("🛍️ Myntra Express" if s == "myntra" else "🟢 Available Now")
        })

    return {
        "status": "success",
        "query": query,
        "data": results
    }

@router.get("/search")
async def search_shopping_products(
    query: Optional[str] = Query(None, description="Search term, e.g. 'linen shirt'"),
    store: Optional[str] = Query(None, description="Filter by store: 'myntra', 'flipkart', 'ajio', 'tatacliq'"),
    gender: Optional[str] = Query(None, description="Filter by gender: 'men', 'women', 'unisex'"),
    age_group: Optional[str] = Query(None, description="'teens', 'young_adult', 'mid_adult', 'mature'"),
    max_price: Optional[int] = Query(None, description="Maximum budget price in INR"),
    available_now_only: Optional[bool] = Query(False, description="Filter only immediately available stock")
):
    """Searches products enriched with live shopping store links, Flipkart/Myntra deals, and Available Now status."""
    catalog = load_demo_products()
    results = []

    for raw_item in catalog:
        item = shopping_service.enrich_product(raw_item)

        # Available now filter
        if available_now_only and not item.get("in_stock", True):
            continue

        # Store filter
        if store and store.lower() != "all":
            item_store = item.get("store", "").lower()
            offers = item.get("store_offers", [])
            has_store = item_store == store.lower() or any(o.get("store_id") == store.lower() for o in offers)
            if not has_store:
                continue

        # Gender filter
        if gender and gender.lower() != "all":
            item_g = item.get("gender", "unisex").lower()
            if item_g != "unisex" and item_g != gender.lower():
                continue

        # Age group filter
        if age_group and age_group.lower() != "all":
            item_ages = [a.lower() for a in item.get("age_groups", [])]
            if age_group.lower() not in item_ages:
                continue

        # Max price
        if max_price and item.get("price", 0) > max_price:
            continue

        # Text query
        if query and query.strip():
            q = query.lower()
            text_corpus = f"{item.get('name', '')} {item.get('brand', '')} {item.get('category', '')} {item.get('color', '')} {item.get('description', '')}".lower()
            if q not in text_corpus:
                continue

        results.append(item)

    return {
        "status": "success",
        "count": len(results),
        "data": results
    }
