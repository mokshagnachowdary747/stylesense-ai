import os
import sys

# Ensure root directory is in sys.path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.abspath(os.path.join(BASE_DIR, ".."))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, Response
from dotenv import load_dotenv

load_dotenv()

from backend.api.routes_analyze import router as analyze_router
from backend.api.routes_recommend import router as recommend_router
from backend.api.routes_catalog import router as catalog_router
from backend.api.routes_chat import router as chat_router
from backend.api.routes_shopping import router as shopping_router
from backend.api.routes_store_outfits import router as store_outfits_router

app = FastAPI(
    title="StyleSense AI API",
    description="Personal AI Fashion Stylist & Outfit Recommendation Engine",
    version="1.0.0"
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:8000",
    "http://127.0.0.1:8000",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)
app.include_router(recommend_router)
app.include_router(catalog_router)
app.include_router(chat_router)
app.include_router(shopping_router)
app.include_router(store_outfits_router)

@app.get("/api/health")
async def health_check():
    gemini_configured = bool(os.getenv("GEMINI_API_KEY"))
    return {
        "status": "healthy",
        "engine": "Gemini Multimodal Vision" if gemini_configured else "Local Computer Vision & Color Science Engine (Offline Ready)",
        "gemini_active": gemini_configured,
        "demo_catalog": "Active"
    }

# Mount static frontend production build if available for ultra-fast single-port execution
DIST_DIR = os.path.join(ROOT_DIR, "frontend", "dist")

@app.get("/favicon.ico", include_in_schema=False)
async def favicon_ico():
    ico_path = os.path.join(DIST_DIR, "favicon.ico")
    if os.path.exists(ico_path):
        return FileResponse(ico_path, media_type="image/x-icon")
    return Response(status_code=204)

if os.path.exists(DIST_DIR):
    assets_dir = os.path.join(DIST_DIR, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/favicon.svg", include_in_schema=False)
    async def favicon_svg():
        svg_path = os.path.join(DIST_DIR, "favicon.svg")
        if os.path.exists(svg_path):
            return FileResponse(svg_path, media_type="image/svg+xml")
        return Response(status_code=204)

    @app.get("/icons.svg", include_in_schema=False)
    async def icons_svg():
        icons_path = os.path.join(DIST_DIR, "icons.svg")
        if os.path.exists(icons_path):
            return FileResponse(icons_path, media_type="image/svg+xml")
        return Response(status_code=204)

    @app.get("/")
    async def serve_frontend():
        return FileResponse(os.path.join(DIST_DIR, "index.html"))
else:
    @app.get("/")
    async def root():
        return {
            "app": "StyleSense AI",
            "tagline": "Your AI Stylist. Your Style. Your Look.",
            "status": "online",
            "demo_mode": True,
            "note": "Local fashion catalog enabled. No external shopping links."
        }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "127.0.0.1")
    uvicorn.run("backend.main:app", host=host, port=port, reload=True)
