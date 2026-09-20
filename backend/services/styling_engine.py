"""
Styling Engine and Outfit Generator for StyleSense AI.
Combines:
- Photo Analysis (Gender presentation, undertone, detected garments)
- User Preferences (Style, Occasion, Budget in ₹, Fit, Colors, Season)
- Demo Product Catalog (Strictly local, marked with demo: true)
To synthesize 3+ complete outfits with itemized prices, transparent scores, and editorial rationale.
"""

import json
import os
import random
from typing import Dict, List, Any, Optional
from .recommendation import calculate_score_breakdown

CATALOG_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "demo_products.json")

def load_catalog() -> List[Dict[str, Any]]:
    """Loads local demo fashion catalog."""
    try:
        with open(CATALOG_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:
        print(f"Error loading catalog: {e}")
        return []

def get_items_by_type(catalog: List[Dict[str, Any]], gender: str = "men") -> Dict[str, List[Dict[str, Any]]]:
    """Partitions catalog by garment role and target gender."""
    gender_filter = gender.lower()
    allowed_genders = [gender_filter, "unisex"]

    tops = []
    bottoms = []
    shoes = []
    accessories = []
    dresses_sarees = []

    for item in catalog:
        item_g = item.get("gender", "unisex").lower()
        if item_g not in allowed_genders and item_g != "unisex":
            continue

        cat = item.get("category", "").lower()
        if cat in ["shirt", "t-shirt", "kurta", "kurtis", "jacket"]:
            tops.append(item)
        elif cat in ["jeans", "trousers", "skirts", "shorts"]:
            bottoms.append(item)
        elif cat in ["shoes", "sneakers", "sandals"]:
            shoes.append(item)
        elif cat in ["watches", "bags", "jewelry", "accessories"]:
            accessories.append(item)
        elif cat in ["dresses", "sarees"]:
            dresses_sarees.append(item)

    return {
        "tops": tops,
        "bottoms": bottoms,
        "shoes": shoes,
        "accessories": accessories,
        "dresses_sarees": dresses_sarees
    }

def filter_items_by_preference(
    items: List[Dict[str, Any]],
    user_styles: List[str],
    user_occasion: str,
    preferred_colors: List[str],
    avoided_colors: List[str],
    user_fit: str,
    max_price: Optional[int] = None
) -> List[Dict[str, Any]]:
    """Scores and ranks candidate items by relevance."""
    styles_lower = [s.lower() for s in user_styles] if user_styles else []
    occ_lower = user_occasion.lower() if user_occasion else ""
    pref_colors_lower = [c.lower() for c in preferred_colors if c]
    avoid_colors_lower = [c.lower() for c in avoided_colors if c]
    fit_lower = user_fit.lower() if user_fit else ""

    scored = []
    for item in items:
        # Exclude avoided colors
        item_color = item.get("color", "").lower()
        if any(a in item_color for a in avoid_colors_lower):
            continue

        if max_price and item.get("price", 0) > max_price:
            continue

        weight = 10
        item_styles = [s.lower() for s in item.get("style", [])]
        for s in styles_lower:
            if s in item_styles:
                weight += 15

        item_occs = [o.lower() for o in item.get("occasion", [])]
        if occ_lower in item_occs:
            weight += 20

        if any(p in item_color for p in pref_colors_lower):
            weight += 12

        if fit_lower and item.get("fit", "").lower() == fit_lower:
            weight += 10

        scored.append((weight, item))

    # Sort descending by weight
    scored.sort(key=lambda x: x[0], reverse=True)
    return [x[1] for x in scored] if scored else items

def generate_outfit_explanation(
    outfit_name: str,
    style: str,
    occasion: str,
    top: Dict[str, Any],
    bottom: Dict[str, Any],
    shoes: Dict[str, Any],
    undertone_desc: str
) -> str:
    """Generates an insightful, constructive fashion editorial rationale."""
    top_name = top.get("name", "Top")
    top_color = top.get("color", "Neutral")
    bottom_name = bottom.get("name", "Bottom")
    bottom_color = bottom.get("color", "Tonal")
    shoes_name = shoes.get("name", "Footwear")

    explanations = [
        f"The interplay between the {top_color} {top_name} and {bottom_color} {bottom_name} creates a balanced visual silhouette tailored for {occasion}. {undertone_desc} Finished cleanly with {shoes_name} to emphasize {style} elegance.",
        f"This ensemble prioritizes understated sophistication: pairing the structured drape of {top_name} with {bottom_name} guarantees all-day comfort for {occasion}, while the {top_color} palette naturally complements your skin undertone.",
        f"Designed to elevate your personal presence for {occasion}. The tonal synergy between the {top_color} upper and {bottom_color} base creates an elongating vertical line, harmonized by {shoes_name} in true {style} form.",
        f"An effortless {style} statement that transitions seamlessly through {occasion}. The crisp tones of {top_name} harmonize with the relaxed fit of {bottom_name} for a modern, confident finish."
    ]
    return random.choice(explanations)

def generate_recommendations(
    preferences: Dict[str, Any],
    photo_analysis: Optional[Dict[str, Any]] = None
) -> Dict[str, Any]:
    """
    Main styling engine.
    Generates 3 to 4 complete, distinct outfits conforming to budget and preferences.
    """
    catalog = load_catalog()
    
    # Determine gender presentation
    gender = preferences.get("gender")
    if not gender and photo_analysis:
        gender = photo_analysis.get("gender_presentation", "men")
    if not gender:
        gender = "men"

    items_by_type = get_items_by_type(catalog, gender)
    user_styles = preferences.get("styles", ["Casual"])
    user_occasion = preferences.get("occasion", "Daily Wear")
    user_budget = int(preferences.get("budget", 5000))
    user_fit = preferences.get("fit", "Regular")
    preferred_colors = preferences.get("preferred_colors", [])
    avoided_colors = preferences.get("avoided_colors", [])
    
    # Palette colors for score calculation
    rec_palette_colors = []
    undertone_label = "Warm Golden Undertone"
    if photo_analysis and "color_palette" in photo_analysis:
        p_dict = photo_analysis["color_palette"]
        undertone_label = photo_analysis.get("complexion_undertone", "Warm Golden Undertone")
        for rec in p_dict.get("recommended", []):
            rec_palette_colors.append(rec.get("name", ""))

    ranked_tops = filter_items_by_preference(items_by_type["tops"], user_styles, user_occasion, preferred_colors, avoided_colors, user_fit)
    ranked_bottoms = filter_items_by_preference(items_by_type["bottoms"], user_styles, user_occasion, preferred_colors, avoided_colors, user_fit)
    ranked_shoes = filter_items_by_preference(items_by_type["shoes"], user_styles, user_occasion, preferred_colors, avoided_colors, user_fit)
    ranked_accs = filter_items_by_preference(items_by_type["accessories"], user_styles, user_occasion, preferred_colors, avoided_colors, user_fit)
    ranked_dresses = filter_items_by_preference(items_by_type["dresses_sarees"], user_styles, user_occasion, preferred_colors, avoided_colors, user_fit)

    # Style profiles for the 4 outfits
    outfit_profiles = [
        {"name": "Look 1 — Modern Minimal", "style": user_styles[0] if user_styles else "Minimalist", "theme": "clean_tonal"},
        {"name": "Look 2 — Smart Sophistication", "style": "Smart Casual" if "Smart Casual" in user_styles else (user_styles[1] if len(user_styles) > 1 else "Smart Casual"), "theme": "tailored"},
        {"name": "Look 3 — Statement Occasion", "style": "Party" if user_occasion in ["Party", "Wedding", "Festival"] else "Streetwear", "theme": "bold_contrast"},
        {"name": "Look 4 — Relaxed Effortless", "style": "Casual", "theme": "relaxed_comfort"}
    ]

    outfits = []
    used_top_ids = set()

    for i, profile in enumerate(outfit_profiles):
        # Pick top
        candidate_tops = [t for t in ranked_tops if t["id"] not in used_top_ids]
        top = candidate_tops[0] if candidate_tops else ranked_tops[i % len(ranked_tops)]
        used_top_ids.add(top["id"])

        # Pick bottom
        bottom = ranked_bottoms[(i + 1) % len(ranked_bottoms)]
        
        # Pick shoes
        shoes = ranked_shoes[i % len(ranked_shoes)]
        
        # Pick accessory
        acc = ranked_accs[i % len(ranked_accs)] if ranked_accs else None

        current_items = [top, bottom, shoes]
        if acc:
            current_items.append(acc)

        total_cost = sum(item["price"] for item in current_items)
        
        # Check budget constraint
        is_within_budget = total_cost <= user_budget
        
        score_breakdown = calculate_score_breakdown(
            outfit_items=current_items,
            user_styles=user_styles,
            user_occasion=user_occasion,
            user_budget=user_budget,
            user_fit=user_fit,
            preferred_colors=preferred_colors,
            avoided_colors=avoided_colors,
            recommended_palette_colors=rec_palette_colors
        )

        explanation = generate_outfit_explanation(
            outfit_name=profile["name"],
            style=profile["style"],
            occasion=user_occasion,
            top=top,
            bottom=bottom,
            shoes=shoes,
            undertone_desc=f"Harmonized for your {undertone_label}."
        )

        outfit_palette = [
            {"name": top.get("color", "Neutral"), "hex": top.get("hex", "#CCCCCC")},
            {"name": bottom.get("color", "Tonal"), "hex": bottom.get("hex", "#888888")},
            {"name": shoes.get("color", "Accent"), "hex": shoes.get("hex", "#333333")},
        ]
        if acc:
            outfit_palette.append({"name": acc.get("color", "Highlight"), "hex": acc.get("hex", "#B57B43")})

        outfits.append({
            "id": f"outfit-rec-{i+1}",
            "name": profile["name"],
            "style": profile["style"],
            "occasion": user_occasion,
            "color_palette": outfit_palette,
            "top": top,
            "bottom": bottom,
            "shoes": shoes,
            "accessory": acc,
            "estimated_budget": total_cost,
            "is_within_budget": is_within_budget,
            "budget_status_message": "Within Selected Budget" if is_within_budget else "Closest Budget Alternative",
            "ai_recommendation_score": score_breakdown["overall_score"],
            "score_breakdown": score_breakdown,
            "why_this_works": explanation,
            "image": top.get("image") or shoes.get("image"),
            "demo": True
        })

    # Summary notification if all exceed budget
    all_over = all(not o["is_within_budget"] for o in outfits)
    budget_notice = "No complete look matched your exact budget. Here are the closest high-synergy alternatives." if all_over else None

    return {
        "outfits": outfits,
        "total_generated": len(outfits),
        "budget_notice": budget_notice,
        "selected_budget": user_budget,
        "gender_mode": gender
    }

def generate_complete_look(product_id: str) -> Dict[str, Any]:
    """
    Complete My Look Feature:
    User selects 1 item from catalog -> Generates Look A (Casual), Look B (Streetwear), Look C (Smart Casual).
    """
    catalog = load_catalog()
    selected_item = next((item for item in catalog if item["id"] == product_id), None)
    if not selected_item:
        selected_item = catalog[0]

    gender = selected_item.get("gender", "unisex")
    items_by_type = get_items_by_type(catalog, gender)

    looks = []
    themes = [
        {"type": "Look A — Relaxed Casual", "style": "Casual", "occasion": "Daily Wear"},
        {"type": "Look B — Contemporary Streetwear", "style": "Streetwear", "occasion": "College"},
        {"type": "Look C — Smart Casual / Evening", "style": "Smart Casual", "occasion": "Date"}
    ]

    is_top = selected_item.get("category", "").lower() in ["shirt", "t-shirt", "jacket", "kurta", "kurtis"]
    is_bottom = selected_item.get("category", "").lower() in ["jeans", "trousers", "skirts"]

    for i, theme in enumerate(themes):
        if is_top:
            top = selected_item
            bottom = items_by_type["bottoms"][i % len(items_by_type["bottoms"])]
        elif is_bottom:
            top = items_by_type["tops"][i % len(items_by_type["tops"])]
            bottom = selected_item
        else:
            top = items_by_type["tops"][i % len(items_by_type["tops"])]
            bottom = items_by_type["bottoms"][i % len(items_by_type["bottoms"])]

        shoes = items_by_type["shoes"][i % len(items_by_type["shoes"])]
        acc = items_by_type["accessories"][i % len(items_by_type["accessories"])]

        items = [top, bottom, shoes, acc]
        total_cost = sum(it["price"] for it in items)

        looks.append({
            "id": f"complete-look-{i+1}",
            "name": theme["type"],
            "style": theme["style"],
            "occasion": theme["occasion"],
            "hero_item": selected_item,
            "top": top,
            "bottom": bottom,
            "shoes": shoes,
            "accessory": acc,
            "estimated_budget": total_cost,
            "ai_recommendation_score": 90 + i * 3,
            "why_this_works": f"Built intentionally around the {selected_item.get('name')}. The {theme['style'].lower()} accents and complementary tones let the hero piece shine.",
            "demo": True
        })

    return {
        "hero_item": selected_item,
        "looks": looks
    }

def customize_outfit(outfit: Dict[str, Any], action: str, options: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """
    Dynamically modifies an existing outfit:
    Change Top, Change Bottom, Change Shoes, Change Color, Make More Casual, Make More Formal, etc.
    """
    catalog = load_catalog()
    gender = outfit.get("top", {}).get("gender", "men")
    items_by_type = get_items_by_type(catalog, gender)

    updated = outfit.copy()
    current_top_id = outfit.get("top", {}).get("id")
    current_bottom_id = outfit.get("bottom", {}).get("id")
    current_shoes_id = outfit.get("shoes", {}).get("id")

    if action == "change_top":
        new_tops = [t for t in items_by_type["tops"] if t["id"] != current_top_id]
        if new_tops:
            updated["top"] = random.choice(new_tops)
    elif action == "change_bottom":
        new_bots = [b for b in items_by_type["bottoms"] if b["id"] != current_bottom_id]
        if new_bots:
            updated["bottom"] = random.choice(new_bots)
    elif action == "change_shoes":
        new_shoes = [s for s in items_by_type["shoes"] if s["id"] != current_shoes_id]
        if new_shoes:
            updated["shoes"] = random.choice(new_shoes)
    elif action == "make_more_casual":
        casual_tops = [t for t in items_by_type["tops"] if "Casual" in t.get("style", []) or "Streetwear" in t.get("style", [])]
        casual_shoes = [s for s in items_by_type["shoes"] if s.get("category") == "Sneakers"]
        if casual_tops:
            updated["top"] = random.choice(casual_tops)
        if casual_shoes:
            updated["shoes"] = random.choice(casual_shoes)
        updated["style"] = "Casual"
    elif action == "make_more_formal":
        formal_tops = [t for t in items_by_type["tops"] if "Formal" in t.get("style", []) or "Smart Casual" in t.get("style", [])]
        formal_shoes = [s for s in items_by_type["shoes"] if s.get("category") in ["Shoes", "Sandals"]]
        if formal_tops:
            updated["top"] = random.choice(formal_tops)
        if formal_shoes:
            updated["shoes"] = random.choice(formal_shoes)
        updated["style"] = "Smart Formal"
    elif action == "apply_color":
        target_color = options.get("color_name", "") if options else ""
        matching_tops = [t for t in items_by_type["tops"] if target_color.lower() in t.get("color", "").lower()]
        if matching_tops:
            updated["top"] = matching_tops[0]

    # Recalculate budget and palette
    items = [updated["top"], updated["bottom"], updated["shoes"]]
    if updated.get("accessory"):
        items.append(updated["accessory"])
    updated["estimated_budget"] = sum(it.get("price", 0) for it in items)
    updated["why_this_works"] = f"Updated customized look: fine-tuned for {updated.get('style', 'Modern')} poise with harmonious tone balance."

    return updated
