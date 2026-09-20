from fastapi import APIRouter
from backend.schemas.preferences import (
    RecommendRequestSchema,
    CustomizeRequestSchema,
    CompleteLookRequestSchema,
    BuildCustomOutfitSchema,
    SaveVsSplurgeRequestSchema
)
from backend.services.fashion_service import fashion_service

router = APIRouter(prefix="/api", tags=["Recommendations"])

@router.post("/recommend")
async def recommend_outfits(payload: RecommendRequestSchema):
    result = fashion_service.recommend(
        preferences=payload.preferences.model_dump(),
        photo_analysis=payload.photo_analysis,
        count=payload.count or 24,
        offset=payload.offset or 0,
        style_filter=payload.style_filter,
        occasion_filter=payload.occasion_filter,
        diversity_boost=payload.diversity_boost if payload.diversity_boost is not None else True,
        exclude_item_ids=payload.exclude_item_ids
    )
    return {
        "status": "success",
        "data": result
    }

@router.post("/customize")
async def customize_outfit_endpoint(payload: CustomizeRequestSchema):
    updated = fashion_service.customize(
        outfit=payload.outfit,
        action=payload.action,
        options=payload.options
    )
    return {
        "status": "success",
        "data": updated
    }

@router.post("/complete-look")
async def complete_my_look_endpoint(payload: CompleteLookRequestSchema):
    result = fashion_service.complete_look(payload.product_id)
    return {
        "status": "success",
        "data": result
    }

@router.post("/build-outfit")
async def build_custom_outfit_endpoint(payload: BuildCustomOutfitSchema):
    result = fashion_service.build_custom(
        top_id=payload.top_id,
        bottom_id=payload.bottom_id,
        shoes_id=payload.shoes_id,
        accessory_id=payload.accessory_id,
        name=payload.name or "Custom Curated Ensemble",
        occasion=payload.occasion or "Daily Wear",
        style=payload.style or "Smart Casual"
    )
    return {
        "status": "success",
        "data": result
    }

@router.post("/save-vs-splurge")
async def save_vs_splurge_endpoint(payload: SaveVsSplurgeRequestSchema):
    result = fashion_service.save_vs_splurge(payload.outfit)
    return {
        "status": "success",
        "data": result
    }


