"""
AI Styling Engine for StyleSense AI.
Combines user preferences, photo analysis, color compatibility, and budget optimization.
"""

import random
from typing import Dict, List, Any, Optional
from data.demo_products.catalog_loader import load_demo_products
from ai.recommendation.scoring import calculate_score_breakdown

try:
    from backend.services.shopping_service import shopping_service
except ImportError:
    from services.shopping_service import shopping_service

def normalize_fit(fit_str: Optional[str]) -> str:
    """Normalizes fit labels (e.g. 'Relaxed Fit', 'Relaxed', 'Slim Fit', 'Slim') to canonical keys."""
    if not fit_str:
        return "regular"
    f = str(fit_str).lower().strip()
    if "relaxed" in f:
        return "relaxed"
    if "slim" in f:
        return "slim"
    if "tailored" in f:
        return "tailored"
    if "oversized" in f:
        return "oversized"
    return "regular"

def calculate_fit_affinity(item_fit: Optional[str], target_fit: Optional[str]) -> int:
    """No-op: fit recommendation has been removed in favor of unbiased aesthetic styling."""
    return 0

def get_items_by_type(catalog: List[Dict[str, Any]], gender: str = "men") -> Dict[str, List[Dict[str, Any]]]:
    gender_filter = gender.lower()
    if gender_filter == "unisex":
        allowed_genders = ["unisex"]
    else:
        allowed_genders = [gender_filter, "unisex"]

    tops, bottoms, shoes, accessories, dresses_sarees = [], [], [], [], []

    for raw_item in catalog:
        item = shopping_service.enrich_product(raw_item)
        item_g = item.get("gender", "unisex").lower()
        if gender_filter == "unisex":
            if item_g != "unisex":
                continue
        elif item_g not in allowed_genders and item_g != "unisex":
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

    # For unisex styling, ensure robust minimum depths for bottoms and tops
    if gender_filter == "unisex" and len(bottoms) < 18:
        for raw_item in catalog:
            cat = raw_item.get("category", "").lower()
            if cat in ["jeans", "trousers"] and raw_item.get("id") not in [b["id"] for b in bottoms]:
                bottoms.append(shopping_service.enrich_product(raw_item))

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
    max_price: Optional[int] = None,
    user_age: int = 24,
    user_age_group: str = "young_adult"
) -> List[Dict[str, Any]]:
    styles_lower = [s.lower() for s in user_styles] if user_styles else []
    occ_lower = user_occasion.lower() if user_occasion else ""
    pref_colors_lower = [c.lower() for c in preferred_colors if c]
    avoid_colors_lower = [c.lower() for c in avoided_colors if c]
    fit_lower = user_fit.lower() if user_fit else ""
    age_group_lower = (user_age_group or "young_adult").lower()

    scored = []
    for item in items:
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

        if fit_lower:
            weight += calculate_fit_affinity(item.get("fit", ""), fit_lower)

        scored.append((weight, item))

    scored.sort(key=lambda x: x[0], reverse=True)
    return [x[1] for x in scored] if scored else items

def generate_outfit_explanation(
    outfit_name: str,
    style: str,
    occasion: str,
    top: Dict[str, Any],
    bottom: Optional[Dict[str, Any]],
    shoes: Dict[str, Any],
    undertone_desc: str,
    age: int = 24,
    age_group: str = "young_adult",
    gender: str = "men"
) -> str:
    top_name = top.get("name", "Top")
    top_color = top.get("color", "Neutral")
    shoes_name = shoes.get("name", "Footwear")

    styling_insights = [
        "Curated for clean proportional balance and fluid drape that flatters natural movement.",
        "Precision-tailored to elongate your vertical line with contemporary versatility.",
        "Refined fabric drape and thoughtful contouring offer dignified composure and effortless comfort.",
        "Harmonizes high-fashion editorial presence with relaxed everyday elegance."
    ]
    style_note = random.choice(styling_insights)

    # If bottom is None or one-piece garment (e.g. Sarees, Dresses)
    if bottom is None or (top.get("category", "").lower() in ["dresses", "sarees"]):
        explanations = [
            f"The {top_color} {top_name} commands the look as an exquisite one-piece statement tailored for {occasion}. {undertone_desc} {style_note} Grounded with {shoes_name} for effortless {style} elegance.",
            f"A standalone triumph of drape and proportion: {top_name} in {top_color} flatters natural contours for {occasion}. {style_note} Finished cleanly with {shoes_name} to maintain fluid movement.",
            f"Elegantly curated for {occasion}. The continuous vertical line of {top_name} in radiant {top_color} creates an elongating silhouette, harmonized perfectly by {shoes_name}. {style_note}",
            f"A refined one-piece ensemble tailored for {occasion}. {style_note} The graceful drape of {top_name} pairs effortlessly with {shoes_name} for modern {style} poise."
        ]
        return random.choice(explanations)

    bottom_name = bottom.get("name", "Bottom")
    bottom_color = bottom.get("color", "Tonal")

    explanations = [
        f"The interplay between the {top_color} {top_name} and {bottom_color} {bottom_name} creates a balanced visual silhouette tailored for {occasion}. {undertone_desc} {style_note} Finished cleanly with {shoes_name} to emphasize {style} elegance.",
        f"This ensemble prioritizes understated sophistication: pairing the structured drape of {top_name} with {bottom_name} guarantees all-day comfort for {occasion}. {style_note} The {top_color} palette naturally complements your skin undertone.",
        f"Designed to elevate your personal presence for {occasion}. The tonal synergy between the {top_color} upper and {bottom_color} base creates an elongating vertical line, harmonized by {shoes_name} in true {style} form. {style_note}",
        f"An effortless {style} statement that transitions seamlessly through {occasion}. {style_note} The crisp tones of {top_name} harmonize with {bottom_name} for a confident finish."
    ]
    return random.choice(explanations)

from ai.color_analysis.color_theory import (
    calculate_color_harmony,
    get_undertone_affinity,
    is_clashing_pair,
    resolve_color_profile,
    COLOR_PROFILES
)
import time

