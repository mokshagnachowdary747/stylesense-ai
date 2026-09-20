"""
Recommendation Scoring Service for StyleSense AI.
Computes a transparent 5-factor AI recommendation score normalized from 0-100%:
- Style Match
- Occasion Match
- Color Compatibility
- Budget Match
- Fit Match
"""

from typing import Dict, List, Any

def calculate_score_breakdown(
    outfit_items: List[Dict[str, Any]],
    user_styles: List[str],
    user_occasion: str,
    user_budget: int,
    user_fit: str,
    preferred_colors: List[str],
    avoided_colors: List[str],
    recommended_palette_colors: List[str]
) -> Dict[str, Any]:
    """
    Evaluates outfit against user constraints and outputs transparent percentage scores.
    """
    total_cost = sum(item.get("price", 0) for item in outfit_items)
    
    # 1. Style Match (Check overlap between item styles and user preferred styles)
    style_matches = 0
    total_checks = 0
    user_styles_lower = [s.lower() for s in user_styles] if user_styles else ["casual"]
    for item in outfit_items:
        item_styles = [s.lower() for s in item.get("style", [])]
        overlap = any(s in item_styles for s in user_styles_lower)
        if overlap:
            style_matches += 1
        total_checks += 1
    style_score = int((style_matches / max(total_checks, 1)) * 30 + 68) # 68-98% range
    style_score = min(style_score, 98)

    # 2. Occasion Match
    occasion_matches = 0
    user_occ_lower = user_occasion.lower() if user_occasion else "daily wear"
    for item in outfit_items:
        item_occs = [o.lower() for o in item.get("occasion", [])]
        if user_occ_lower in item_occs or "daily wear" in item_occs:
            occasion_matches += 1
    occ_score = int((occasion_matches / max(total_checks, 1)) * 35 + 63)
    occ_score = min(occ_score, 97)

    # 3. Color Compatibility
    color_score = 85
    rec_colors_lower = [c.lower() for c in recommended_palette_colors]
    pref_colors_lower = [c.lower() for c in preferred_colors]
    avoid_colors_lower = [c.lower() for c in avoided_colors]
    
    for item in outfit_items:
        c_name = item.get("color", "").lower()
        if any(avoid in c_name for avoid in avoid_colors_lower if avoid):
            color_score -= 15
        elif any(pref in c_name for pref in pref_colors_lower if pref):
            color_score += 6
        elif any(rec in c_name for rec in rec_colors_lower if rec):
            color_score += 4
    color_score = max(55, min(color_score, 96))

    # 4. Budget Match
    if total_cost <= user_budget:
        # Closer to budget without exceeding is ideal
        ratio = total_cost / max(user_budget, 1)
        budget_score = int(88 + (ratio * 10))
    else:
        overshoot_ratio = (total_cost - user_budget) / max(user_budget, 1)
        budget_score = max(50, int(90 - (overshoot_ratio * 70)))
    budget_score = min(budget_score, 99)

    # 5. Fit Match
    fit_matches = 0
    user_fit_lower = user_fit.lower() if user_fit else "regular"
    for item in outfit_items:
        if item.get("fit", "").lower() == user_fit_lower:
            fit_matches += 1
        elif item.get("fit", "").lower() == "regular":
            fit_matches += 0.8
        else:
            fit_matches += 0.5
    fit_score = int((fit_matches / max(total_checks, 1)) * 25 + 72)
    fit_score = min(fit_score, 95)

    # Overall Weighted AI Match
    overall = int(
        style_score * 0.28 +
        occ_score * 0.25 +
        color_score * 0.20 +
        budget_score * 0.15 +
        fit_score * 0.12
    )
    overall = max(60, min(overall, 98))

    return {
        "overall_score": overall,
        "style_compatibility": style_score,
        "occasion_compatibility": occ_score,
        "color_compatibility": color_score,
        "budget_compatibility": budget_score,
        "fit_compatibility": fit_score,
        "notice": "This is an AI-generated recommendation score based on fashion synergy, not an objective measurement."
    }
