import os
import sys

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

from ai.styling.engine import generate_recommendations, generate_complete_look
from ai.color_analysis.palette import get_palette_for_undertone
from ai.color_analysis.color_theory import calculate_color_harmony, get_undertone_affinity, is_clashing_pair
from data.demo_products.catalog_loader import load_demo_products

def test_system():
    print("Testing refactored AI, Color Theory, and Shopping modules...")
    catalog = load_demo_products()
    assert len(catalog) >= 60
    print(f"[PASS] Demo catalog loaded: {len(catalog)} products")

    # Color Science & Harmony Tests
    harmony_navy_camel = calculate_color_harmony("navy", "camel")
    assert harmony_navy_camel >= 0.90
    harmony_olive_rust = calculate_color_harmony("olive", "terracotta")
    assert harmony_olive_rust >= 0.90
    assert is_clashing_pair("neon lime", "wine") is True
    assert is_clashing_pair("navy", "tan") is False

    warm_affinity = get_undertone_affinity("warm beige", "warm_golden")
    assert warm_affinity >= 0.90
    cool_affinity = get_undertone_affinity("mustard", "cool_rosy")
    assert cool_affinity <= 0.75
    print("[PASS] Color Theory & Harmony Matrix verified (Complementary, Analogous, & Clash Penalties working)")

    palette = get_palette_for_undertone("warm_golden")
    assert len(palette["recommended"]) > 0
    assert "season" in palette
    print("[PASS] 12-Season enriched Palette generation successful")

    rec = generate_recommendations({
        "gender": "men",
        "styles": ["Casual", "Minimalist"],
        "occasion": "College",
        "budget": 3500,
        "fit": "Regular",
        "preferred_colors": ["Olive"],
        "avoided_colors": []
    })
    assert len(rec["outfits"]) >= 3
    print(f"[PASS] Outfit generation successful: {len(rec['outfits'])} looks created")
    for o in rec["outfits"]:
        print(f"   * {o['name']}: INR {o['estimated_budget']} | Score: {o['ai_recommendation_score']}%")

    complete_look = generate_complete_look("top-m-001")
    assert len(complete_look["looks"]) >= 6
    print(f"[PASS] Complete My Look generated {len(complete_look['looks'])} diverse scenarios")

    from ai.styling.engine import build_custom_outfit
    custom = build_custom_outfit(
        top_id="top-m-001",
        bottom_id="bot-m-001",
        shoes_id="sho-m-001",
        name="Artisanal Minimalist Daily"
    )
    assert custom["name"] == "Artisanal Minimalist Daily"
    assert custom["estimated_budget"] > 0
    assert "age_compatibility" in custom["score_breakdown"]
    assert "color_compatibility" in custom["score_breakdown"]
    print("[PASS] Custom outfit builder generated valid ensemble with age & color scoring")

    # Shopping Service Tests (Myntra, Flipkart, Ajio, Tata CLiQ)
    from backend.services.shopping_service import shopping_service
    stores = shopping_service.get_supported_stores()
    assert any(s["id"] == "myntra" for s in stores)
    assert any(s["id"] == "flipkart" for s in stores)
    assert any(s["id"] == "ajio" for s in stores)
    print(f"[PASS] Shopping service loaded {len(stores)} supported stores including Myntra & Flipkart")

    myntra_url = shopping_service.build_store_url("myntra", "Linen Shirt", gender="men")
    assert "myntra.com" in myntra_url and "Gender" in myntra_url
    flipkart_url = shopping_service.build_store_url("flipkart", "Linen Shirt", gender="men")
    assert "flipkart.com" in flipkart_url and "search?q=" in flipkart_url
    print(f"[PASS] Store deep-linking verified for Myntra & Flipkart")

    first_item = catalog[0]
    enriched = shopping_service.enrich_product(first_item)
    assert "store" in enriched and "store_offers" in enriched
    assert len(enriched["store_offers"]) >= 3
    assert any(o["store_id"] == "flipkart" for o in enriched["store_offers"])
    assert any(o["store_id"] == "myntra" for o in enriched["store_offers"])
    print(f"[PASS] Multi-store price comparison offers generated across Myntra, Flipkart & Ajio")

    # Live Availability Check API
    avail = shopping_service.check_live_availability("top-m-001", "Linen Shirt", "men")
    assert avail["in_stock"] is True
    assert avail["flipkart"]["available"] is True
    assert avail["myntra"]["available"] is True
    assert "flipkart.com" in avail["flipkart"]["url"]
    assert "myntra.com" in avail["myntra"]["url"]
    print(f"[PASS] Live Availability Engine verified for Myntra Express & Flipkart Assured")

    # Age Factor Tests
    teen_rec = generate_recommendations({
        "gender": "men",
        "age": 17,
        "age_group": "teens",
        "styles": ["Streetwear"],
        "occasion": "College",
        "budget": 4000
    })
    assert teen_rec["age_group_mode"] == "teens"
    assert teen_rec["outfits"][0]["style"].lower() == "streetwear" or any(
        w in teen_rec["outfits"][0]["name"].lower() for w in ["streetwear", "denim", "skater", "hoodie", "parachute", "campus", "oversized"]
    )
    assert "age_compatibility" in teen_rec["outfits"][0]["score_breakdown"]
    print(f"[PASS] Teen age factor successfully curated youth streetwear aesthetic ({teen_rec['outfits'][0]['name']})")

    # Recommendation API & Debiasing Verifications
    from backend.services.fashion_service import fashion_service
    rec_api = fashion_service.recommend(
        preferences={
            "gender": "men",
            "styles": ["Formal"],
            "occasion": "Office",
            "budget": 10000,
            "fit": "Slim"
        },
        count=24
    )
    assert len(rec_api["outfits"]) == 24
    assert rec_api["distinct_items_used"] >= 25
    print(f"[PASS] FashionService.recommend generated {len(rec_api['outfits'])} looks with {rec_api['distinct_items_used']} distinct items")

    # Store Outfits API Service Tests (Myntra, Flipkart, Ajio)
    from backend.services.store_outfits_service import store_outfits_service
    facets = store_outfits_service.get_facets()
    assert facets["total_outfits"] >= 180
    assert "myntra" in facets["stores"] and facets["stores"]["myntra"] >= 40
    assert "flipkart" in facets["stores"] and facets["stores"]["flipkart"] >= 30
    assert "ajio" in facets["stores"] and facets["stores"]["ajio"] >= 40
    print(f"[PASS] Store outfits service initialized with {facets['total_outfits']} outfits (Myntra: {facets['stores']['myntra']}, Flipkart: {facets['stores']['flipkart']}, Ajio: {facets['stores']['ajio']})")

    fk_query = store_outfits_service.query_outfits(store="flipkart", limit=12)
    assert len(fk_query["outfits"]) == 12
    assert all(o["store"] == "flipkart" for o in fk_query["outfits"])
    assert all(o.get("available_now") is True for o in fk_query["outfits"])
    print(f"[PASS] Store query isolated {len(fk_query['outfits'])} Flipkart Assured outfits")

    # Virtual Try-On (VTON) Studio Tests
    from backend.services.vton_service import vton_service
    presets = vton_service.get_presets()
    assert len(presets["poses"]) >= 4
    assert len(presets["environments"]) >= 4
    print("[PASS] VTON Service loaded 4 high-fashion poses and 4 ambient studio environments")

    sample_outfit = rec["outfits"][0]
    vton_result = vton_service.generate_tryon(
        outfit=sample_outfit,
        pose="runway_editorial",
        environment="luxury_studio",
        gender="men"
    )
    assert "image_url" in vton_result
    assert vton_result["image_url"].startswith("data:image/jpeg;base64,")
    assert "render_engine" in vton_result
    print(f"[PASS] VTON Try-On Studio render generated successfully ({vton_result['render_engine']})")

    print("\nALL REFACTORED TESTS, COLOR THEORY, SHOPPING APIS, & VTON STUDIO VERIFIED SUCCESSFULLY!")

if __name__ == "__main__":
    test_system()