def select_best_item_for_profile(
    items_pool: List[Dict[str, Any]],
    target_style: str,
    target_occasion: str,
    usage_counts: Dict[str, int],
    preferred_colors: List[str],
    avoided_colors: List[str],
    user_fit: str = "Regular",
    allowed_categories: Optional[List[str]] = None,
    complementary_color: Optional[str] = None,
    user_age_group: Optional[str] = None,
    recommended_palette_colors: Optional[List[str]] = None,
    undertone_key: Optional[str] = None,
    is_top_or_face: bool = False,
    optimal_fit: Optional[str] = None,
    force_preferred_color: bool = False,
    target_store: Optional[str] = None,
    forbidden_ids: Optional[Any] = None,
    must_be_neutral: bool = False,
    global_preferred_colors: Optional[List[str]] = None,
    diversity_boost: bool = True
) -> Dict[str, Any]:
    candidates = items_pool
    if allowed_categories:
        cat_filtered = [it for it in candidates if it.get("category", "").lower() in allowed_categories]
        if cat_filtered:
            candidates = cat_filtered

    if forbidden_ids:
        unforbidden = [it for it in candidates if it.get("id") not in forbidden_ids]
        if unforbidden:
            candidates = unforbidden

    # Filter out avoided colors
    avoid_lower = [a.lower().strip() for a in avoided_colors if a]
    avoid_families = [resolve_color_profile(a).get("family") for a in avoided_colors if a]
    avoid_families = [f for f in avoid_families if f]

    non_avoided = []
    for it in candidates:
        c_str = it.get("color", "").lower().strip()
        fam = resolve_color_profile(c_str).get("family")
        if any(a in c_str for a in avoid_lower) or (fam in avoid_families and fam != "neutral"):
            continue
        non_avoided.append(it)
    if non_avoided:
        candidates = non_avoided

    t_style = target_style.lower()
    t_occ = target_occasion.lower()
    pref_lower = [p.lower().strip() for p in preferred_colors if p]
    pref_families = [resolve_color_profile(p).get("family") for p in preferred_colors if p]
    pref_families = [f for f in pref_families if f]

    global_pref_lower = [p.lower().strip() for p in (global_preferred_colors or []) if p]
    global_pref_families = [resolve_color_profile(p).get("family") for p in (global_preferred_colors or []) if p]
    global_pref_families = [f for f in global_pref_families if f]

    # Check if coordinating item already satisfies preferred color
    comp_fam = None
    comp_has_pref = False
    if complementary_color:
        comp_prof = resolve_color_profile(complementary_color)
        comp_fam = comp_prof.get("family")
        comp_lower = complementary_color.lower().strip()
        comp_has_pref = bool(
            pref_lower and (
                any(p in comp_lower or comp_lower in p for p in pref_lower)
                or (comp_fam in pref_families and comp_fam != "neutral")
            )
        )

    scored = []
    for it in candidates:
        i_id = it["id"]
        c_name = it.get("color", "")
        c_name_lower = c_name.lower().strip()
        it_family = resolve_color_profile(c_name).get("family")
        cat_lower = it.get("category", "").lower()

        is_direct_pref = any(p in c_name_lower or c_name_lower in p for p in pref_lower)
        is_family_pref = (it_family in pref_families and it_family != "neutral")

        is_direct_global = any(p in c_name_lower or c_name_lower in p for p in global_pref_lower)
        is_family_global = (it_family in global_pref_families and it_family != "neutral")

        is_neutral_or_earth = it_family in ["neutral", "earth"]
        is_classic_denim = (cat_lower in ["jeans", "trousers", "jacket"] and ("denim" in c_name_lower or "indigo" in c_name_lower or "navy" in c_name_lower))

        # 1. Anti-bias usage penalty:
        # If item carries forced preferred color, scale penalty mildly (capped at 80)
        # so repeated preferred pieces are NOT overtaken by unasked-for items!
        if force_preferred_color and (is_direct_pref or is_family_pref):
            score = 100 - min(usage_counts.get(i_id, 0) * 20, 80)
        else:
            score = 100 - (usage_counts.get(i_id, 0) * 160)

        # 2. Style alignment
        styles = [s.lower() for s in it.get("style", [])]
        if t_style in styles:
            score += 40
        elif t_style == "formal" and ("smart casual" in styles or "luxury" in styles):
            score += 18
        elif t_style == "smart casual" and ("formal" in styles or "casual" in styles or "minimalist" in styles):
            score += 18
        elif t_style == "streetwear" and "casual" in styles:
            score += 18
        elif t_style == "traditional" and ("ethnic" in styles or "party" in styles):
            score += 25
        elif t_style == "party" and ("formal" in styles or "luxury" in styles or "smart casual" in styles):
            score += 20

        # 3. Occasion alignment
        occs = [o.lower() for o in it.get("occasion", [])]
        if t_occ in occs:
            score += 25
        elif "daily wear" in occs or "travel" in occs or "brunch" in occs:
            score += 10

        # 4. Color alignment & Color Theory Science
        # STRICT FIDELITY: When user provided preferred colors, penalize unasked-for saturated statement colors!
        if global_pref_lower:
            if not is_neutral_or_earth and not is_classic_denim:
                if not (is_direct_global or is_family_global):
                    score -= 850  # Eliminate unasked-for mustard, terracotta, olive, rust, red, etc.

        # MUST BE NEUTRAL check (when anchoring piece carries the statement color)
        if must_be_neutral:
            if is_neutral_or_earth or is_classic_denim:
                score += 85   # Strongly reward neutral grounding (Charcoal, Off-White, Sand, Khaki, Grey, Denim)
            elif is_direct_global or is_family_global:
                score += 40   # Another preferred color is also acceptable
            else:
                score -= 950  # Disqualify non-neutral statement colors from anchor coordinate

        # FASHION RULE OF STATEMENT COLORS & GROUNDING NEUTRALS:
        if complementary_color and it_family == comp_fam and it_family not in ["neutral", "earth"]:
            if not (t_style == "streetwear" and "denim" in c_name_lower and "denim" in (comp_lower if 'comp_lower' in locals() else "")):
                score -= 200  # Penalize saturated monochrome clashing

        if comp_has_pref and not force_preferred_color:
            if is_neutral_or_earth:
                score += 75
            elif is_classic_denim:
                score += 60
        else:
            if pref_lower:
                if is_direct_pref:
                    score += 350
                    if force_preferred_color:
                        score += 150
                elif is_family_pref:
                    score += 240
                    if force_preferred_color:
                        score += 100
                elif force_preferred_color:
                    score -= 600

        # A. Face / Upper garment undertone synergy
        if is_top_or_face:
            if recommended_palette_colors:
                rec_lower = [r.lower() for r in recommended_palette_colors if r]
                if any(r in c_name_lower for r in rec_lower):
                    score += 55
            if undertone_key:
                affinity = get_undertone_affinity(c_name, undertone_key)
                if affinity >= 0.90:
                    score += 24
                elif affinity <= 0.68:
                    score -= 20

        # B. Pairwise harmony with complementary coordinate
        if complementary_color:
            harmony = calculate_color_harmony(c_name, complementary_color)
            if harmony >= 0.90:
                score += 24
            elif harmony >= 0.80:
                score += 12
            elif is_clashing_pair(c_name, complementary_color):
                score -= 35

        # C. Footwear color balance: highly reward neutral footwear (white/tan/brown/black)
        cat_lower = it.get("category", "").lower()
        if cat_lower in ["shoes", "sneakers", "sandals"]:
            if it_family in ["neutral", "earth"]:
                score += 35
            elif complementary_color and it_family == comp_fam and it_family not in ["neutral", "earth"]:
                score -= 60  # Avoid matching shoe color to pants in bright colors

        # 5. Store API alignment
        if target_store and target_store.lower() != "all":
            it_store = (it.get("store") or "").lower()
            if it_store == target_store.lower():
                score += 28

        # 6. Anti-bias variety entropy: dynamic jitter ensures fresh curation on every run
        if diversity_boost:
            jitter = random.randint(0, 16)
        else:
            jitter = (abs(hash(i_id + target_style + target_occasion)) % 10)
        score += jitter

        scored.append((score, it))

    if not scored:
        if candidates:
            best_item = candidates[0]
        elif items_pool:
            best_item = items_pool[0]
        else:
            return {}
    else:
        scored.sort(key=lambda x: x[0], reverse=True)
        top_score = scored[0][0]
        # Anti-bias top-cohort sampling:
        # If diversity_boost is enabled, sample dynamically from the top qualifying cohort
        # (items within 16 points of top_score that haven't been used yet in this curation)
        if diversity_boost:
            top_cohort = [
                it for (s, it) in scored
                if (top_score - s <= 16) and usage_counts.get(it["id"], 0) == 0
            ]
            if top_cohort:
                best_item = random.choice(top_cohort)
            else:
                best_item = scored[0][1]
        else:
            best_item = scored[0][1]

    if best_item and "id" in best_item:
        usage_counts[best_item["id"]] = usage_counts.get(best_item["id"], 0) + 1
    return best_item

