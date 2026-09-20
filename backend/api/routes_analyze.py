from fastapi import APIRouter, UploadFile, File
from backend.utils.file_validator import validate_image_file
from backend.services.fashion_service import fashion_service

router = APIRouter(prefix="/api", tags=["Analysis"])

@router.post("/analyze-photo")
async def analyze_photo_endpoint(file: UploadFile = File(...)):
    content = await file.read()
    validate_image_file(file, content)
    analysis_result = fashion_service.analyze_user_photo(content, file.content_type)
    return {
        "status": "success",
        "data": analysis_result
    }
