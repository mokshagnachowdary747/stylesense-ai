"""
Store Outfits API Route for StyleSense AI.
Provides REST endpoints to query and browse 180+ curated outfits from Myntra, Flipkart, Ajio, and Tata CLiQ.
"""

from fastapi import APIRouter, Query, HTTPException
from typing import Optional
from backend.services.store_outfits_service import store_outfits_service

router = APIRouter(prefix="/api/store-outfits", tags=["Store Outfits"])

@router.get("")
async def get_store_outfits(
    store: Optional[str] = Query(None, description="Store filter: 'myntra', 'flipkart', 'ajio', 'tatacliq', 'all'"),
    gender: Optional[str] = Query(None, description="Gender filter: 'men', 'women', 'unisex', 'all'"),
    style: Optional[str] = Query(None, description="Style filter: 'Streetwear', 'Casual', 'Traditional', etc."),
    occasion: Optional[str] = Query(None, description="Occasion filter: 'College', 'Office', 'Wedding', etc."),
    brand: Optional[str] = Query(None, description="Brand filter: 'Roadster', 'HRX', 'FabIndia', 'Metronaut', etc."),
    search: Optional[str] = Query(None, description="Search term for brand, item, or style"),
    min_price: Optional[int] = Query(None, description="Minimum price in INR"),
    max_price: Optional[int] = Query(None, description="Maximum price in INR"),
    available_now_only: Optional[bool] = Query(False, description="Filter only available now stock"),
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(24, ge=1, le=100, description="Items per page"),
    sort_by: str = Query("trending", description="Sort by: 'trending', 'rating', 'discount', 'price_asc', 'price_desc'")
):
    """
    Returns curated ready-to-wear outfits from Myntra, Flipkart, Ajio, and Tata CLiQ collections with live availability.
    """
    result = store_outfits_service.query_outfits(
        store=store,
        gender=gender,
        style=style,
        occasion=occasion,
        brand=brand,
        search=search,
        min_price=min_price,
        max_price=max_price,
        available_now_only=available_now_only,
        page=page,
        limit=limit,
        sort_by=sort_by
    )
    return {
        "status": "success",
        "data": result
    }

@router.get("/facets")
async def get_store_facets():
    """
    Returns statistics and count breakdown across stores, styles, occasions, and brands.
    """
    facets = store_outfits_service.get_facets()
    return {
        "status": "success",
        "data": facets
    }

@router.get("/{outfit_id}")
async def get_single_outfit(outfit_id: str):
    """
    Returns detailed configuration for a specific store outfit.
    """
    outfit = store_outfits_service.get_outfit_by_id(outfit_id)
    if not outfit:
        raise HTTPException(status_code=404, detail=f"Store outfit '{outfit_id}' not found")
    return {
        "status": "success",
        "data": outfit
    }
