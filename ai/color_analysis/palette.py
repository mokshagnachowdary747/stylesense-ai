"""
Color science and undertone palette module for StyleSense AI.
Maps visual complexion undertones and seasonal color analysis to comprehensive fashion color palettes.
Supports 12-season sub-palettes and high-fidelity RGB/Hex mappings.
"""

from typing import Dict, List, Optional

UNDERTONE_PALETTES = {
    "warm_golden": {
        "undertone_name": "Warm Golden / Honey Undertone (Warm Spring & Autumn)",
        "season": "Warm Spring",
        "description": "Warm undertones radiate with earthy, gilded, and sunset-inspired shades that echo natural warmth and golden luminescence.",
        "recommended": [
            {"name": "Warm Beige", "hex": "#D4C5B9", "category": "recommended"},
            {"name": "Terracotta Rust", "hex": "#C86D51", "category": "recommended"},
            {"name": "Mustard Ochre", "hex": "#D99B26", "category": "recommended"},
            {"name": "Olive Green", "hex": "#5B6B46", "category": "recommended"},
            {"name": "Deep Moss", "hex": "#3E4E37", "category": "recommended"},
            {"name": "Camel Tan", "hex": "#B89772", "category": "recommended"},
        ],
        "neutrals": [
            {"name": "Ivory Cream", "hex": "#F5EFE6", "category": "neutrals"},
            {"name": "Espresso Brown", "hex": "#3D2E24", "category": "neutrals"},
            {"name": "Warm Charcoal", "hex": "#2E2B2A", "category": "neutrals"},
            {"name": "Khaki Sand", "hex": "#A3977B", "category": "neutrals"},
        ],
        "accents": [
            {"name": "Burnt Coral", "hex": "#E06D53", "category": "accents"},
            {"name": "Antique Gold", "hex": "#C5A880", "category": "accents"},
            {"name": "Turquoise Teal", "hex": "#2E8B82", "category": "accents"},
            {"name": "Warm Amber", "hex": "#FFBF00", "category": "accents"},
        ],
        "experiment": [
            {"name": "Cobalt Blue", "hex": "#1E4B94", "category": "experiment"},
            {"name": "Lavender Mist", "hex": "#BDB2CF", "category": "experiment"},
            {"name": "Emerald Green", "hex": "#1B6B4C", "category": "experiment"},
        ],
        "avoid_or_caution": [
            {"name": "Icy Silver", "hex": "#E0E5EB", "reason": "Can look stark and wash out warm golden undertones"},
            {"name": "Neon Cyan", "hex": "#00FFFF", "reason": "Creates harsh unnatural contrast with warm skin"},
            {"name": "Stark Chalk White", "hex": "#FFFFFF", "reason": "Warm skin looks richer with soft ivory or warm cream"}
        ]
    },
    "cool_rosy": {
        "undertone_name": "Cool Rosy / Porcelain Undertone (Cool Summer & Winter)",
        "season": "Cool Winter",
        "description": "Cool undertones look striking with jewel tones, crisp icy accents, and blue-based neutrals that bring out clarity and regal radiance.",
        "recommended": [
            {"name": "Deep Navy", "hex": "#1C2D42", "category": "recommended"},
            {"name": "Burgundy Wine", "hex": "#6A1A24", "category": "recommended"},
            {"name": "Emerald Green", "hex": "#1B5E41", "category": "recommended"},
            {"name": "Slate Blue", "hex": "#546E7A", "category": "recommended"},
            {"name": "Blush Rose", "hex": "#DDA7A5", "category": "recommended"},
            {"name": "Royal Cobalt", "hex": "#1A3B8B", "category": "recommended"},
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
            {"name": "Magenta Rose", "hex": "#C2185B", "category": "accents"},
        ],
        "experiment": [
            {"name": "Mustard Yellow", "hex": "#D4A017", "category": "experiment"},
            {"name": "Terracotta", "hex": "#C86D51", "category": "experiment"},
            {"name": "Olive Khaki", "hex": "#6B705C", "category": "experiment"},
        ],
        "avoid_or_caution": [
            {"name": "Mustard Ochre", "hex": "#D99B26", "reason": "Yellow-orange base can make cool rosy complexion look sallow"},
            {"name": "Muddy Khaki", "hex": "#7A7056", "reason": "Lacks the cool crispness needed to flatter rosy skin"},
            {"name": "Burnt Orange", "hex": "#CC5500", "reason": "Heavy warm pigments clash with pink/blue capillary undertones"}
        ]
    },
    "neutral_olive": {
        "undertone_name": "Neutral Olive / Hazel Undertone (Soft Autumn & Deep Olive)",
        "season": "Soft Autumn",
        "description": "Olive undertones have exceptional versatile balance, effortlessly carrying rich muted tones, mineral sage, and earthy plum colors.",
        "recommended": [
            {"name": "Sage Green", "hex": "#8A9A86", "category": "recommended"},
            {"name": "Rich Plum", "hex": "#5E2A40", "category": "recommended"},
            {"name": "Muted Terracotta", "hex": "#BA6B57", "category": "recommended"},
            {"name": "Dusty Rose", "hex": "#C98E8D", "category": "recommended"},
            {"name": "Deep Forest", "hex": "#2D4436", "category": "recommended"},
            {"name": "Deep Teal", "hex": "#1D5C63", "category": "recommended"},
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
            {"name": "Muted Copper", "hex": "#B87333", "category": "accents"},
        ],
        "experiment": [
            {"name": "Neon Lime", "hex": "#9CCC65", "category": "experiment"},
            {"name": "Soft Lilac", "hex": "#C5B3D4", "category": "experiment"},
            {"name": "Hot Fuchsia", "hex": "#D81B60", "category": "experiment"},
        ],
        "avoid_or_caution": [
            {"name": "Neon Lime", "hex": "#9CCC65", "reason": "Brings out green undertones excessively, causing a drained appearance"},
            {"name": "Fluorescent Yellow", "hex": "#FFFF00", "reason": "Too loud for the subtle mineral sophistication of olive skin"},
            {"name": "Baby Powder Pink", "hex": "#FFD1DC", "reason": "Pastel pale pink contrasts unnaturally with green-grey melanin balance"}
        ]
    },
    "deep_warm_rich": {
        "undertone_name": "Deep Warm / Rich Undertone (Deep Autumn & Deep Winter)",
        "season": "Deep Autumn",
        "description": "Deep rich complexions glow with saturated jewel tones, warm metallics, royal cobalt, and high-contrast clean architectural whites.",
        "recommended": [
            {"name": "Royal Cobalt", "hex": "#1A3B8B", "category": "recommended"},
            {"name": "Marigold Gold", "hex": "#E5A010", "category": "recommended"},
            {"name": "Crimson Ruby", "hex": "#9B111E", "category": "recommended"},
            {"name": "Lush Emerald", "hex": "#097969", "category": "recommended"},
            {"name": "Tangerine Glow", "hex": "#E65C00", "category": "recommended"},
            {"name": "Deep Navy", "hex": "#1B2A4A", "category": "recommended"},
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
        "avoid_or_caution": [
            {"name": "Pale Chalk Pastel", "hex": "#E8E4E1", "reason": "Low-contrast dusty tones look washed out and chalky against rich deep melanin"},
            {"name": "Muddy Olive Grey", "hex": "#606253", "reason": "Mutes natural glow; crisp saturated jewel tones look far superior"},
            {"name": "Faded Sand", "hex": "#C2B280", "reason": "Lacks pigment intensity to create dynamic silhouette balance"}
        ]
    },
}

# Alias resolution mapping for 12-season names to canonical palettes
SEASON_KEY_MAPPING = {
    "warm_spring": "warm_golden",
    "light_spring": "warm_golden",
    "clear_spring": "warm_golden",
    "cool_summer": "cool_rosy",
    "light_summer": "cool_rosy",
    "soft_summer": "cool_rosy",
    "soft_autumn": "neutral_olive",
    "warm_autumn": "warm_golden",
    "deep_autumn": "deep_warm_rich",
    "clear_winter": "cool_rosy",
    "cool_winter": "cool_rosy",
    "deep_winter": "deep_warm_rich",
    "olive": "neutral_olive",
    "warm": "warm_golden",
    "cool": "cool_rosy",
    "deep": "deep_warm_rich"
}

def resolve_undertone_key(raw_key: str) -> str:
    k = (raw_key or "").lower().strip().replace("-", "_").replace(" ", "_")
    if k in UNDERTONE_PALETTES:
        return k
    if k in SEASON_KEY_MAPPING:
        return SEASON_KEY_MAPPING[k]
    for m_k, canonical in SEASON_KEY_MAPPING.items():
        if m_k in k:
            return canonical
    return "warm_golden"

def get_palette_for_undertone(key: str = "warm_golden") -> Dict:
    selected_key = resolve_undertone_key(key)
    palette = UNDERTONE_PALETTES[selected_key].copy()
    palette["undertone_key"] = selected_key
    palette["disclaimer"] = "These are style suggestions, not rules. Wear whatever makes you feel confident."
    return palette
