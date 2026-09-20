import re
import os
from fastapi import APIRouter
from backend.schemas.chat import ChatRequestSchema
from backend.services.fashion_service import fashion_service

router = APIRouter(prefix="/api", tags=["Chat"])

def generate_heuristic_chat_reply(message: str, outfit: dict) -> dict:
    msg = message.lower()
    updated_outfit = None
    suggested_chips = [
        "💰 Budget dupe under ₹2,000",
        "✨ Upgrade to Luxe Edition",
        "👟 Swap for stylish sneakers",
        "🖤 Shift to all-black monochrome",
        "🌧️ Weather & rain friendly tweak"
    ]
    
    if "dupe" in msg or "save" in msg or "cheaper alternative" in msg:
        if outfit:
            dupe_res = fashion_service.save_vs_splurge(outfit)
            updated_outfit = dupe_res.get("save_dupe")
            savings = dupe_res.get("savings_amount", 0)
            pct = dupe_res.get("savings_percent", 0)
            reply = f"I've configured the ultimate budget dupe! You keep the exact same aesthetic presence while saving ₹{savings:,} ({pct}% less) by prioritizing high-value cotton textiles and smart retailer offers."
        else:
            reply = "I can find you high-value dupes for any look! Select or inspect an outfit first and I'll generate the budget version with live savings."
    elif "luxe" in msg or "splurge" in msg or "luxury" in msg or "upgrade" in msg or "premium" in msg:
        if outfit:
            luxe_res = fashion_service.save_vs_splurge(outfit)
            updated_outfit = luxe_res.get("splurge")
            reply = "Elevated to the Luxe Edition! We introduced artisanal weaves, structured tailoring, and rich textures for a commanding high-fashion statement."
        else:
            reply = "Ready for the runway! Pick any outfit and I'll upgrade its garments to handcrafted fabrics and premium designer cuts."
    elif "under" in msg or "budget" in msg or "cheap" in msg or "price" in msg:
        # Extract number if present
        nums = re.findall(r'\d+', msg)
        budget_target = int(nums[0]) if nums else 2500
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "budget_under", {"max_budget": budget_target})
            reply = f"Re-calibrated this look for your target budget (under ₹{budget_target:,})! Maintained core color harmony while swapping in top-rated affordable wardrobe staples."
        else:
            reply = f"I'll keep your styling strictly under ₹{budget_target:,} across all 3 to 4 ensemble items without losing stylistic flair."
    elif "black" in msg or "monochrome" in msg or "dark" in msg:
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "monochrome_black")
            reply = "Stealth monochrome locked in. Deep onyx layers create a timeless, elongating visual line that commands subtle authority."
        else:
            reply = "Monochrome black is timeless. I suggest a matte charcoal or jet black upper paired with clean dark footwear."
    elif "rain" in msg or "monsoon" in msg or "weather" in msg or "humid" in msg or "summer" in msg:
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "rain_friendly")
            reply = "Optimized for weather and movement! Swapped to quick-dry breathable cotton and supportive court footwear that withstand damp pavements."
        else:
            reply = "For inclement weather or humidity, breathable washed linen and moisture-wicking cotton blends prevent clinging while maintaining crisp structure."
    elif "casual" in msg or "relaxed" in msg:
        reply = "I've relaxed this ensemble! We swapped into a comfortable drop-shoulder layer and clean sneakers for an effortless casual silhouette."
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "make_more_casual")
    elif "formal" in msg or "office" in msg or "interview" in msg:
        reply = "Elevated to sharp formal flair! I've introduced a structured tailoring piece with polished dress footwear to command respect in any professional setting."
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "make_more_formal")
    elif "shoes" in msg or "footwear" in msg or "sneaker" in msg or "loafer" in msg:
        reply = "Refreshed the footwear foundation! Swapping the shoe silhouette instantly re-anchors the ensemble's posture."
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "change_shoes")
    elif "top" in msg or "shirt" in msg or "jacket" in msg or "kurti" in msg:
        reply = "Selected an alternate top piece that preserves harmonic undertones while introducing a fresh collar line."
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "change_top")
    elif "bottom" in msg or "pants" in msg or "trousers" in msg or "jeans" in msg:
        reply = "Swapped the bottom garment to reshape the vertical drape and enhance ease of movement."
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "change_bottom")
    elif any(color in msg for color in ["blue", "navy", "white", "beige", "olive", "green", "burgundy", "brown"]):
        matched_color = next((c for c in ["blue", "navy", "white", "beige", "olive", "green", "burgundy", "brown"] if c in msg), "navy")
        if outfit:
            updated_outfit = fashion_service.customize(outfit, "apply_color", {"color_name": matched_color})
            reply = f"Harmonized the look with rich {matched_color.title()} accents to ground the overall aesthetic."
        else:
            reply = f"{matched_color.title()} is a deeply versatile anchor tone that pairs effortlessly with warm neutrals."
    else:
        reply = (
            "Great styling query! For this look, keep your base layers balanced and let one statement piece carry the focus. "
            "You can ask me to find a budget dupe, upgrade to luxury, make it casual, or shift the color palette!"
        )

    return {
        "reply": reply,
        "updated_outfit": updated_outfit,
        "suggested_chips": suggested_chips
    }

@router.post("/chat")
async def chat_with_stylist(payload: ChatRequestSchema):
    api_key = os.getenv("GEMINI_API_KEY")
    heuristic = generate_heuristic_chat_reply(payload.message, payload.outfit or {})
    
    if api_key:
        try:
            from google import genai
            client = genai.Client(api_key=api_key)
            system_prompt = (
                "You are StyleSense AI, an elite, warm, and sophisticated personal fashion stylist. "
                "Give concise, constructive, empowering fashion advice (max 2-3 sentences). "
                "Never make deterministic claims about skin tone or race. Present palettes as flattering style suggestions. "
                "If the user asks for changes, acknowledge the adjustments stylishly."
            )
            outfit_context = f"Current outfit: {payload.outfit.get('name')}, Top: {payload.outfit.get('top', {}).get('name')}, Bottom: {payload.outfit.get('bottom', {}).get('name')}" if payload.outfit else ""
            
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=f"{system_prompt}\n{outfit_context}\nUser: {payload.message}"
            )
            
            return {
                "status": "success",
                "data": {
                    "reply": response.text.strip(),
                    "updated_outfit": heuristic.get("updated_outfit"),
                    "suggested_chips": heuristic.get("suggested_chips")
                }
            }
        except Exception:
            pass

    return {
        "status": "success",
        "data": heuristic
    }

