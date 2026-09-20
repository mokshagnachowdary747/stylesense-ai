"""
Image analysis module for StyleSense AI.
Supports dual-engine: Gemini Multimodal Vision + PIL Computer Vision fallback.
Detects:
- Visual presentation style (Men's / Women's / Unisex styling)
- Complexion undertone & seasonal color harmony palette
- Visible clothing colors and garment details
- Versatile fabric & styling strategies
"""

import os
import io
import json
from typing import Dict, Any, Optional
from PIL import Image
import numpy as np
from ai.color_analysis.palette import get_palette_for_undertone

def analyze_photo_with_pil(image_bytes: bytes) -> Dict[str, Any]:
    """Native Python computer vision fallback using PIL."""
    try:
        raw_img = Image.open(io.BytesIO(image_bytes))
        # Safely convert any format (RGBA, P, L, CMYK) to RGB
        if raw_img.mode in ("RGBA", "LA") or (raw_img.mode == "P" and "transparency" in raw_img.info):
            img = Image.new("RGB", raw_img.size, (250, 248, 245))
            rgba = raw_img.convert("RGBA")
            img.paste(rgba, mask=rgba.split()[3])
        else:
            img = raw_img.convert("RGB")

        img_small = img.resize((150, 150))
        img_arr = np.array(img_small, dtype=np.float32)
        
        h, w, _ = img_arr.shape
        upper_center = img_arr[int(h * 0.15):int(h * 0.45), int(w * 0.25):int(w * 0.75)]
        torso_area = img_arr[int(h * 0.45):int(h * 0.85), int(w * 0.2):int(w * 0.8)]
        
        avg_r = float(np.mean(upper_center[:, :, 0]))
        avg_g = float(np.mean(upper_center[:, :, 1]))
        avg_b = float(np.mean(upper_center[:, :, 2]))
        
        brightness = (avg_r * 0.299 + avg_g * 0.587 + avg_b * 0.114)
        
        if brightness < 90:
            undertone_key = "deep_warm_rich"
            complexion_desc = "Deep Rich Warm Undertone"
        elif avg_b > (avg_g * 0.92) and avg_r < 180:
            undertone_key = "cool_rosy"
            complexion_desc = "Cool Rosy Undertone"
        elif abs(avg_r - avg_g) < 25 and avg_g > avg_b * 1.15:
            undertone_key = "neutral_olive"
            complexion_desc = "Neutral Olive Undertone"
        else:
            undertone_key = "warm_golden"
            complexion_desc = "Warm Golden / Honey Undertone"
            
        palette = get_palette_for_undertone(undertone_key)
        
        torso_r = int(np.mean(torso_area[:, :, 0]))
        torso_g = int(np.mean(torso_area[:, :, 1]))
        torso_b = int(np.mean(torso_area[:, :, 2]))
        
        garment_hex = f"#{torso_r:02x}{torso_g:02x}{torso_b:02x}".upper()
        
        if torso_r > 180 and torso_g > 180 and torso_b > 180:
            dom_color = "Crisp White / Light Neutral"
        elif torso_r < 60 and torso_g < 60 and torso_b < 60:
            dom_color = "Charcoal Black / Deep Dark"
        elif torso_b > torso_r and torso_b > torso_g:
            dom_color = "Navy / Indigo Blue"
        elif torso_g > torso_r and torso_g > torso_b:
            dom_color = "Earthy Olive / Green"
        elif torso_r > torso_g and torso_r > torso_b:
            dom_color = "Warm Earth / Terracotta"
        else:
            dom_color = "Neutral Beige / Grey"

        gender_presentation = "men"
        gender_label = "Men's Styling Focus"
        top_cuts = "Mandarin collar, open Cuban collar, and tailored button-downs balance your shoulder width."
        bottom_cuts = "Straight-fit trousers and mid-rise tapered chinos create an elongated vertical line."
        footwear_cuts = "Clean minimalist court trainers for casual looks; burnished penny loafers or Chelsea boots for elevated dress."

        return {
            "source": "local_vision_engine",
            "gender_presentation": gender_presentation,
            "gender_label": gender_label,
            "gender_confidence": "Default baseline styling focus (Tap to switch to Women's or Unisex anytime)",
            "complexion_undertone": complexion_desc,
            "undertone_key": undertone_key,
            "undertone_description": palette["description"],
            "visible_clothing": {
                "detected_items": ["Upper garment / Top", "Collar / Neckline"],
                "dominant_color": dom_color,
                "approximate_hex": garment_hex,
                "current_vibe": "Everyday Contemporary"
            },
            "styling_recommendations": {
                "flattering_silhouettes": [
                    "Structured shoulders with clean vertical drape",
                    "Straight-cut trousers that anchor the posture",
                    "Tonal monochrome combinations that elongate the frame",
                    "Breathable natural textures for everyday comfort"
                ],
                "silhouette_strategies": [
                    {
                        "title": "Strategy A: Tailored Smart Precision",
                        "summary": "Crisp collar structure, tailored trousers, and burnished leather footwear.",
                        "best_for": "Office, Interviews, Dates"
                    },
                    {
                        "title": "Strategy B: Relaxed Minimalist",
                        "summary": "Fluid cuts paired with clean tapered bottoms for effortless day poise.",
                        "best_for": "Daily Wear, College, Travel"
                    },
                    {
                        "title": "Strategy C: Contemporary Streetwear",
                        "summary": "Comfortable layer silhouettes with utility pocketing and clean court sneakers.",
                        "best_for": "Weekend Outings, Creative Events"
                    },
                    {
                        "title": "Strategy D: Artisanal Heritage Fusion",
                        "summary": "Natural silk/cotton kurtas or kurtis with tailored ethnic bottoms and juttis.",
                        "best_for": "Festivals, Celebrations, Weddings"
                    }
                ],
                "top_cuts_guidance": top_cuts,
                "bottom_cuts_guidance": bottom_cuts,
                "footwear_guidance": footwear_cuts,
                "recommended_fabrics": ["Breathable Washed Linen", "Structured Cotton Twill", "Fine Merino Knit", "Chanderi / Tussar Silk Blend"]
            },
            "color_palette": palette,
            "alternative_palettes": [
                {
                    "name": "High-Contrast Evening Palette",
                    "tones": [
                        {"name": "Deep Onyx", "hex": "#121212"},
                        {"name": "Crimson Ruby", "hex": "#9B111E"},
                        {"name": "Brilliant White", "hex": "#FFFFFF"},
                        {"name": "Burnished Brass", "hex": "#B58A38"}
                    ]
                },
                {
                    "name": "Earthy Mineral Neutral Palette",
                    "tones": [
                        {"name": "Warm Sand", "hex": "#D4C5B9"},
                        {"name": "Olive Sage", "hex": "#6C7A58"},
                        {"name": "Espresso Walnut", "hex": "#3D2E24"},
                        {"name": "Oatmeal Cream", "hex": "#EDE8DC"}
                    ]
                }
            ],
            "disclaimer": "These are style suggestions, not rules. Wear whatever makes you feel confident."
        }
    except Exception:
        palette = get_palette_for_undertone("warm_golden")
        gender_presentation = "men"
        return {
            "source": "fallback_defaults",
            "gender_presentation": gender_presentation,
            "gender_label": "Men's Styling Focus",
            "gender_confidence": "Default styling mode (Tap to toggle)",
            "complexion_undertone": "Warm Golden / Honey Undertone",
            "undertone_key": "warm_golden",
            "undertone_description": palette["description"],
            "visible_clothing": {
                "detected_items": ["Casual Top"],
                "dominant_color": "Neutral Tone",
                "approximate_hex": "#8A9A86",
                "current_vibe": "Everyday Contemporary"
            },
            "styling_recommendations": {
                "flattering_silhouettes": ["Clean vertical drape", "Straight-cut trousers"],
                "recommended_fabrics": ["Cotton", "Linen"],
                "neckline_guidance": "Crew neck or open Cuban collar."
            },
            "color_palette": palette,
            "disclaimer": "These are style suggestions, not rules. Wear whatever makes you feel confident."
        }

