"""
Fashion Service Facade connecting Backend API routes to the AI module.
"""

from typing import Dict, Any, Optional
from ai.image_analysis.analyzer import analyze_photo
from ai.color_analysis.palette import get_palette_for_undertone
from ai.styling.engine import (
    generate_recommendations,
    generate_complete_look,
    customize_outfit,
    build_custom_outfit,
    generate_save_vs_splurge,
)
from data.demo_products.catalog_loader import load_demo_products

class FashionService:
    @staticmethod
    def analyze_user_photo(image_bytes: bytes, mime_type: str = "image/jpeg") -> Dict[str, Any]:
        return analyze_photo(image_bytes, mime_type)

    @staticmethod
    def recommend(
        preferences: Dict[str, Any],
        photo_analysis: Optional[Dict[str, Any]] = None,
        count: int = 24,
        offset: int = 0,
        style_filter: Optional[str] = None,
        occasion_filter: Optional[str] = None,
        diversity_boost: bool = True,
        exclude_item_ids: Optional[list] = None
    ) -> Dict[str, Any]:
        return generate_recommendations(
            preferences=preferences,
            photo_analysis=photo_analysis,
            count=count,
            offset=offset,
            style_filter=style_filter,
            occasion_filter=occasion_filter,
            diversity_boost=diversity_boost,
            exclude_item_ids=exclude_item_ids
        )

    @staticmethod
    def complete_look(product_id: str) -> Dict[str, Any]:
        return generate_complete_look(product_id)

    @staticmethod
    def customize(outfit: Dict[str, Any], action: str, options: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        return customize_outfit(outfit, action, options)

    @staticmethod
    def save_vs_splurge(outfit: Dict[str, Any]) -> Dict[str, Any]:
        return generate_save_vs_splurge(outfit)

    @staticmethod
    def build_custom(
        top_id: str,
        bottom_id: Optional[str] = None,
        shoes_id: Optional[str] = None,
        accessory_id: Optional[str] = None,
        name: str = "Custom Curated Ensemble",
        occasion: str = "Daily Wear",
        style: str = "Smart Casual"
    ) -> Dict[str, Any]:
        return build_custom_outfit(top_id, bottom_id, shoes_id, accessory_id, name, occasion, style)

    @staticmethod
    def get_catalog() -> list:
        return load_demo_products()

fashion_service = FashionService()
