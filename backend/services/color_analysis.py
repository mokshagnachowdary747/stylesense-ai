"""
Color analysis and harmony service for StyleSense AI.
Generates 4-tier fashion color palettes based on detected undertone and user preferences:
- Recommended Colors (complementary)
- Neutral Colors (foundational building blocks)
- Accent Colors (accessories/highlights)
- Experiment Colors (bold alternative choices)
"""

from typing import Dict, List

# Curated fashion color palettes for skin undertones & complexions
UNDERTONE_PALETTES = {
    "warm_golden": {
        "undertone_name": "Warm Golden / Honey Undertone",
        "description": "Warm undertones radiate with earthy, gilded, and sunset-inspired shades that echo natural warmth.",
        "recommended": [
            {"name": "Warm Beige", "hex": "#D4C5B9", "category": "recommended"},
            {"name": "Terracotta Rust", "hex": "#C86D51", "category": "recommended"},
            {"name": "Mustard Ochre", "hex": "#D99B26", "category": "recommended"},
            {"name": "Olive Green", "hex": "#5B6B46", "category": "recommended"},
            {"name": "Deep Moss", "hex": "#3E4E37", "category": "recommended"},
        ],
        "neutrals": [
            {"name": "Ivory Cream", "hex": "#F5EFE6", "category": "neutrals"},
            {"name": "Espresso Brown", "hex": "#3D2E24", "category": "neutrals"},
            {"name": "Warm Charcoal", "hex": "#2E2B2A", "category": "neutrals"},
            {"name": "Camel Tan", "hex": "#B89772", "category": "neutrals"},
        ],
        "accents": [
            {"name": "Burnt Coral", "hex": "#E06D53", "category": "accents"},
            {"name": "Antique Gold", "hex": "#C5A880", "category": "accents"},
            {"name": "Turquoise Teal", "hex": "#2E8B82", "category": "accents"},
        ],
        "experiment": [
            {"name": "Cobalt Blue", "hex": "#1E4B94", "category": "experiment"},
            {"name": "Lavender Mist", "hex": "#BDB2CF", "category": "experiment"},
            {"name": "Emerald Green", "hex": "#1B6B4C", "category": "experiment"},
        ],
    },
    "cool_rosy": {
        "undertone_name": "Cool Rosy / Porcelain Undertone",
        "description": "Cool undertones look striking with jewel tones, crisp icy accents, and blue-based neutrals.",
        "recommended": [
            {"name": "Deep Navy", "hex": "#1C2D42", "category": "recommended"},
            {"name": "Burgundy Wine", "hex": "#6A1A24", "category": "recommended"},
            {"name": "Emerald Green", "hex": "#1B5E41", "category": "recommended"},
            {"name": "Slate Blue", "hex": "#546E7A", "category": "recommended"},
            {"name": "Blush Rose", "hex": "#DDA7A5", "category": "recommended"},
        ],
        "neutrals": [
            {"name": "Crisp White", "hex": "#FFFFFF", "category": "neutrals"},
            {"name": "Slate Grey", "hex": "#4F5D65", "category": "neutrals"},
            {"name": "Jet Black", "hex": "#121212", "category": "neutrals"},
            {"name": "Cool Taupe", "hex": "#9E958C", "category": "neutrals"},
        ],
        "accents": [
            {"name": "Icy Silver", "hex": "#C0C7CE", "category": "accents"},
            {"name": "Berry Plum", "hex": "#842A4F", "category": "accents"},
            {"name": "Electric Cyan", "hex": "#26C6DA", "category": "accents"},
        ],
        "experiment": [
            {"name": "Mustard Yellow", "hex": "#D4A017", "category": "experiment"},
            {"name": "Terracotta", "hex": "#C86D51", "category": "experiment"},
            {"name": "Olive Khaki", "hex": "#6B705C", "category": "experiment"},
        ],
    },
    "neutral_olive": {
        "undertone_name": "Neutral Olive / Hazel Undertone",
        "description": "Olive undertones have exceptional versatility, effortlessly carrying rich muted tones and earthy mineral colors.",
        "recommended": [
            {"name": "Sage Green", "hex": "#8A9A86", "category": "recommended"},
            {"name": "Rich Plum", "hex": "#5E2A40", "category": "recommended"},
            {"name": "Muted Terracotta", "hex": "#BA6B57", "category": "recommended"},
            {"name": "Dusty Rose", "hex": "#C98E8D", "category": "recommended"},
            {"name": "Deep Forest", "hex": "#2D4436", "category": "recommended"},
        ],
        "neutrals": [
            {"name": "Oatmeal Beige", "hex": "#DDD5C7", "category": "neutrals"},
            {"name": "Charcoal Grey", "hex": "#383B3E", "category": "neutrals"},
            {"name": "Off-White", "hex": "#F4F1EA", "category": "neutrals"},
            {"name": "Dark Walnut", "hex": "#3B2F2F", "category": "neutrals"},
        ],
        "accents": [
            {"name": "Burnished Bronze", "hex": "#A27035", "category": "accents"},
            {"name": "Warm Ochre", "hex": "#CCA038", "category": "accents"},
            {"name": "Deep Teal", "hex": "#1D5C63", "category": "accents"},
        ],
        "experiment": [
            {"name": "Neon Lime", "hex": "#9CCC65", "category": "experiment"},
            {"name": "Soft Lilac", "hex": "#C5B3D4", "category": "experiment"},
            {"name": "Hot Fuchsia", "hex": "#D81B60", "category": "experiment"},
        ],
    },
    "deep_warm_rich": {
        "undertone_name": "Deep Warm / Rich Undertone",
        "description": "Deep rich complexions glow with saturated jewel tones, warm metallics, and high-contrast clean whites.",
        "recommended": [
            {"name": "Royal Cobalt", "hex": "#1A3B8B", "category": "recommended"},
            {"name": "Marigold Gold", "hex": "#E5A010", "category": "recommended"},
            {"name": "Crimson Ruby", "hex": "#9B111E", "category": "recommended"},
            {"name": "Lush Emerald", "hex": "#097969", "category": "recommended"},
            {"name": "Tangerine Glow", "hex": "#E65C00", "category": "recommended"},
        ],
        "neutrals": [
            {"name": "Brilliant White", "hex": "#FFFFFF", "category": "neutrals"},
            {"name": "Rich Espresso", "hex": "#281E19", "category": "neutrals"},
            {"name": "Camel Khaki", "hex": "#C19A6B", "category": "neutrals"},
            {"name": "Onyx Black", "hex": "#0D0D0D", "category": "neutrals"},
        ],
        "accents": [
            {"name": "Polished Gold", "hex": "#FFD700", "category": "accents"},
            {"name": "Vibrant Fuchsia", "hex": "#C2185B", "category": "accents"},
            {"name": "Electric Turquoise", "hex": "#00CED1", "category": "accents"},
        ],
        "experiment": [
            {"name": "Pastel Mint", "hex": "#BCE3D4", "category": "experiment"},
            {"name": "Muted Slate", "hex": "#708090", "category": "experiment"},
            {"name": "Soft Beige", "hex": "#E6D7B8", "category": "experiment"},
        ],
    },
}

def get_palette_for_undertone(key: str = "warm_golden") -> Dict:
    """Returns color palette dictionary with disclaimer."""
    selected_key = key if key in UNDERTONE_PALETTES else "warm_golden"
    palette = UNDERTONE_PALETTES[selected_key].copy()
    palette["disclaimer"] = "These are style suggestions, not rules. Wear whatever makes you feel confident."
    return palette