def analyze_photo_with_gemini(image_bytes: bytes, mime_type: str = "image/jpeg") -> Optional[Dict[str, Any]]:
    """Calls Gemini Multimodal API if GEMINI_API_KEY is provided."""
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return None

    try:
        from google import genai
        from google.genai import types

        client = genai.Client(api_key=api_key)

        prompt = """
You are StyleSense AI, an expert high-fashion editorial stylist.
Analyze this photo strictly for fashion, styling, color coordination, visible clothing, and complexion harmony.

DO NOT identify the person by name or identity.
DO NOT infer race, religion, ethnicity, health/medical status, or political affiliation.
DO NOT guess or assume clothing sizes (no S/M/L/XL or waist/chest numeric sizing).
DO NOT guess, infer, or output age or age brackets. Fashion styling is ageless.
DO NOT guess body type or fit categories.

Return a valid JSON object ONLY with the following exact structure:
{
  "gender_presentation": "men" | "women" | "unisex",
  "gender_label": "Men's Styling Focus" | "Women's Styling Focus" | "Unisex Styling Focus",
  "gender_confidence": "Short explanation of visual styling cues detected",
  "complexion_undertone": "Warm Golden / Honey Undertone" | "Cool Rosy Undertone" | "Neutral Olive Undertone" | "Deep Warm Rich",
  "undertone_key": "warm_golden" | "cool_rosy" | "neutral_olive" | "deep_warm_rich",
  "undertone_description": "2 sentence explanation of why this undertone coordinates well with certain colors",
  "visible_clothing": {
    "detected_items": ["item1", "item2"],
    "dominant_color": "color name",
    "approximate_hex": "#HEX",
    "current_vibe": "e.g. Minimalist Casual, Formal Workwear"
  },
  "styling_recommendations": {
    "flattering_silhouettes": ["suggestion 1", "suggestion 2", "suggestion 3"],
    "recommended_fabrics": ["Linen", "Crisp Cotton", "Silk blend"],
    "neckline_guidance": "Advice on necklines/collars that suit this styling focus"
  }
}
Notice: Do not make deterministic claims. Always focus constructively on fashion styling and color harmony. Output pure JSON only.
"""
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                prompt
            ],
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )

        data = json.loads(response.text.strip())
        undertone_key = data.get("undertone_key", "warm_golden")
        palette = get_palette_for_undertone(undertone_key)
        data["color_palette"] = palette
        data["source"] = "gemini_multimodal_vision"
        data["disclaimer"] = "These are style suggestions, not rules. Wear whatever makes you feel confident."
        return data
    except Exception:
        return None

def analyze_photo(image_bytes: bytes, mime_type: str = "image/jpeg") -> Dict[str, Any]:
    gemini_result = analyze_photo_with_gemini(image_bytes, mime_type)
    if gemini_result:
        return gemini_result
    return analyze_photo_with_pil(image_bytes)
