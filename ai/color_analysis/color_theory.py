"""
Color Theory and Harmony Engine for StyleSense AI.
Provides formal color science, undertone affinity scoring,
pairwise harmony evaluation (complementary, analogous, neutral grounding),
and clash detection.
"""

from typing import Dict, List, Tuple, Optional

COLOR_PROFILES: Dict[str, Dict[str, any]] = {
    # Neutrals
    "white": {"family": "neutral", "temp": "neutral", "value": "light", "chroma": "neutral", "hex": "#FFFFFF"},
    "crisp white": {"family": "neutral", "temp": "cool", "value": "light", "chroma": "neutral", "hex": "#FFFFFF"},
    "off-white": {"family": "neutral", "temp": "warm", "value": "light", "chroma": "neutral", "hex": "#F4F1EA"},
    "ivory": {"family": "neutral", "temp": "warm", "value": "light", "chroma": "neutral", "hex": "#F5EFE6"},
    "ivory cream": {"family": "neutral", "temp": "warm", "value": "light", "chroma": "neutral", "hex": "#F5EFE6"},
    "cream": {"family": "neutral", "temp": "warm", "value": "light", "chroma": "neutral", "hex": "#FDFBF7"},
    "beige": {"family": "earth", "temp": "warm", "value": "light", "chroma": "muted", "hex": "#D4C5B9"},
    "warm beige": {"family": "earth", "temp": "warm", "value": "light", "chroma": "muted", "hex": "#D4C5B9"},
    "oatmeal": {"family": "earth", "temp": "neutral", "value": "light", "chroma": "muted", "hex": "#DDD5C7"},
    "oatmeal beige": {"family": "earth", "temp": "neutral", "value": "light", "chroma": "muted", "hex": "#DDD5C7"},
    "camel": {"family": "earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#B89772"},
    "camel tan": {"family": "earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#B89772"},
    "tan": {"family": "earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#C19A6B"},
    "khaki": {"family": "earth", "temp": "warm", "value": "medium", "chroma": "muted", "hex": "#A3977B"},
    "brown": {"family": "earth", "temp": "warm", "value": "deep", "chroma": "balanced", "hex": "#4A3B32"},
    "espresso": {"family": "earth", "temp": "warm", "value": "deep", "chroma": "muted", "hex": "#3D2E24"},
    "espresso brown": {"family": "earth", "temp": "warm", "value": "deep", "chroma": "muted", "hex": "#3D2E24"},
    "grey": {"family": "neutral", "temp": "neutral", "value": "medium", "chroma": "neutral", "hex": "#808080"},
    "slate grey": {"family": "neutral", "temp": "cool", "value": "medium", "chroma": "muted", "hex": "#4F5D65"},
    "charcoal": {"family": "neutral", "temp": "neutral", "value": "deep", "chroma": "neutral", "hex": "#333333"},
    "charcoal grey": {"family": "neutral", "temp": "neutral", "value": "deep", "chroma": "neutral", "hex": "#383B3E"},
    "black": {"family": "neutral", "temp": "neutral", "value": "deep", "chroma": "neutral", "hex": "#121212"},
    "jet black": {"family": "neutral", "temp": "neutral", "value": "deep", "chroma": "neutral", "hex": "#121212"},
    "onyx black": {"family": "neutral", "temp": "neutral", "value": "deep", "chroma": "neutral", "hex": "#0D0D0D"},

    # Blues & Navies
    "navy": {"family": "blue", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#1B2A4A"},
    "deep navy": {"family": "blue", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#1C2D42"},
    "blue": {"family": "blue", "temp": "cool", "value": "medium", "chroma": "balanced", "hex": "#2563EB"},
    "cobalt": {"family": "blue", "temp": "cool", "value": "medium", "chroma": "vivid", "hex": "#1E4B94"},
    "royal cobalt": {"family": "blue", "temp": "cool", "value": "medium", "chroma": "vivid", "hex": "#1A3B8B"},
    "slate blue": {"family": "blue", "temp": "cool", "value": "medium", "chroma": "muted", "hex": "#546E7A"},
    "light blue": {"family": "blue", "temp": "cool", "value": "light", "chroma": "muted", "hex": "#93C5FD"},
    "cyan": {"family": "blue", "temp": "cool", "value": "light", "chroma": "vivid", "hex": "#26C6DA"},
    "electric cyan": {"family": "blue", "temp": "cool", "value": "light", "chroma": "vivid", "hex": "#26C6DA"},

    # Greens & Olives
    "olive": {"family": "green", "temp": "warm", "value": "medium", "chroma": "muted", "hex": "#5B6B46"},
    "olive green": {"family": "green", "temp": "warm", "value": "medium", "chroma": "muted", "hex": "#5B6B46"},
    "sage": {"family": "green", "temp": "neutral", "value": "light", "chroma": "muted", "hex": "#8A9A86"},
    "sage green": {"family": "green", "temp": "neutral", "value": "light", "chroma": "muted", "hex": "#8A9A86"},
    "moss": {"family": "green", "temp": "warm", "value": "deep", "chroma": "muted", "hex": "#3E4E37"},
    "deep moss": {"family": "green", "temp": "warm", "value": "deep", "chroma": "muted", "hex": "#3E4E37"},
    "forest": {"family": "green", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#2D4436"},
    "deep forest": {"family": "green", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#2D4436"},
    "emerald": {"family": "green", "temp": "cool", "value": "medium", "chroma": "vivid", "hex": "#1B5E41"},
    "emerald green": {"family": "green", "temp": "cool", "value": "medium", "chroma": "vivid", "hex": "#1B5E41"},
    "lush emerald": {"family": "green", "temp": "cool", "value": "medium", "chroma": "vivid", "hex": "#097969"},
    "teal": {"family": "green", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#1D5C63"},
    "deep teal": {"family": "green", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#1D5C63"},

    # Earth, Terracotta, Rust & Warm Metallics
    "terracotta": {"family": "warm_earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#C86D51"},
    "terracotta rust": {"family": "warm_earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#C86D51"},
    "rust": {"family": "warm_earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#B7410E"},
    "mustard": {"family": "yellow", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#D99B26"},
    "mustard ochre": {"family": "yellow", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#D99B26"},
    "ochre": {"family": "yellow", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#CCA038"},
    "gold": {"family": "yellow", "temp": "warm", "value": "medium", "chroma": "vivid", "hex": "#FFD700"},
    "antique gold": {"family": "yellow", "temp": "warm", "value": "medium", "chroma": "muted", "hex": "#C5A880"},
    "coral": {"family": "warm_earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#E06D53"},
    "burnt coral": {"family": "warm_earth", "temp": "warm", "value": "medium", "chroma": "balanced", "hex": "#E06D53"},
    "marigold": {"family": "yellow", "temp": "warm", "value": "medium", "chroma": "vivid", "hex": "#E5A010"},
    "tangerine": {"family": "orange", "temp": "warm", "value": "medium", "chroma": "vivid", "hex": "#E65C00"},

    # Reds, Burgundy, Pinks & Purples
    "burgundy": {"family": "red", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#6A1A24"},
    "burgundy wine": {"family": "red", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#6A1A24"},
    "wine": {"family": "red", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#581825"},
    "crimson": {"family": "red", "temp": "cool", "value": "deep", "chroma": "vivid", "hex": "#9B111E"},
    "crimson ruby": {"family": "red", "temp": "cool", "value": "deep", "chroma": "vivid", "hex": "#9B111E"},
    "ruby": {"family": "red", "temp": "cool", "value": "deep", "chroma": "vivid", "hex": "#9B111E"},
    "blush": {"family": "pink", "temp": "cool", "value": "light", "chroma": "muted", "hex": "#DDA7A5"},
    "blush rose": {"family": "pink", "temp": "cool", "value": "light", "chroma": "muted", "hex": "#DDA7A5"},
    "dusty rose": {"family": "pink", "temp": "neutral", "value": "medium", "chroma": "muted", "hex": "#C98E8D"},
    "plum": {"family": "purple", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#5E2A40"},
    "rich plum": {"family": "purple", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#5E2A40"},
    "berry plum": {"family": "purple", "temp": "cool", "value": "deep", "chroma": "balanced", "hex": "#842A4F"},
    "lavender": {"family": "purple", "temp": "cool", "value": "light", "chroma": "muted", "hex": "#BDB2CF"},
    "fuchsia": {"family": "pink", "temp": "cool", "value": "medium", "chroma": "vivid", "hex": "#C2185B"},

    # Potential Clash / Experimental Shades
    "neon lime": {"family": "clash", "temp": "warm", "value": "light", "chroma": "neon", "hex": "#9CCC65"},
    "hot pink": {"family": "clash", "temp": "cool", "value": "medium", "chroma": "neon", "hex": "#FF1493"},
}

HARMONY_PAIRS: Dict[Tuple[str, str], float] = {
    # Navy + Earth / Neutrals
    ("blue", "earth"): 0.95,
    ("blue", "neutral"): 0.95,
    ("blue", "yellow"): 0.90,     # Navy + Mustard/Ochre/Camel
    ("blue", "warm_earth"): 0.88, # Navy + Terracotta/Rust
    ("blue", "pink"): 0.85,       # Navy + Blush Rose
    
    # Greens + Earth / Warm tones
    ("green", "earth"): 0.92,
    ("green", "warm_earth"): 0.94, # Olive + Terracotta
    ("green", "neutral"): 0.92,
    ("green", "yellow"): 0.88,
    ("green", "red"): 0.86,        # Sage/Forest + Burgundy/Wine

    # Earth / Neutrals
    ("earth", "neutral"): 0.94,
    ("earth", "earth"): 0.90,
    ("earth", "warm_earth"): 0.90,
    ("neutral", "neutral"): 0.92,
    ("neutral", "red"): 0.92,
    ("neutral", "warm_earth"): 0.92,
    ("neutral", "pink"): 0.90,
    ("neutral", "purple"): 0.88,

    # Red / Wine / Burgundy
    ("red", "neutral"): 0.94,
    ("red", "earth"): 0.85,
    ("red", "pink"): 0.88,        # Tonal Burgundy + Blush
    ("red", "blue"): 0.88,        # Burgundy + Deep Navy

    # Purples / Plums
    ("purple", "neutral"): 0.90,
    ("purple", "earth"): 0.84,
    ("purple", "yellow"): 0.86,   # Plum + Mustard Ochre
    ("purple", "pink"): 0.88,
}

CLASH_COMBINATIONS = [
    ("clash", "any"),
    ("neon lime", "burgundy"),
    ("neon lime", "wine"),
    ("neon lime", "plum"),
    ("hot fuchsia", "mustard"),
    ("tangerine", "fuchsia"),
    ("muddy brown", "cyan"),
]

def resolve_color_profile(color_name: str) -> Dict[str, any]:
    """Finds the closest canonical color profile for a descriptive color string."""
    c_clean = (color_name or "").lower().strip()
    
    # Exact match
    if c_clean in COLOR_PROFILES:
        return COLOR_PROFILES[c_clean]
    
    # Substring match
    for key, prof in COLOR_PROFILES.items():
        if key in c_clean or c_clean in key:
            return prof
            
    # Family heuristic
    if "blue" in c_clean or "navy" in c_clean or "denim" in c_clean or "indigo" in c_clean:
        return COLOR_PROFILES["blue"]
    elif "green" in c_clean or "olive" in c_clean or "sage" in c_clean or "mint" in c_clean:
        return COLOR_PROFILES["olive"]
    elif "black" in c_clean or "charcoal" in c_clean:
        return COLOR_PROFILES["charcoal"]
    elif "white" in c_clean or "cream" in c_clean or "ivory" in c_clean:
        return COLOR_PROFILES["white"]
    elif "beige" in c_clean or "tan" in c_clean or "camel" in c_clean or "khaki" in c_clean or "sand" in c_clean:
        return COLOR_PROFILES["beige"]
    elif "brown" in c_clean or "mocha" in c_clean or "chocolate" in c_clean or "walnut" in c_clean:
        return COLOR_PROFILES["brown"]
    elif "red" in c_clean or "maroon" in c_clean or "wine" in c_clean or "burgundy" in c_clean:
        return COLOR_PROFILES["burgundy"]
    elif "pink" in c_clean or "rose" in c_clean or "blush" in c_clean:
        return COLOR_PROFILES["blush"]
    elif "yellow" in c_clean or "mustard" in c_clean or "gold" in c_clean or "ochre" in c_clean:
        return COLOR_PROFILES["mustard"]
    elif "rust" in c_clean or "terracotta" in c_clean or "orange" in c_clean or "coral" in c_clean:
        return COLOR_PROFILES["terracotta"]
    elif "purple" in c_clean or "plum" in c_clean or "lavender" in c_clean or "violet" in c_clean:
        return COLOR_PROFILES["plum"]
    
    # Default neutral
    return COLOR_PROFILES["charcoal"]

def is_clashing_pair(color_a: str, color_b: str) -> bool:
    """Checks whether two colors create visually discordant, clashing combinations."""
    if not color_a or not color_b:
        return False
    ca = color_a.lower()
    cb = color_b.lower()
    
    # Check explicitly defined clashes
    for clash_a, clash_b in CLASH_COMBINATIONS:
        if clash_b == "any" and (clash_a in ca or clash_a in cb):
            return True
        if (clash_a in ca and clash_b in cb) or (clash_b in ca and clash_a in cb):
            return True
            
    # Check neon against dark muted warm tones
    prof_a = resolve_color_profile(ca)
    prof_b = resolve_color_profile(cb)
    if prof_a.get("chroma") == "neon" and prof_b.get("chroma") in ["muted", "balanced"]:
        if prof_a["family"] != prof_b["family"]:
            return True
    if prof_b.get("chroma") == "neon" and prof_a.get("chroma") in ["muted", "balanced"]:
        if prof_a["family"] != prof_b["family"]:
            return True
            
    return False

def calculate_color_harmony(color_a: str, color_b: str) -> float:
    """
    Computes pairwise color harmony score from 0.0 to 1.0 based on:
    - Neutral grounding (high baseline compatibility)
    - Complementary pairing (navy + tan, olive + rust, etc.)
    - Monochromatic tonal layering (same family, varying value/depth)
    - Temperature alignment (warm + warm, cool + cool)
    - Clash penalties (-0.4 deduction)
    """
    if not color_a or not color_b:
        return 0.80

    if is_clashing_pair(color_a, color_b):
        return 0.35

    prof_a = resolve_color_profile(color_a)
    prof_b = resolve_color_profile(color_b)
    fam_a, fam_b = prof_a.get("family"), prof_b.get("family")

    # 1. Monochromatic Tonal Check
    if fam_a == fam_b:
        # Saturated non-neutral monochrome (e.g. Burgundy+Burgundy, Mustard+Mustard, Olive+Olive) is a fashion faux pas
        if fam_a not in ["neutral", "earth", "blue"]:
            return 0.40  # Heavy penalty against jarring saturated monochrome
        if fam_a == "blue" and prof_a["value"] == prof_b["value"] and prof_a.get("chroma") == "vivid":
            return 0.50  # Prevent head-to-toe electric cobalt
        if prof_a["value"] != prof_b["value"]:
            return 0.96  # Tonal layering e.g. Navy + Light Blue or Beige + Chocolate
        return 0.88  # Safe neutral monochrome e.g. all-black or grey-on-grey

    # 2. Universal Neutral Grounding
    if fam_a in ["neutral", "earth"] or fam_b in ["neutral", "earth"]:
        pair_key = (fam_a, fam_b)
        reverse_key = (fam_b, fam_a)
        if pair_key in HARMONY_PAIRS:
            return HARMONY_PAIRS[pair_key]
        if reverse_key in HARMONY_PAIRS:
            return HARMONY_PAIRS[reverse_key]
        return 0.90

    # 3. Known Color Harmony Matrix
    pair_key = (fam_a, fam_b)
    reverse_key = (fam_b, fam_a)
    if pair_key in HARMONY_PAIRS:
        return HARMONY_PAIRS[pair_key]
    if reverse_key in HARMONY_PAIRS:
        return HARMONY_PAIRS[reverse_key]

    # 4. Temperature Synergy (Warm with Warm, Cool with Cool)
    temp_a, temp_b = prof_a["temp"], prof_b["temp"]
    if temp_a == temp_b or temp_a == "neutral" or temp_b == "neutral":
        return 0.84

    # Different families, opposite temperatures without neutral anchor
    return 0.70

def get_undertone_affinity(color_name: str, undertone_key: str) -> float:
    """
    Evaluates how naturally a garment color harmonizes with a visual complexion undertone.
    Scale: 0.0 to 1.0.
    """
    c_clean = (color_name or "").lower().strip()
    u_clean = (undertone_key or "").lower().strip()
    prof = resolve_color_profile(c_clean)

    # Universal neutrals look flattering across all skin tones
    if c_clean in ["crisp white", "white", "black", "charcoal", "navy", "deep navy", "cream"]:
        return 0.94

    if "warm" in u_clean or "golden" in u_clean or "spring" in u_clean or "autumn" in u_clean:
        if prof["temp"] == "warm" or prof["family"] in ["earth", "warm_earth", "yellow"]:
            return 0.98
        elif prof["family"] == "green" and "olive" in c_clean:
            return 0.98
        elif prof["temp"] == "cool" and prof["value"] == "light":
            return 0.65
        return 0.80

    elif "cool" in u_clean or "rosy" in u_clean or "summer" in u_clean or "winter" in u_clean:
        if prof["temp"] == "cool" or prof["family"] in ["blue", "purple", "pink"]:
            return 0.98
        elif "burgundy" in c_clean or "wine" in c_clean or "emerald" in c_clean:
            return 0.98
        elif prof["temp"] == "warm" and prof["family"] in ["yellow", "warm_earth"]:
            return 0.68
        return 0.80

    elif "olive" in u_clean or "neutral" in u_clean:
        if prof["chroma"] == "muted" or prof["family"] in ["earth", "green"]:
            return 0.96
        elif "sage" in c_clean or "plum" in c_clean or "teal" in c_clean or "terracotta" in c_clean:
            return 0.98
        elif prof.get("chroma") == "neon":
            return 0.55
        return 0.85

    elif "deep" in u_clean or "rich" in u_clean:
        if prof["value"] == "deep" or prof.get("chroma") == "vivid":
            return 0.98
        elif "cobalt" in c_clean or "emerald" in c_clean or "gold" in c_clean or "ruby" in c_clean:
            return 0.98
        elif prof["value"] == "light" and prof["chroma"] == "muted":
            return 0.70
        return 0.85

    return 0.82

def is_saturated_monochrome_clash(color_a: str, color_b: str) -> bool:
    """Returns True if two non-neutral colors create an ungrounded, jarring saturated monochrome outfit."""
    if not color_a or not color_b:
        return False
    prof_a = resolve_color_profile(color_a)
    prof_b = resolve_color_profile(color_b)
    fam_a, fam_b = prof_a.get("family"), prof_b.get("family")
    if fam_a in ["neutral", "earth"] or fam_b in ["neutral", "earth"]:
        return False
    if fam_a == fam_b:
        return True
    return False
