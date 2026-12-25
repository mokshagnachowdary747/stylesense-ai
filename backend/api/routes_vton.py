from fastapi import APIRouter, HTTPException
from backend.schemas.vton import VtonGenerateRequest
from backend.services.vton_service import vton_service

router = APIRouter(prefix="/api/vton", tags=["Virtual Try-On"])

@router.get("/presets")
async def get_vton_presets():
    return {
        "status": "success",
        "data": vton_service.get_presets()
    }

@router.post("/generate")
async def generate_vton_render(payload: VtonGenerateRequest):
    if not payload.outfit:
        raise HTTPException(status_code=400, detail="Outfit payload cannot be empty")
    
    result = vton_service.generate_tryon(
        outfit=payload.outfit,
        pose=payload.pose or "runway_editorial",
        environment=payload.environment or "luxury_studio",
        gender=payload.gender or "men"
    )
    return {
        "status": "success",
        "data": result
    }