def generate_recommendations(
    preferences: Dict[str, Any],
    photo_analysis: Optional[Dict[str, Any]] = None,
    count: int = 24,
    offset: int = 0,
    style_filter: Optional[str] = None,
    occasion_filter: Optional[str] = None,
    diversity_boost: bool = True,
    exclude_item_ids: Optional[List[str]] = None
) -> Dict[str, Any]:
    catalog = load_demo_products()
    gender = preferences.get("gender")
    if not gender and photo_analysis:
        gender = photo_analysis.get("gender_presentation", "men")
    if not gender:
        gender = "men"

    # Age and Age Group resolution (non-discriminating baseline)
    user_age = int(preferences.get("age", 24))
    user_age_group = preferences.get("age_group", "young_adult")

    items_by_type = get_items_by_type(catalog, gender)
    if gender == "women":
        items_by_type["tops"] = items_by_type["tops"] + items_by_type.get("dresses_sarees", [])

    # Anti-duplication: strictly exclude previously loaded/viewed items
    exclude_set = set(exclude_item_ids) if exclude_item_ids else set()
    if exclude_set:
        for cat_k, it_list in items_by_type.items():
            non_ex = [it for it in it_list if it["id"] not in exclude_set]
            if len(non_ex) >= 4:
                items_by_type[cat_k] = non_ex

    user_styles = preferences.get("styles", ["Casual"])
    user_occasion = preferences.get("occasion", "Daily Wear")
    user_budget = int(preferences.get("budget", 5000))
    user_fit = preferences.get("fit", "Regular")
    preferred_colors = preferences.get("preferred_colors", [])
    avoided_colors = preferences.get("avoided_colors", [])
    
    rec_palette_colors = []
    undertone_label = "Warm Golden Undertone"
    undertone_key = "warm_golden"
    optimal_fit = None

    if photo_analysis:
        if "color_palette" in photo_analysis:
            p_dict = photo_analysis["color_palette"]
            undertone_label = photo_analysis.get("complexion_undertone", "Warm Golden Undertone")
            undertone_key = photo_analysis.get("undertone_key", "warm_golden")
            for rec in p_dict.get("recommended", []):
                rec_palette_colors.append(rec.get("name", ""))
            for n in p_dict.get("neutrals", []):
                rec_palette_colors.append(n.get("name", ""))
            for a in p_dict.get("accents", []):
                rec_palette_colors.append(a.get("name", ""))
        # Fit recommendation removed in favor of ageless, body-neutral styling
        pass

    WOMEN_MASTER_PROFILES = [
        {"name": "Look 1 — Modern Silk & Tailored Poise", "style": "Smart Casual", "theme": "silk_tailored", "occasion": "Daily Wear", "top_cat": ["shirt", "kurtis", "dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 2 — Flared Palazzo & Kurti Fusion", "style": "Traditional", "theme": "flared_palazzo", "occasion": "Festive", "top_cat": ["kurtis", "shirt"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 3 — Ethereal Heritage Saree Elegance", "style": "Traditional", "theme": "heritage_saree", "occasion": "Wedding", "top_cat": ["sarees"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 4 — Sunlit Tiered Maxi Dress", "style": "Casual", "theme": "sunlit_resort", "occasion": "Brunch", "top_cat": ["dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 5 — Contemporary City Linen & Wide-Leg", "style": "Casual", "theme": "linen_wideleg", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 6 — Evening Satin Cocktail Gown", "style": "Party", "theme": "evening_cocktail", "occasion": "Party", "top_cat": ["dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 7 — Contoured Blazer & Cigarette Trousers", "style": "Formal", "theme": "power_chic", "occasion": "Office", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes"]},
        {"name": "Look 8 — Artisanal Chikankari / Zari Ensemble", "style": "Traditional", "theme": "artisanal_chikankari", "occasion": "Festive", "top_cat": ["kurtis", "sarees"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 9 — Fluid Satin Slip Skirt & Knit Contour", "style": "Smart Casual", "theme": "satin_slip", "occasion": "Date", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["skirts", "trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 10 — Vacation Smocked Bodice Sundress", "style": "Casual", "theme": "vacation_breeze", "occasion": "Travel", "top_cat": ["dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 11 — Modern Draped Trench & High-Rise Pant", "style": "Smart Casual", "theme": "draped_outerwear", "occasion": "Travel", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 12 — Royal Banarasi Katan Silk Saree", "style": "Traditional", "theme": "royal_banarasi", "occasion": "Wedding", "top_cat": ["sarees"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 13 — Minimalist Wrap Blouse & Tailored Chino", "style": "Minimalist", "theme": "clean_wrap", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 14 — Midnight Velvet Gala Dress", "style": "Party", "theme": "midnight_velvet", "occasion": "Party", "top_cat": ["dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 15 — French Riviera Linen Button-Down & Skirt", "style": "Casual", "theme": "riviera_skirt", "occasion": "Brunch", "top_cat": ["shirt"], "bot_cat": ["skirts", "trousers"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 16 — Executive Double-Breasted Power Suit", "style": "Formal", "theme": "executive_chic", "occasion": "Office", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes"]},
        {"name": "Look 17 — Streetwear Shacket & Relaxed Denim", "style": "Streetwear", "theme": "utility_street", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["jeans", "trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 18 — Quiet Luxury Ribbed Knit & Pleated Skirt", "style": "Minimalist", "theme": "knit_pleated", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["skirts", "trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 19 — Golden Hour Organza Saree & Mules", "style": "Traditional", "theme": "organza_sunset", "occasion": "Party", "top_cat": ["sarees"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 20 — One-Shoulder Asymmetric Soiree Dress", "style": "Party", "theme": "asymmetric_glam", "occasion": "Party", "top_cat": ["dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 21 — Contemporary A-Line Kurti & Cigarette Pants", "style": "Traditional", "theme": "aline_kurti", "occasion": "Office", "top_cat": ["kurtis"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 22 — Resort Smocked Sundress & Woven Slides", "style": "Casual", "theme": "resort_slides", "occasion": "Travel", "top_cat": ["dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals"]},
        {"name": "Look 23 — Downtown Cropped Moto & High-Waist Denim", "style": "Streetwear", "theme": "moto_denim", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 24 — Red Carpet Satin Slip & Statement Stilettos", "style": "Party", "theme": "red_carpet", "occasion": "Party", "top_cat": ["dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 25 — Lavender Silk Organza Saree & Mules", "style": "Traditional", "theme": "organza_lavender", "occasion": "Wedding", "top_cat": ["sarees"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 26 — Tailored Linen Waistcoat & Wide-Leg Trousers", "style": "Smart Casual", "theme": "waistcoat_wideleg", "occasion": "Office", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 27 — Pleated Georgette Anarkali & Juttis", "style": "Traditional", "theme": "georgette_anarkali", "occasion": "Festive", "top_cat": ["kurtis", "dresses"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 28 — Boxy Poplin Shirt & Raw Denim Flare", "style": "Casual", "theme": "poplin_flare", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["jeans", "trousers"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 29 — Velvet Corset & Drape Chiffon Skirt", "style": "Party", "theme": "corset_chiffon", "occasion": "Party", "top_cat": ["shirt", "dresses"], "bot_cat": ["skirts", "trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 30 — Asymmetric Rib Knit & Fluid Satin Trousers", "style": "Minimalist", "theme": "rib_satin", "occasion": "Date", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 31 — Coastal Crochet Knit & Linen Palazzo", "style": "Casual", "theme": "crochet_palazzo", "occasion": "Travel", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 32 — Double-Breasted Camel Trench & Ankle Pants", "style": "Formal", "theme": "camel_trench", "occasion": "Office", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 33 — Tussar Silk Saree & Burnished Brocade", "style": "Traditional", "theme": "tussar_brocade", "occasion": "Wedding", "top_cat": ["sarees"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 34 — Cropped Leather Biker & High-Rise Chinos", "style": "Streetwear", "theme": "biker_chinos", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["jeans", "trousers"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 35 — Drape Neck Midi Dress & Block Heels", "style": "Smart Casual", "theme": "drape_midi", "occasion": "Date", "top_cat": ["dresses", "shirt"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 36 — Oversized Graphic Hoodie & Parachute Pants", "style": "Streetwear", "theme": "graphic_parachute", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers"]}
    ]

    MEN_MASTER_PROFILES = [
        {"name": "Look 1 — Modern Minimalist", "style": "Minimalist", "theme": "clean_tonal", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 2 — Smart Casual Elegance", "style": "Smart Casual", "theme": "tailored_smart", "occasion": "Office", "top_cat": ["shirt", "t-shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals", "sneakers"]},
        {"name": "Look 3 — Contemporary Streetwear", "style": "Streetwear", "theme": "boxy_urban", "occasion": "College", "top_cat": ["t-shirt", "jacket"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 4 — Elevated Sharp Formal", "style": "Formal", "theme": "power_tailored", "occasion": "Office", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 5 — Traditional / Festive Fusion", "style": "Traditional", "theme": "artisanal_heritage", "occasion": "Festive", "top_cat": ["kurta", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 6 — Weekend Relaxed Comfort", "style": "Casual", "theme": "relaxed_resort", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "jeans", "shorts"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 7 — Evening Statement Glam", "style": "Party", "theme": "evening_glam", "occasion": "Party", "top_cat": ["jacket", "shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 8 — Transitional Layered Depth", "style": "Casual", "theme": "textured_layering", "occasion": "Travel", "top_cat": ["jacket", "shirt"], "bot_cat": ["jeans", "trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 9 — Monochromatic Architectural Noir", "style": "Minimalist", "theme": "noir_monochrome", "occasion": "Date", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 10 — Sartorial Sprezzatura Smart", "style": "Smart Casual", "theme": "sprezzatura_smart", "occasion": "Date", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 11 — Utilitarian Cargo Movement", "style": "Streetwear", "theme": "utility_movement", "occasion": "Daily Wear", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 12 — Modern Heritage Kurta / Silk", "style": "Traditional", "theme": "royal_celebration", "occasion": "Wedding", "top_cat": ["kurta", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 13 — Sunlit Sunday Brunch", "style": "Casual", "theme": "sunlit_resort", "occasion": "Brunch", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 14 — Dusk Rooftop Cocktails", "style": "Party", "theme": "sleek_night", "occasion": "Party", "top_cat": ["jacket", "shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 15 — High-Summer Linen Breeze", "style": "Casual", "theme": "airy_mediterranean", "occasion": "Travel", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "shorts"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 16 — Tailored Creative Atelier", "style": "Formal", "theme": "modern_atelier", "occasion": "Interview", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 17 — Athleisure Urban Flight", "style": "Streetwear", "theme": "performance_drape", "occasion": "Travel", "top_cat": ["t-shirt", "jacket"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers"]},
        {"name": "Look 18 — Quiet Luxury Knitwear", "style": "Minimalist", "theme": "cashmere_comfort", "occasion": "Daily Wear", "top_cat": ["t-shirt", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 19 — Gallery Opening Smart Chic", "style": "Smart Casual", "theme": "curator_elegance", "occasion": "Date", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 20 — Midnight Velvet & Silk Gala", "style": "Party", "theme": "velvet_dusk", "occasion": "Party", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 21 — Regal Banarasi Celebration", "style": "Traditional", "theme": "regal_heritage", "occasion": "Wedding", "top_cat": ["kurta", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 22 — Neapolitan Cotton & Loafers", "style": "Smart Casual", "theme": "neapolitan_chic", "occasion": "Brunch", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 23 — Downtown Denim on Denim", "style": "Streetwear", "theme": "vintage_trucker", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 24 — High-Contrast Black Tie Formal", "style": "Formal", "theme": "black_tie", "occasion": "Wedding", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 25 — Relaxed Linen Camp Shirt & Drawstring Pants", "style": "Casual", "theme": "linen_camp", "occasion": "Travel", "top_cat": ["shirt"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 26 — Fine Corduroy Overshirt & Carpenter Trousers", "style": "Streetwear", "theme": "cord_carpenter", "occasion": "Daily Wear", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 27 — Silk Blend Kurta & Churidar with Nehru Jacket", "style": "Traditional", "theme": "silk_nehru", "occasion": "Festive", "top_cat": ["kurta", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 28 — Structured Poplin Dress Shirt & Glen Plaid Trousers", "style": "Formal", "theme": "poplin_glen_plaid", "occasion": "Office", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 29 — Heavy French Terry Hoodie & Baggy Skate Jeans", "style": "Streetwear", "theme": "terry_baggy", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["jeans"], "sho_cat": ["sneakers"]},
        {"name": "Look 30 — Waffle Knit Quarter-Zip & Pleated Chinos", "style": "Smart Casual", "theme": "waffle_pleats", "occasion": "Date", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 31 — Textured Cuban Linen & Tailored Gurkha Pants", "style": "Smart Casual", "theme": "cuban_gurkha", "occasion": "Brunch", "top_cat": ["shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"name": "Look 32 — Royal Angrakha Kurta & Silk Dhoti / Trousers", "style": "Traditional", "theme": "royal_angrakha", "occasion": "Wedding", "top_cat": ["kurta", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "shoes"]},
        {"name": "Look 33 — Minimalist Mock Neck Knit & Relaxed Wool Slacks", "style": "Minimalist", "theme": "mock_wool", "occasion": "Office", "top_cat": ["t-shirt", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 34 — Vintage Washed Denim Jacket & Khaki Chinos", "style": "Casual", "theme": "denim_khaki", "occasion": "Daily Wear", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 35 — Satin Peak-Lapel Evening Tuxedo & Patent Oxfords", "style": "Party", "theme": "peak_tuxedo", "occasion": "Party", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 36 — Utility Ripstop Vest & Relaxed Parachute Pants", "style": "Streetwear", "theme": "ripstop_parachute", "occasion": "Travel", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]}
    ]

    UNISEX_MASTER_PROFILES = [
        {"name": "Look 1 — Oversized Heavyweight Boxy Tee & Parachutes", "style": "Streetwear", "theme": "boxy_parachute", "occasion": "College", "top_cat": ["t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 2 — Heavy Worker Duck Chore & Straight Denim", "style": "Streetwear", "theme": "worker_selvedge", "occasion": "Daily Wear", "top_cat": ["jacket", "shirt"], "bot_cat": ["jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 3 — Chalk Architectural Mock Neck & Pleated Chinos", "style": "Minimalist", "theme": "clean_tonal", "occasion": "Office", "top_cat": ["t-shirt", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 4 — Brushed French Terry Hoodie & Tech Cargos", "style": "Streetwear", "theme": "terry_cargo", "occasion": "Daily Wear", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 5 — Colorblock Shell Windbreaker & Baggy Skate Jeans", "style": "Streetwear", "theme": "colorblock_skate", "occasion": "College", "top_cat": ["jacket"], "bot_cat": ["jeans"], "sho_cat": ["sneakers"]},
        {"name": "Look 6 — Sage Green Pocket Tee & Relaxed Carpenters", "style": "Casual", "theme": "sage_carpenter", "occasion": "Travel", "top_cat": ["t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers", "sandals"]},
        {"name": "Look 7 — Buffalo Plaid Flannel Overshirt & Indigo Denim", "style": "Casual", "theme": "flannel_denim", "occasion": "Travel", "top_cat": ["shirt"], "bot_cat": ["jeans"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 8 — Monochromatic Raw Ecru Tee & Skate Chinos", "style": "Minimalist", "theme": "ecru_minimal", "occasion": "Brunch", "top_cat": ["t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 9 — MA-1 Reversible Flight Bomber & Multi-Pocket Cargos", "style": "Streetwear", "theme": "bomber_cargo", "occasion": "Party", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 10 — Athletic Quarter-Zip Pullover & Fleece Joggers", "style": "Casual", "theme": "athletic_fleece", "occasion": "Daily Wear", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 11 — Thermal Polar Fleece & Corduroy Trousers", "style": "Casual", "theme": "fleece_cord", "occasion": "Travel", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 12 — Modern Smart Sartorial Derby & Skater Chinos", "style": "Smart Casual", "theme": "derby_sartorial", "occasion": "College", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 13 — Acid Wash Typography Tee & Ripstop Cargos", "style": "Streetwear", "theme": "acid_ripstop", "occasion": "College", "top_cat": ["t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 14 — Minimalist Wool Coach Jacket & Drawstring Chinos", "style": "Smart Casual", "theme": "wool_coach", "occasion": "Office", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 15 — Sunlit Terracotta Resort Camp Shirt & Linen Pants", "style": "Casual", "theme": "resort_linen", "occasion": "Brunch", "top_cat": ["shirt"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 16 — Techwear Waterproof Shell & Parachute Trousers", "style": "Streetwear", "theme": "shell_parachute", "occasion": "Travel", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 17 — Architectural Ribbed Crewneck & Canvas Drill Pants", "style": "Minimalist", "theme": "ribbed_canvas", "occasion": "Daily Wear", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 18 — Washed Indigo Denim Overshirt & Field Trousers", "style": "Casual", "theme": "denim_field", "occasion": "Daily Wear", "top_cat": ["shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 19 — Boxy Pique Polo & Tailored Pleated Slacks", "style": "Smart Casual", "theme": "pique_pleats", "occasion": "Date", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 20 — All-Black Urban Matrix Streetwear Ensemble", "style": "Streetwear", "theme": "matrix_black", "occasion": "Party", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 21 — Contemporary Baggy Skate Denim & Court Lows", "style": "Streetwear", "theme": "baggy_court", "occasion": "College", "top_cat": ["t-shirt", "shirt"], "bot_cat": ["jeans"], "sho_cat": ["sneakers"]},
        {"name": "Look 22 — Relaxed Double-Knee Carpenter & Retro Runners", "style": "Casual", "theme": "carpenter_runner", "occasion": "Daily Wear", "top_cat": ["t-shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 23 — Suede Chelsea Pull-On & Tailored Chinos", "style": "Smart Casual", "theme": "chelsea_smart", "occasion": "Date", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 24 — Gallery Minimalist Mock Neck & Lug Sole Derbies", "style": "Minimalist", "theme": "gallery_monochrome", "occasion": "Date", "top_cat": ["t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"name": "Look 25 — Vintage College Letterman & Relaxed Selvedge Denim", "style": "Streetwear", "theme": "letterman_selvedge", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["jeans"], "sho_cat": ["sneakers"]},
        {"name": "Look 26 — Crisp Poplin Band Collar Shirt & Wide Chinos", "style": "Minimalist", "theme": "band_collar_wide", "occasion": "Daily Wear", "top_cat": ["shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 27 — Waffle Knit Polo & Straight Fit Linen Trousers", "style": "Casual", "theme": "waffle_polo_linen", "occasion": "Brunch", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sandals", "sneakers"]},
        {"name": "Look 28 — Heavyweight Canvas Chore Coat & Painter Pants", "style": "Casual", "theme": "chore_painter", "occasion": "Daily Wear", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 29 — Monochromatic Dark Wash Denim Trucker & Jeans", "style": "Streetwear", "theme": "dark_trucker_denim", "occasion": "College", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"name": "Look 30 — Relaxed Camp Collar Abstract Shirt & Skate Pants", "style": "Casual", "theme": "abstract_camp_skate", "occasion": "Travel", "top_cat": ["shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers", "sandals"]},
        {"name": "Look 31 — Polar Fleece Half-Zip & Ripstop Cargo Trousers", "style": "Streetwear", "theme": "fleece_cargo_trip", "occasion": "Daily Wear", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 32 — Tailored Wool-Blend Blazer & Drawstring Trousers", "style": "Smart Casual", "theme": "wool_blazer_drawstring", "occasion": "Office", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 33 — Oversized Heavyweight Longsleeve & Utility Pants", "style": "Streetwear", "theme": "heavy_longsleeve_utility", "occasion": "College", "top_cat": ["t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 34 — Chunky Ribbed Cardigan & Relaxed Chinos", "style": "Minimalist", "theme": "ribbed_cardigan_chinos", "occasion": "Date", "top_cat": ["jacket", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"name": "Look 35 — Reflective Cyber Shell Jacket & Parachute Pants", "style": "Streetwear", "theme": "cyber_shell_parachute", "occasion": "Party", "top_cat": ["jacket"], "bot_cat": ["trousers"], "sho_cat": ["sneakers"]},
        {"name": "Look 36 — Striped Oxford Button-Down & Tailored Chino Shorts", "style": "Smart Casual", "theme": "striped_oxford_shorts", "occasion": "Brunch", "top_cat": ["shirt"], "bot_cat": ["trousers", "shorts"], "sho_cat": ["shoes", "sandals"]}
    ]

    if gender == "women":
        master_profiles = WOMEN_MASTER_PROFILES
    elif gender == "unisex":
        master_profiles = UNISEX_MASTER_PROFILES
    else:
        master_profiles = MEN_MASTER_PROFILES

    # Prioritize profiles dynamically based on user's questionnaire style, occasion, and age preferences
    user_primary_style = user_styles[0].lower() if user_styles else "casual"
    user_styles_lower = [s.lower() for s in user_styles]

    profile_scores = []
    for p in master_profiles:
        p_score = 0
        p_style = p["style"].lower()
        p_occ = p["occasion"].lower()

        # 1. Style alignment
        if p_style == user_primary_style:
            p_score += 80
        elif p_style in user_styles_lower:
            p_score += 45
        elif (user_primary_style in ["casual", "minimalist"] and p_style in ["casual", "minimalist"]):
            p_score += 20
        elif (user_primary_style in ["formal", "smart casual"] and p_style in ["formal", "smart casual"]):
            p_score += 20
        elif (user_primary_style in ["streetwear", "casual"] and p_style in ["streetwear", "casual"]):
            p_score += 20

        # 2. Occasion alignment
        if user_occasion.lower() in p_occ or p_occ in user_occasion.lower():
            p_score += 50
        elif p_occ in ["daily wear", "travel", "brunch"] and user_occasion.lower() in ["daily wear", "travel", "brunch", "casual"]:
            p_score += 25

        # 3. Dynamic anti-bias variety entropy
        if diversity_boost:
            p_score += random.randint(-12, 12)

        # 4. Photo analysis aesthetic vibe synergy (if available)
        if photo_analysis:
            cur_vibe = (photo_analysis.get("visible_clothing") or {}).get("current_vibe", "").lower()
            if cur_vibe:
                if any(w in cur_vibe for w in ["casual", "relaxed", "everyday"]) and p_style in ["casual", "minimalist"]:
                    p_score += 15
                elif any(w in cur_vibe for w in ["formal", "tailored", "work"]) and p_style in ["formal", "smart casual"]:
                    p_score += 15
                elif any(w in cur_vibe for w in ["street", "urban", "edgy"]) and p_style in ["streetwear"]:
                    p_score += 15

        # 5. Color affinity synergy: Boost profiles that have catalog garments matching user's preferred colors
        if preferred_colors:
            pref_lowers = [p_c.lower().strip() for p_c in preferred_colors if p_c]
            pref_fams = [resolve_color_profile(p_c).get("family") for p_c in preferred_colors if p_c]
            has_matching_top = any(
                t.get("category", "").lower() in p["top_cat"]
                and (
                    any(pl in t.get("color", "").lower() for pl in pref_lowers)
                    or resolve_color_profile(t.get("color", "")).get("family") in pref_fams
                )
                for t in items_by_type["tops"]
            )
            has_matching_bot = any(
                b.get("category", "").lower() in p["bot_cat"]
                and (
                    any(pl in b.get("color", "").lower() for pl in pref_lowers)
                    or resolve_color_profile(b.get("color", "")).get("family") in pref_fams
                )
                for b in items_by_type["bottoms"]
            )
            if has_matching_top:
                p_score += 35
            if has_matching_bot:
                p_score += 20

        profile_scores.append((p_score, p))

    # Sort descending so user's authentic taste always leads the recommendation order
    profile_scores.sort(key=lambda x: x[0], reverse=True)
    ranked_profiles = [p for _, p in profile_scores]

    # Optional style & occasion filtering
    filtered_profiles = ranked_profiles
    if style_filter:
        s_filter_lower = style_filter.lower()
        matching_profiles = [p for p in ranked_profiles if s_filter_lower in p["style"].lower()]
        if matching_profiles:
            filtered_profiles = matching_profiles

    if occasion_filter:
        o_filter_lower = occasion_filter.lower()
        matching_profiles = [p for p in filtered_profiles if o_filter_lower in p["occasion"].lower()]
        if matching_profiles:
            filtered_profiles = matching_profiles

    selected_profiles = filtered_profiles[offset : offset + count]
    if not selected_profiles:
        if filtered_profiles:
            cycles = (count // len(filtered_profiles)) + 2
            selected_profiles = (filtered_profiles * cycles)[offset : offset + count]
        else:
            selected_profiles = ranked_profiles[:count]

    outfits = []
    usage_counts: Dict[str, int] = {}
    seen_combos = set()
    seen_names = set()
    API_STORES = ["Myntra", "Flipkart", "Ajio", "Tata CLiQ"]

    pref_families_active = [resolve_color_profile(p).get("family") for p in preferred_colors if p]
    pref_families_active = [f for f in pref_families_active if f]
    pref_lower_active = [p.lower().strip() for p in preferred_colors if p]

    # Pre-check: Does the bottoms pool actually contain any items matching preferred colors?
    has_pref_bottoms = False
    if preferred_colors:
        for b in items_by_type["bottoms"]:
            b_col = b.get("color", "").lower()
            b_fam = resolve_color_profile(b.get("color", "")).get("family")
            if any(p in b_col or b_col in p for p in pref_lower_active) or (b_fam in pref_families_active and b_fam != "neutral"):
                has_pref_bottoms = True
                break

    for idx, profile in enumerate(selected_profiles):
        actual_idx = offset + idx
        raw_name = profile["name"].split(" — ")[-1] if " — " in profile["name"] else profile["name"]

        # Color-driven alternation:
        # If no preferred colors, anchor top by default
        # If preferred colors given, but no matching bottoms in catalog (e.g. menswear lavender), top MUST anchor 100% of looks!
        # If matching bottoms exist (e.g. women lavender skirts/palazzos), alternate between statement top and statement bottom!
        if not preferred_colors:
            anchor_top_color = True
        elif not has_pref_bottoms:
            anchor_top_color = True
        else:
            anchor_top_color = (actual_idx % 2 == 0)
        
        top_pref_colors = preferred_colors if anchor_top_color else []
        force_top = bool(preferred_colors and anchor_top_color)
        top_must_be_neutral = bool(preferred_colors and not anchor_top_color)

        # Multi-API store rotation: Ensure all 4 supported APIs (Myntra, Flipkart, Ajio, Tata CLiQ) are evenly curated
        top_store_target = API_STORES[actual_idx % len(API_STORES)]
        bot_store_target = API_STORES[(actual_idx + 1) % len(API_STORES)]
        sho_store_target = API_STORES[(actual_idx + 2) % len(API_STORES)]

        # Category resolution for top wear:
        # When bottom is the statement piece, top MUST be a separable garment (shirt, blouse, kurti, t-shirt, jacket)
        # NEVER a one-piece dress or saree, so bottom pairing is always coherent
        top_allowed_cats = profile.get("top_cat", ["shirt", "t-shirt"])
        if not anchor_top_color and preferred_colors:
            separable_cats = [c for c in top_allowed_cats if c.lower() not in ["dresses", "sarees"]]
            top_allowed_cats = separable_cats if separable_cats else ["shirt", "t-shirt", "kurtis", "jacket"]
        elif force_top and top_allowed_cats and preferred_colors:
            # Ensure specific category doesn't starve the forced preferred color
            has_cat_pref = any(
                (it.get("category", "").lower() in [c.lower() for c in top_allowed_cats]) and (
                    any(p in it.get("color", "").lower() for p in pref_lower_active)
                    or (resolve_color_profile(it.get("color", "")).get("family") in pref_families_active and resolve_color_profile(it.get("color", "")).get("family") != "neutral")
                )
                for it in items_by_type["tops"]
            )
            if not has_cat_pref:
                top_allowed_cats = None

        # 1. Category-aware & style-aware item selection with anti-bias usage tracking
        top = select_best_item_for_profile(
            items_pool=items_by_type["tops"],
            target_style=profile["style"],
            target_occasion=profile["occasion"],
            usage_counts=usage_counts,
            preferred_colors=top_pref_colors,
            avoided_colors=avoided_colors,
            user_fit=user_fit,
            allowed_categories=top_allowed_cats,
            user_age_group=user_age_group,
            recommended_palette_colors=rec_palette_colors,
            undertone_key=undertone_key,
            is_top_or_face=True,
            optimal_fit=optimal_fit,
            force_preferred_color=force_top,
            target_store=top_store_target,
            must_be_neutral=top_must_be_neutral,
            global_preferred_colors=preferred_colors,
            diversity_boost=diversity_boost
        )

        is_one_piece = top.get("category", "").lower() in ["dresses", "sarees"]

        # 2. Bottom selection:
        # If top is a one-piece ensemble (Dress or Saree), NO bottom item is selected!
        if is_one_piece:
            bottom = None
        else:
            top_color_str = top.get("color", "").lower()
            top_fam = resolve_color_profile(top.get("color", "")).get("family")
            top_has_pref = bool(
                preferred_colors and (
                    any(p.lower() in top_color_str for p in preferred_colors)
                    or (top_fam in pref_families_active and top_fam != "neutral")
                )
            )

            if top_has_pref:
                bot_pref_colors = []
                force_bottom = False
                bot_must_be_neutral = bool(preferred_colors)
            else:
                bot_pref_colors = preferred_colors
                force_bottom = bool(preferred_colors)
                bot_must_be_neutral = False

            bot_allowed_cats = profile.get("bot_cat")
            if force_bottom and bot_allowed_cats and preferred_colors:
                has_bot_cat_pref = any(
                    (it.get("category", "").lower() in [c.lower() for c in bot_allowed_cats]) and (
                        any(p in it.get("color", "").lower() for p in pref_lower_active)
                        or (resolve_color_profile(it.get("color", "")).get("family") in pref_families_active and resolve_color_profile(it.get("color", "")).get("family") != "neutral")
                    )
                    for it in items_by_type["bottoms"]
                )
                if not has_bot_cat_pref:
                    bot_allowed_cats = None

            forbidden_bot_ids = {bot_id for (t_id, bot_id) in seen_combos if t_id == top.get("id")}
            bottom = select_best_item_for_profile(
                items_pool=items_by_type["bottoms"],
                target_style=profile["style"],
                target_occasion=profile["occasion"],
                usage_counts=usage_counts,
                preferred_colors=bot_pref_colors,
                avoided_colors=avoided_colors,
                user_fit=user_fit,
                allowed_categories=bot_allowed_cats,
                complementary_color=top.get("color"),
                user_age_group=user_age_group,
                undertone_key=undertone_key,
                is_top_or_face=False,
                optimal_fit=optimal_fit,
                force_preferred_color=force_bottom,
                target_store=bot_store_target,
                forbidden_ids=forbidden_bot_ids,
                must_be_neutral=bot_must_be_neutral,
                global_preferred_colors=preferred_colors,
                diversity_boost=diversity_boost
            )

        seen_combos.add((top.get("id"), bottom.get("id") if bottom else None))

        # Dynamic outfit naming highlighting active color
        if preferred_colors:
            lead_c = preferred_colors[0]
            if lead_c.lower() in top.get("color", "").lower():
                outfit_name = f"Look {actual_idx + 1} — {top.get('color')} {raw_name}"
            elif bottom and lead_c.lower() in bottom.get("color", "").lower():
                outfit_name = f"Look {actual_idx + 1} — {bottom.get('color')} {raw_name}"
            else:
                outfit_name = f"Look {actual_idx + 1} — {raw_name}"
        else:
            outfit_name = f"Look {actual_idx + 1} — {raw_name}"

        base_look_name = outfit_name
        name_dedupe_idx = 2
        while outfit_name in seen_names:
            outfit_name = f"{base_look_name} ({name_dedupe_idx})"
            name_dedupe_idx += 1
        seen_names.add(outfit_name)

        sho_comp_color = bottom.get("color") if bottom else top.get("color")
        shoes = select_best_item_for_profile(
            items_pool=items_by_type["shoes"],
            target_style=profile["style"],
            target_occasion=profile["occasion"],
            usage_counts=usage_counts,
            preferred_colors=preferred_colors,
            avoided_colors=avoided_colors,
            user_fit=user_fit,
            allowed_categories=profile["sho_cat"],
            complementary_color=sho_comp_color,
            user_age_group=user_age_group,
            is_top_or_face=False,
            target_store=sho_store_target,
            global_preferred_colors=preferred_colors,
            diversity_boost=diversity_boost
        )

        acc = None
        if items_by_type.get("accessories"):
            acc = select_best_item_for_profile(
                items_pool=items_by_type["accessories"],
                target_style=profile["style"],
                target_occasion=profile["occasion"],
                usage_counts=usage_counts,
                preferred_colors=preferred_colors,
                avoided_colors=avoided_colors,
                user_fit=user_fit,
                allowed_categories=None,
                complementary_color=sho_comp_color,
                user_age_group=user_age_group,
                is_top_or_face=False,
                target_store=API_STORES[(actual_idx + 3) % len(API_STORES)],
                global_preferred_colors=preferred_colors,
                diversity_boost=diversity_boost
            )

        current_items = [top]
        if bottom is not None:
            current_items.append(bottom)
        current_items.append(shoes)
        if acc:
            current_items.append(acc)

        total_cost = sum(item["price"] for item in current_items)
        is_within_budget = total_cost <= user_budget
        
        score_breakdown = calculate_score_breakdown(
            outfit_items=current_items,
            user_styles=user_styles,
            user_occasion=user_occasion,
            user_budget=user_budget,
            user_fit=user_fit,
            preferred_colors=preferred_colors,
            avoided_colors=avoided_colors,
            recommended_palette_colors=rec_palette_colors,
            user_age=user_age,
            user_age_group=user_age_group,
            undertone_key=undertone_key,
            optimal_fit=optimal_fit
        )

        explanation = generate_outfit_explanation(
            outfit_name=outfit_name,
            style=profile["style"],
            occasion=profile["occasion"],
            top=top,
            bottom=bottom,
            shoes=shoes,
            undertone_desc=f"Harmonized for your {undertone_label}.",
            age=user_age,
            age_group=user_age_group,
            gender=gender
        )

        outfit_palette = [
            {"name": top.get("color", "Neutral"), "hex": top.get("hex", "#CCCCCC")},
        ]
        if bottom is not None:
            outfit_palette.append({"name": bottom.get("color", "Tonal"), "hex": bottom.get("hex", "#888888")})
        else:
            outfit_palette.append({"name": "Full-Length Drape", "hex": "#FAF8F5"})
        outfit_palette.append({"name": shoes.get("color", "Accent"), "hex": shoes.get("hex", "#333333")})
        if acc:
            outfit_palette.append({"name": acc.get("color", "Highlight"), "hex": acc.get("hex", "#B57B43")})

        top_cut_label = f"{top.get('category', 'Top').title()}"
        if is_one_piece:
            bot_cut_label = "Complete Full-Length One-Piece Drape (No bottom required)"
        else:
            bot_cut_label = f"{bottom.get('category', 'Bottom').title()}"
        footwear_cut_label = f"{shoes.get('category', 'Footwear').title()} in {shoes.get('color', 'Neutral')}"
        tailoring_rationale = (
            "Coordinated for harmonious color balance, occasion elegance, and effortless drape."
        )
        fit_check_notes = {
            "top_cut": top_cut_label,
            "bottom_cut": bot_cut_label,
            "footwear_line": footwear_cut_label,
            "tailoring_rationale": tailoring_rationale,
            "is_one_piece": is_one_piece
        }

        stores_in_look = list(dict.fromkeys([it.get("store") for it in current_items if it.get("store")]))
        primary_store = top.get("store") or "Myntra"
        if len(stores_in_look) == 1:
            store_badge = f"🛍️ {stores_in_look[0]} Exclusive"
        elif "Flipkart" in stores_in_look and "Myntra" in stores_in_look:
            store_badge = "⚡ Flipkart Assured & Myntra"
        elif "Ajio" in stores_in_look and "Tata CLiQ" in stores_in_look:
            store_badge = "💎 Tata CLiQ Luxe & Ajio"
        else:
            store_badge = f"🛍️ Multi-Store: {' + '.join(stores_in_look[:2])}"

        outfits.append({
            "id": f"outfit-rec-{actual_idx + 1}",
            "name": outfit_name,
            "style": profile["style"],
            "occasion": profile["occasion"],
            "color_palette": outfit_palette,
            "top": top,
            "bottom": bottom,
            "shoes": shoes,
            "accessory": acc,
            "is_one_piece": is_one_piece,
            "fit_check_notes": fit_check_notes,
            "estimated_budget": total_cost,
            "is_within_budget": is_within_budget,
            "budget_status_message": "Within Selected Budget" if is_within_budget else "Closest Budget Alternative",
            "ai_recommendation_score": score_breakdown["overall_score"],
            "score_breakdown": score_breakdown,
            "why_this_works": explanation,
            "image": top.get("image") or shoes.get("image"),
            "demo": True,
            "age_bracket": user_age_group,
            "target_age": user_age,
            "debiased_curation": True,
            "optimal_fit_badge": None,
            "optimal_fit": None,
            "primary_store": primary_store,
            "store": primary_store,
            "store_badge": store_badge,
            "stores_represented": stores_in_look
        })

    all_over = all(not o["is_within_budget"] for o in outfits)
    budget_notice = "No complete look matched your exact budget. Here are the closest high-synergy alternatives." if all_over else None

    return {
        "outfits": outfits,
        "total_generated": len(outfits),
        "budget_notice": budget_notice,
        "selected_budget": user_budget,
        "gender_mode": gender,
        "age_mode": user_age,
        "age_group_mode": user_age_group,
        "optimal_fit_mode": None,
        "diversity_algorithm": "Debiased Anti-Repetition Ensemble Matrix",
        "distinct_items_used": len(usage_counts)
    }

def generate_complete_look(product_id: str) -> Dict[str, Any]:
    catalog = load_demo_products()
    selected_item = next((item for item in catalog if item["id"] == product_id), None)
    if not selected_item:
        selected_item = catalog[0]
    selected_item = shopping_service.enrich_product(selected_item)

    gender = selected_item.get("gender", "unisex")
    items_by_type = get_items_by_type(catalog, gender)
    if gender == "women":
        items_by_type["tops"] = items_by_type["tops"] + items_by_type.get("dresses_sarees", [])

    looks = []
    themes = [
        {"type": "Look A — Relaxed Everyday Casual", "style": "Casual", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sandals", "sneakers"]},
        {"type": "Look B — Contemporary Streetwear", "style": "Streetwear", "occasion": "College", "top_cat": ["t-shirt", "jacket"], "bot_cat": ["trousers", "jeans"], "sho_cat": ["sneakers", "shoes"]},
        {"type": "Look C — Smart Casual / Date Night", "style": "Smart Casual", "occasion": "Date", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes", "sandals"]},
        {"type": "Look D — Structured Smart Formal", "style": "Formal", "occasion": "Office", "top_cat": ["shirt", "jacket"], "bot_cat": ["trousers"], "sho_cat": ["shoes"]},
        {"type": "Look E — Weekend Layered Comfort", "style": "Casual", "occasion": "Travel", "top_cat": ["jacket", "shirt"], "bot_cat": ["jeans", "trousers"], "sho_cat": ["shoes", "sneakers"]},
        {"type": "Look F — Festive & Heritage Fusion", "style": "Traditional", "occasion": "Festive", "top_cat": ["kurta", "kurtis", "jacket", "sarees"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["sandals", "shoes"]},
        {"type": "Look G — High-Contrast Evening Statement", "style": "Party", "occasion": "Party", "top_cat": ["jacket", "shirt"], "bot_cat": ["trousers", "skirts"], "sho_cat": ["shoes", "sandals"]},
        {"type": "Look H — Architectural Minimalist", "style": "Minimalist", "occasion": "Daily Wear", "top_cat": ["shirt", "t-shirt"], "bot_cat": ["trousers"], "sho_cat": ["sneakers", "shoes"]}
    ]

    is_one_piece = selected_item.get("category", "").lower() in ["dresses", "sarees"]
    is_top = selected_item.get("category", "").lower() in ["shirt", "t-shirt", "jacket", "kurta", "kurtis", "dresses", "sarees"]
    is_bottom = selected_item.get("category", "").lower() in ["jeans", "trousers", "skirts", "shorts"]

    usage_counts: Dict[str, int] = {selected_item["id"]: 99}

    for i, theme in enumerate(themes):
        if is_one_piece:
            top = selected_item
            bottom = None
        elif is_top:
            top = selected_item
            bottom = select_best_item_for_profile(
                items_pool=items_by_type["bottoms"],
                target_style=theme["style"],
                target_occasion=theme["occasion"],
                usage_counts=usage_counts,
                preferred_colors=[],
                avoided_colors=[],
                allowed_categories=theme["bot_cat"],
                complementary_color=top.get("color")
            )
        elif is_bottom:
            bottom = selected_item
            top = select_best_item_for_profile(
                items_pool=items_by_type["tops"],
                target_style=theme["style"],
                target_occasion=theme["occasion"],
                usage_counts=usage_counts,
                preferred_colors=[],
                avoided_colors=[],
                allowed_categories=theme["top_cat"],
                complementary_color=bottom.get("color")
            )
        else:
            top = select_best_item_for_profile(
                items_pool=items_by_type["tops"],
                target_style=theme["style"],
                target_occasion=theme["occasion"],
                usage_counts=usage_counts,
                preferred_colors=[],
                avoided_colors=[],
                allowed_categories=theme["top_cat"]
            )
            bottom = select_best_item_for_profile(
                items_pool=items_by_type["bottoms"],
                target_style=theme["style"],
                target_occasion=theme["occasion"],
                usage_counts=usage_counts,
                preferred_colors=[],
                avoided_colors=[],
                allowed_categories=theme["bot_cat"],
                complementary_color=top.get("color")
            )

        sho_comp = bottom.get("color") if bottom else top.get("color")
        shoes = select_best_item_for_profile(
            items_pool=items_by_type["shoes"],
            target_style=theme["style"],
            target_occasion=theme["occasion"],
            usage_counts=usage_counts,
            preferred_colors=[],
            avoided_colors=[],
            allowed_categories=theme["sho_cat"],
            complementary_color=sho_comp
        )

        acc = None
        if items_by_type.get("accessories"):
            acc = select_best_item_for_profile(
                items_pool=items_by_type["accessories"],
                target_style=theme["style"],
                target_occasion=theme["occasion"],
                usage_counts=usage_counts,
                preferred_colors=[],
                avoided_colors=[]
            )

        items = [top]
        if bottom is not None:
            items.append(bottom)
        items.append(shoes)
        if acc:
            items.append(acc)
        total_cost = sum(it["price"] for it in items)

        looks.append({
            "id": f"complete-look-{i+1}",
            "name": theme["type"],
            "style": theme["style"],
            "occasion": theme["occasion"],
            "hero_item": selected_item,
            "top": top,
            "bottom": bottom,
            "is_one_piece": is_one_piece,
            "shoes": shoes,
            "accessory": acc,
            "estimated_budget": total_cost,
            "ai_recommendation_score": 90 + (i % 8),
            "why_this_works": f"Built intentionally around {selected_item.get('name')} as the hero statement piece. Paired with balanced complementary cuts and tones for a confident {theme['style']} presentation.",
            "demo": True
        })

    return {
        "hero_item": selected_item,
        "looks": looks
    }


def build_custom_outfit(
    top_id: str,
    bottom_id: Optional[str] = None,
    shoes_id: Optional[str] = None,
    accessory_id: Optional[str] = None,
    name: str = "Custom Curated Ensemble",
    occasion: str = "Daily Wear",
    style: str = "Smart Casual"
) -> Dict[str, Any]:
    catalog = load_demo_products()
    catalog_map = {item["id"]: shopping_service.enrich_product(item) for item in catalog}
    top = catalog_map.get(top_id) or catalog_map[catalog[0]["id"]]
    top_cat = top.get("category", "").lower()

    is_one_piece = (top_cat in ["dresses", "sarees"]) or not bottom_id or str(bottom_id).lower() in ["none", "null", ""]
    if is_one_piece:
        bottom = None
    else:
        bottom = catalog_map.get(bottom_id)

    shoes = catalog_map.get(shoes_id) if shoes_id and str(shoes_id).lower() not in ["none", "null", ""] else None
    acc = catalog_map.get(accessory_id) if accessory_id and str(accessory_id).lower() not in ["none", "null", ""] else None

    items = [top]
    if bottom:
        items.append(bottom)
    if shoes:
        items.append(shoes)
    if acc:
        items.append(acc)

    total_cost = sum(item.get("price", 0) for item in items)
    palette = [
        {"name": top.get("color", "Top Tone"), "hex": top.get("hex", "#CCCCCC")},
    ]
    if bottom:
        palette.append({"name": bottom.get("color", "Bottom Tone"), "hex": bottom.get("hex", "#888888")})
    if shoes:
        palette.append({"name": shoes.get("color", "Footwear Tone"), "hex": shoes.get("hex", "#333333")})
    if acc:
        palette.append({"name": acc.get("color", "Acc Tone"), "hex": acc.get("hex", "#B57B43")})

    if is_one_piece:
        drape_name = "saree ensemble" if top_cat == "sarees" else ("one-piece dress" if top_cat == "dresses" else "solo statement silhouette")
        shoes_phrase = f" paired with {shoes['name']}" if shoes else ""
        rationale = f"Your custom {drape_name} featuring {top['name']}{shoes_phrase} creates an elegant silhouette tailored for {occasion}."
    else:
        shoes_phrase = f" and {shoes['name']}" if shoes else ""
        rationale = f"Your custom pairing of {top['name']} with {bottom['name'] if bottom else 'clean lines'}{shoes_phrase} creates a balanced aesthetic proportion tailored for {occasion}."

    return {
        "id": f"custom-outfit-{int(time.time()*1000)}",
        "name": name,
        "style": style,
        "occasion": occasion,
        "color_palette": palette,
        "top": top,
        "bottom": bottom,
        "shoes": shoes,
        "accessory": acc,
        "is_one_piece": is_one_piece,
        "estimated_budget": total_cost,
        "is_within_budget": True,
        "budget_status_message": "Custom Assembled Look",
        "ai_recommendation_score": 94,
        "score_breakdown": {
            "overall_score": 94,
            "style_compatibility": 95,
            "occasion_compatibility": 92,
            "color_compatibility": 94,
            "age_compatibility": 95,
            "budget_compatibility": 92,
            "fit_compatibility": 93
        },
        "why_this_works": rationale,
        "image": top.get("image") or (shoes.get("image") if shoes else ""),
        "demo": True
    }


def customize_outfit(outfit: Dict[str, Any], action: str, options: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    catalog = load_demo_products()
    gender = outfit.get("top", {}).get("gender", "men")
    items_by_type = get_items_by_type(catalog, gender)

    updated = outfit.copy()
    current_top_id = outfit.get("top", {}).get("id")
    current_bottom_id = outfit.get("bottom", {}).get("id") if outfit.get("bottom") else None
    current_shoes_id = outfit.get("shoes", {}).get("id") if outfit.get("shoes") else None

    if action == "change_top":
        new_tops = [t for t in items_by_type["tops"] if t["id"] != current_top_id]
        if new_tops:
            updated["top"] = random.choice(new_tops)
    elif action == "change_bottom":
        new_bots = [b for b in items_by_type["bottoms"] if b["id"] != current_bottom_id]
        if new_bots:
            updated["bottom"] = random.choice(new_bots)
            updated["is_one_piece"] = False
    elif action == "remove_bottom":
        updated["bottom"] = None
        updated["is_one_piece"] = True
    elif action == "add_bottom":
        new_bots = items_by_type["bottoms"]
        if new_bots:
            updated["bottom"] = random.choice(new_bots)
            updated["is_one_piece"] = False
    elif action == "change_shoes":
        new_shoes = [s for s in items_by_type["shoes"] if s["id"] != current_shoes_id]
        if new_shoes:
            updated["shoes"] = random.choice(new_shoes)
    elif action == "remove_shoes":
        updated["shoes"] = None
    elif action == "remove_accessory":
        updated["accessory"] = None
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
    elif action == "budget_under":
        max_budget = int(options.get("max_budget", 2500)) if options else 2500
        per_item_target = max_budget // (2 if updated.get("is_one_piece") else 3)
        cheaper_tops = sorted([t for t in items_by_type["tops"] if t.get("price", 9999) <= per_item_target], key=lambda x: x.get("price", 9999))
        if cheaper_tops:
            updated["top"] = cheaper_tops[0]
        if not updated.get("is_one_piece"):
            cheaper_bots = sorted([b for b in items_by_type["bottoms"] if b.get("price", 9999) <= per_item_target], key=lambda x: x.get("price", 9999))
            if cheaper_bots:
                updated["bottom"] = cheaper_bots[0]
        cheaper_shoes = sorted([s for s in items_by_type["shoes"] if s.get("price", 9999) <= per_item_target], key=lambda x: x.get("price", 9999))
        if cheaper_shoes:
            updated["shoes"] = cheaper_shoes[0]
        updated["is_within_budget"] = True
    elif action in ["monochrome_black", "make_monochrome_black"]:
        black_tops = [t for t in items_by_type["tops"] if "black" in t.get("color", "").lower() or "charcoal" in t.get("color", "").lower()]
        black_bots = [b for b in items_by_type["bottoms"] if "black" in b.get("color", "").lower() or "charcoal" in b.get("color", "").lower()]
        black_shoes = [s for s in items_by_type["shoes"] if "black" in s.get("color", "").lower() or "charcoal" in s.get("color", "").lower()]
        if black_tops:
            updated["top"] = black_tops[0]
        if black_bots and not updated.get("is_one_piece"):
            updated["bottom"] = black_bots[0]
        if black_shoes:
            updated["shoes"] = black_shoes[0]
        updated["style"] = "Monochrome Minimalist"
    elif action in ["rain_friendly", "weather_rain"]:
        casual_shoes = [s for s in items_by_type["shoes"] if s.get("category") == "Sneakers"]
        breathable_tops = [t for t in items_by_type["tops"] if "cotton" in t.get("description", "").lower() or "linen" in t.get("description", "").lower() or "tee" in t.get("category", "").lower()]
        if casual_shoes:
            updated["shoes"] = casual_shoes[0]
        if breathable_tops:
            updated["top"] = breathable_tops[0]
        updated["style"] = "Weather-Ready Casual"

    items = []
    if updated.get("top"):
        items.append(updated["top"])
    if updated.get("bottom"):
        items.append(updated["bottom"])
    if updated.get("shoes"):
        items.append(updated["shoes"])
    if updated.get("accessory"):
        items.append(updated["accessory"])

    updated["estimated_budget"] = sum(it.get("price", 0) for it in items)
    updated["why_this_works"] = f"Updated customized look: fine-tuned for {updated.get('style', 'Modern')} poise with harmonious tone balance."

    return updated


def generate_save_vs_splurge(outfit: Dict[str, Any]) -> Dict[str, Any]:
    """
    Generates style-matched 'Budget Dupe' and 'Luxe Splurge' versions of an outfit,
    calculating price differentials and savings percentages while preserving aesthetic coherence.
    """
    catalog = load_demo_products()
    gender = outfit.get("top", {}).get("gender", "men")
    items_by_type = get_items_by_type(catalog, gender)

    curated = outfit.copy()
    curated["tier"] = "curated"

    is_one_piece = bool(outfit.get("is_one_piece") or not outfit.get("bottom"))

    # Helper: find high-value budget item
    def find_cheaper_item(pool, current_item):
        if not current_item:
            return None
        c_color = current_item.get("color", "").lower()
        c_cat = current_item.get("category", "").lower()
        
        # 1. Exact category and color match with lower price
        matches = [it for it in pool if it.get("price", 9999) < current_item.get("price", 9999) and it.get("category", "").lower() == c_cat and c_color in it.get("color", "").lower()]
        if matches:
            return min(matches, key=lambda x: x.get("price", 9999))
        
        # 2. Same category with lower price
        cheaper = [it for it in pool if it.get("price", 9999) < current_item.get("price", 9999) and it.get("category", "").lower() == c_cat]
        if cheaper:
            return min(cheaper, key=lambda x: x.get("price", 9999))
            
        # 3. Any cheaper item in pool
        cheaper_any = [it for it in pool if it.get("price", 9999) < current_item.get("price", 9999)]
        if cheaper_any:
            return min(cheaper_any, key=lambda x: x.get("price", 9999))
            
        return current_item

    dupe_top = find_cheaper_item(items_by_type["tops"], curated.get("top"))
    dupe_bottom = find_cheaper_item(items_by_type["bottoms"], curated.get("bottom")) if not is_one_piece else None
    dupe_shoes = find_cheaper_item(items_by_type["shoes"], curated.get("shoes"))
    dupe_acc = find_cheaper_item(items_by_type.get("accessories", []), curated.get("accessory")) if curated.get("accessory") else None

    dupe_items = [i for i in [dupe_top, dupe_bottom, dupe_shoes, dupe_acc] if i]
    dupe_price = sum(it.get("price", 0) for it in dupe_items)
    curated_items = [i for i in [curated.get("top"), curated.get("bottom"), curated.get("shoes"), curated.get("accessory")] if i]
    curated_price = curated.get("estimated_budget") or sum(it.get("price", 0) for it in curated_items)
    
    savings_amount = max(0, curated_price - dupe_price)
    savings_percent = round((savings_amount / max(1, curated_price)) * 100) if curated_price > 0 else 0

    save_dupe = curated.copy()
    save_dupe["id"] = f"{curated.get('id', 'look')}-dupe"
    save_dupe["name"] = f"Budget Dupe — {curated.get('name', 'Curated Look')}"
    save_dupe["top"] = dupe_top
    save_dupe["bottom"] = dupe_bottom
    save_dupe["shoes"] = dupe_shoes
    save_dupe["accessory"] = dupe_acc
    save_dupe["estimated_budget"] = dupe_price
    save_dupe["tier"] = "dupe"
    save_dupe["dupe_badge"] = f"Save ₹{savings_amount:,} ({savings_percent}% Off)" if savings_amount > 0 else "High-Value Dupe"
    save_dupe["savings_amount"] = savings_amount
    save_dupe["savings_percent"] = savings_percent
    save_dupe["why_this_works"] = f"Aesthetic Dupe: Recreates the exact {curated.get('style', 'Modern')} color story and silhouette lines for ₹{dupe_price:,} (saving ₹{savings_amount:,}) using high-value everyday textiles."

    # Helper: find high-end luxe item
    def find_luxe_item(pool, current_item):
        if not current_item:
            return None
        c_cat = current_item.get("category", "").lower()
        c_color = current_item.get("color", "").lower()
        
        luxe_matches = [it for it in pool if it.get("price", 0) > current_item.get("price", 0) and it.get("category", "").lower() == c_cat]
        if luxe_matches:
            color_matches = [it for it in luxe_matches if c_color in it.get("color", "").lower()]
            if color_matches:
                return max(color_matches, key=lambda x: x.get("price", 0))
            return max(luxe_matches, key=lambda x: x.get("price", 0))
        return current_item

    splurge_top = find_luxe_item(items_by_type["tops"], curated.get("top"))
    splurge_bottom = find_luxe_item(items_by_type["bottoms"], curated.get("bottom")) if not is_one_piece else None
    splurge_shoes = find_luxe_item(items_by_type["shoes"], curated.get("shoes"))
    splurge_acc = find_luxe_item(items_by_type.get("accessories", []), curated.get("accessory")) if curated.get("accessory") else None

    splurge_items = [i for i in [splurge_top, splurge_bottom, splurge_shoes, splurge_acc] if i]
    splurge_price = sum(it.get("price", 0) for it in splurge_items)

    splurge = curated.copy()
    splurge["id"] = f"{curated.get('id', 'look')}-splurge"
    splurge["name"] = f"Luxe Edition — {curated.get('name', 'Curated Look')}"
    splurge["top"] = splurge_top
    splurge["bottom"] = splurge_bottom
    splurge["shoes"] = splurge_shoes
    splurge["accessory"] = splurge_acc
    splurge["estimated_budget"] = splurge_price
    splurge["tier"] = "splurge"
    splurge["dupe_badge"] = "✨ Crafted Luxe Edition"
    splurge["why_this_works"] = f"Luxe Splurge: Elevates this ensemble with structured tailoring, heritage weaves, and artisanal leather for an unmistakable luxury presence."

    return {
        "curated": curated,
        "save_dupe": save_dupe,
        "splurge": splurge,
        "savings_amount": savings_amount,
        "savings_percent": savings_percent
    }

