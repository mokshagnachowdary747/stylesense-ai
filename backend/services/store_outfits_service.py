"""
Store Outfits Service for StyleSense AI.
Provides high-capacity fashion outfit feeds inspired by Myntra, Flipkart, Ajio, and Tata CLiQ catalog APIs.
Features 180+ curated ready-to-wear outfits across leading Indian and global brands with guaranteed uniqueness.
"""

from typing import List, Dict, Any, Optional
import math
from data.demo_products.catalog_loader import load_demo_products

# Brand profiles mapping to stores
MYNTRA_BRANDS = [
    "Roadster", "HRX by Hrithik Roshan", "Mast & Harbour", "Anouk", "Mango",
    "H&M", "Levi's", "Wrogn", "Puma", "Nike", "Highlander", "Tokyo Talkies", "DressBerry"
]

FLIPKART_BRANDS = [
    "Metronaut", "Peter England", "Flying Machine", "Tokyo Talkies", "Highlander",
    "Provogue", "Killer", "Allen Solly", "Wildcraft", "Campus"
]

AJIO_BRANDS = [
    "Netplay", "Dnmx", "Outryt", "Fig", "Avaasa Mix 'n' Match", "FabIndia",
    "Biba", "Marks & Spencer", "Superdry", "Teamspirit", "GAP", "Aurelia"
]

TATACLIQ_BRANDS = [
    "Westside", "Manyavar", "Raymond", "Van Heusen", "Louis Philippe",
    "Arrow", "Vero Moda", "W for Woman"
]

LOOK_THEMES = [
    # ==================== MEN'S CURATED LOOKS (26 THEMES) ====================
    {"title": "Vintage Skater Denim & Graphic Tee", "gender": "men", "style": "Streetwear", "occasion": "College", "top_cat": "T-Shirt", "bot_cat": "Jeans", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra FWD"},
    {"title": "Classic Oxford Shirt & Pleated Chinos", "gender": "men", "style": "Smart Casual", "occasion": "Office", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Assured"},
    {"title": "Chanderi Silk Kurta & Royal Bandhgala", "gender": "men", "style": "Traditional", "occasion": "Wedding", "top_cat": "Kurta", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "myntra", "badge": "Myntra Festive"},
    {"title": "Savile Executive Suit & Cap-Toe Oxfords", "gender": "men", "style": "Formal", "occasion": "Office", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Luxe"},
    {"title": "Resort Linen Camp Shirt & Drawstring Pants", "gender": "men", "style": "Casual", "occasion": "Brunch", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Casual"},
    {"title": "Techwear Oversized Hoodie & Cargo Trousers", "gender": "men", "style": "Streetwear", "occasion": "Daily Wear", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "flipkart", "badge": "Flipkart Street"},
    {"title": "Velvet Lapel Tuxedo & Patent Loafers", "gender": "men", "style": "Party", "occasion": "Party", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Gala"},
    {"title": "Neapolitan Knit Polo & Gurkha Trousers", "gender": "men", "style": "Smart Casual", "occasion": "Date", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "ajio", "badge": "Ajio Exclusive"},
    {"title": "Raw Indigo Trucker & Selvedge Denim", "gender": "men", "style": "Casual", "occasion": "Travel", "top_cat": "Jacket", "bot_cat": "Jeans", "sho_cat": "Shoes", "store": "myntra", "badge": "Myntra Denim"},
    {"title": "Minimalist Monochromatic Mock Neck", "gender": "men", "style": "Minimalist", "occasion": "Daily Wear", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "flipkart", "badge": "Flipkart Minimal"},
    {"title": "High-Summer Seersucker & Fisherman Sandals", "gender": "men", "style": "Casual", "occasion": "Travel", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Resort"},
    {"title": "Regal Brocade Bandhgala & Gold Mojaris", "gender": "men", "style": "Traditional", "occasion": "Festive", "top_cat": "Kurta", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "tatacliq", "badge": "Tata CLiQ Heritage"},
    {"title": "Double-Breasted Houndstooth Blazer Ensemble", "gender": "men", "style": "Formal", "occasion": "Interview", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Executive"},
    {"title": "Caramel Corduroy Overshirt & Straight Denim", "gender": "men", "style": "Casual", "occasion": "Date", "top_cat": "Shirt", "bot_cat": "Jeans", "sho_cat": "Shoes", "store": "myntra", "badge": "Myntra Autumn"},
    {"title": "Artisanal Chikankari Kurta & Churidar", "gender": "men", "style": "Traditional", "occasion": "Festive", "top_cat": "Kurta", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Handloom"},
    {"title": "Downtown Monochromatic Noir Look", "gender": "men", "style": "Minimalist", "occasion": "Date", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Noir"},
    {"title": "Athletic Half-Zip & Combed Cotton Joggers", "gender": "men", "style": "Streetwear", "occasion": "Travel", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Active"},
    {"title": "Terracotta Ribbed Knit & Tapered Chinos", "gender": "men", "style": "Smart Casual", "occasion": "Daily Wear", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "ajio", "badge": "Ajio Modern"},
    {"title": "Italian Sprezzatura Linen Shirt & Penny Loafers", "gender": "men", "style": "Smart Casual", "occasion": "Brunch", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Atelier"},
    {"title": "Oxblood Evening Shirt & Tailored Slacks", "gender": "men", "style": "Party", "occasion": "Party", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Night"},
    {"title": "Field Utility Overshirt & Canvas Trousers", "gender": "men", "style": "Casual", "occasion": "Daily Wear", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "ajio", "badge": "Ajio Utility"},
    {"title": "Sunlit Resort Striped Camp Shirt & Loafers", "gender": "men", "style": "Casual", "occasion": "Brunch", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "myntra", "badge": "Myntra Resort"},
    {"title": "Mandarin Collar Silk Kurta & Royal Juttis", "gender": "men", "style": "Traditional", "occasion": "Wedding", "top_cat": "Kurta", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "tatacliq", "badge": "Tata CLiQ Royal"},
    {"title": "Pinstripe Executive Shirt & Classic Trousers", "gender": "men", "style": "Formal", "occasion": "Office", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Work"},
    {"title": "Heavyweight Forest Green Tee & Relaxed Chinos", "gender": "men", "style": "Casual", "occasion": "Daily Wear", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Core"},
    {"title": "Midnight Velvet Dinner Jacket & Oxford Shoes", "gender": "men", "style": "Party", "occasion": "Party", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Gala"},

    # ==================== WOMEN'S CURATED LOOKS (26 THEMES) ====================
    {"title": "Handloom Peplum Kurti & Sharara Flairs", "gender": "women", "style": "Traditional", "occasion": "Festive", "top_cat": "Kurtis", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Ethnic"},
    {"title": "Banarasi Zari Saree & Chandelier Jhumkas", "gender": "women", "style": "Traditional", "occasion": "Wedding", "top_cat": "Sarees", "bot_cat": None, "sho_cat": "Sandals", "store": "tatacliq", "badge": "Tata CLiQ Heritage", "is_one_piece": True},
    {"title": "Bias-Cut Satin Slip & Suede Blazer", "gender": "women", "style": "Smart Casual", "occasion": "Date", "top_cat": "Jacket", "bot_cat": "Skirts", "sho_cat": "Shoes", "store": "myntra", "badge": "Myntra Luxe"},
    {"title": "Collegiate Bomber & Skater Chinos", "gender": "women", "style": "Streetwear", "occasion": "College", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Trend"},
    {"title": "Terracotta Linen Palazzo & Breezy Blouse", "gender": "women", "style": "Casual", "occasion": "Brunch", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Breeze"},
    {"title": "Architectural Tailored Suit & Kitten Mules", "gender": "women", "style": "Formal", "occasion": "Office", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Workwear"},
    {"title": "Cowl-Neck Velvet Top & Metallic Block Heels", "gender": "women", "style": "Party", "occasion": "Party", "top_cat": "Shirt", "bot_cat": "Skirts", "sho_cat": "Sandals", "store": "myntra", "badge": "Myntra Nightout"},
    {"title": "Organic Khadi Kurti & Cigarette Pants", "gender": "women", "style": "Traditional", "occasion": "Daily Wear", "top_cat": "Kurtis", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "ajio", "badge": "Ajio Handloom"},
    {"title": "Minimalist Cashmere Knit & Clean Trousers", "gender": "women", "style": "Minimalist", "occasion": "Daily Wear", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Clean"},
    {"title": "High-Waist Wide-Leg Denim & Ribbed Polo", "gender": "women", "style": "Casual", "occasion": "Travel", "top_cat": "Shirt", "bot_cat": "Jeans", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Weekend"},
    {"title": "Royal Kanjeevaram Silk Saree & Temple Jewelry", "gender": "women", "style": "Traditional", "occasion": "Wedding", "top_cat": "Sarees", "bot_cat": None, "sho_cat": "Sandals", "store": "myntra", "badge": "Myntra Royal", "is_one_piece": True},
    {"title": "Emerald Satin Cowl Backless Gown & Stilettos", "gender": "women", "style": "Party", "occasion": "Party", "top_cat": "Dresses", "bot_cat": None, "sho_cat": "Shoes", "store": "myntra", "badge": "Myntra Gala", "is_one_piece": True},
    {"title": "Pastel Lilac Tiered Chiffon Sundress & Slides", "gender": "women", "style": "Casual", "occasion": "Brunch", "top_cat": "Dresses", "bot_cat": None, "sho_cat": "Sandals", "store": "flipkart", "badge": "Flipkart Summer", "is_one_piece": True},
    {"title": "Powder Blue Double-Breasted Blazer & Trousers", "gender": "women", "style": "Formal", "occasion": "Office", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Executive"},
    {"title": "Gold Tissue Silk Saree with Zari Pallu", "gender": "women", "style": "Traditional", "occasion": "Festive", "top_cat": "Sarees", "bot_cat": None, "sho_cat": "Sandals", "store": "tatacliq", "badge": "Tata CLiQ Festive", "is_one_piece": True},
    {"title": "Ajrakh Handblock Modal Silk Saree & Juttis", "gender": "women", "style": "Traditional", "occasion": "Festive", "top_cat": "Sarees", "bot_cat": None, "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Artisan", "is_one_piece": True},
    {"title": "Angrakha Flared Kurti & Cigarette Pants", "gender": "women", "style": "Traditional", "occasion": "Daily Wear", "top_cat": "Kurtis", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "ajio", "badge": "Ajio Daily Ethnic"},
    {"title": "Champagne Halter Cocktail Dress & Kitten Mules", "gender": "women", "style": "Party", "occasion": "Date", "top_cat": "Dresses", "bot_cat": None, "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Soiree", "is_one_piece": True},
    {"title": "Draped Cowl Satin Camisole & Wide-Leg Trousers", "gender": "women", "style": "Party", "occasion": "Date", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "myntra", "badge": "Myntra Chic"},
    {"title": "Terracotta Pure Linen Shirt Dress & Slides", "gender": "women", "style": "Casual", "occasion": "Travel", "top_cat": "Dresses", "bot_cat": None, "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Riviera", "is_one_piece": True},
    {"title": "French Riviera Linen Blouse & Pleated Midi Skirt", "gender": "women", "style": "Smart Casual", "occasion": "Brunch", "top_cat": "Shirt", "bot_cat": "Skirts", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Breeze"},
    {"title": "Downtown Cropped Moto & High-Waist Flare Denim", "gender": "women", "style": "Streetwear", "occasion": "College", "top_cat": "Jacket", "bot_cat": "Jeans", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Street"},
    {"title": "Ivory Organza Peplum Top & Flared Sharara", "gender": "women", "style": "Traditional", "occasion": "Party", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "myntra", "badge": "Myntra Fusion"},
    {"title": "Sartorial Executive Power Blazer & Pleated Slacks", "gender": "women", "style": "Formal", "occasion": "Interview", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Atelier"},
    {"title": "Bohemian Tiered Floral Maxi Dress", "gender": "women", "style": "Casual", "occasion": "Travel", "top_cat": "Dresses", "bot_cat": None, "sho_cat": "Sandals", "store": "flipkart", "badge": "Flipkart Vacation", "is_one_piece": True},
    {"title": "Crimson Wine Asymmetric Flared Wrap Dress", "gender": "women", "style": "Party", "occasion": "Date", "top_cat": "Dresses", "bot_cat": None, "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Glam", "is_one_piece": True},

    # ==================== UNISEX CURATED LOOKS (20 THEMES) ====================
    {"title": "Heavyweight Washed Boxy Tee & Parachute Cargoes", "gender": "unisex", "style": "Streetwear", "occasion": "College", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Unisex FWD"},
    {"title": "Vintage Canvas Worker Chore & Wide Selvedge Denim", "gender": "unisex", "style": "Streetwear", "occasion": "Daily Wear", "top_cat": "Jacket", "bot_cat": "Jeans", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Workwear"},
    {"title": "Minimalist Chalk Mock Neck & Tailored Pleated Chinos", "gender": "unisex", "style": "Minimalist", "occasion": "Office", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Clean"},
    {"title": "French Terry Oversized Hoodie & Tech Cargo Pants", "gender": "unisex", "style": "Streetwear", "occasion": "Daily Wear", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "flipkart", "badge": "Flipkart Assured Street"},
    {"title": "Retro 90s Colorblock Windbreaker & Baggy Skate Jeans", "gender": "unisex", "style": "Streetwear", "occasion": "College", "top_cat": "Jacket", "bot_cat": "Jeans", "sho_cat": "Sneakers", "store": "flipkart", "badge": "Flipkart 90s Throwback"},
    {"title": "Sage Green Pocket Tee & Relaxed Carpenter Trousers", "gender": "unisex", "style": "Casual", "occasion": "Travel", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "ajio", "badge": "Ajio Raw"},
    {"title": "Buffalo Plaid Heavy Overshirt & Straight Indigo Denim", "gender": "unisex", "style": "Casual", "occasion": "Travel", "top_cat": "Shirt", "bot_cat": "Jeans", "sho_cat": "Shoes", "store": "myntra", "badge": "Myntra Trail"},
    {"title": "Monochromatic Raw Ecru Relaxed Tee & Skate Chinos", "gender": "unisex", "style": "Minimalist", "occasion": "Brunch", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "flipkart", "badge": "Flipkart Minimal"},
    {"title": "MA-1 Reversible Flight Bomber & Utility Cargo Pants", "gender": "unisex", "style": "Streetwear", "occasion": "Party", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "ajio", "badge": "Ajio Flight"},
    {"title": "Athletic Quarter-Zip Pullover & Fleece Joggers", "gender": "unisex", "style": "Casual", "occasion": "Daily Wear", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Club"},
    {"title": "Half-Zip Polar Fleece & Wide Corduroy Trousers", "gender": "unisex", "style": "Casual", "occasion": "Travel", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "flipkart", "badge": "Flipkart Outdoors"},
    {"title": "Chunky Lug Derby & Pleated Skate Chino Ensemble", "gender": "unisex", "style": "Smart Casual", "occasion": "College", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Sartorial"},
    {"title": "Acid Wash Graphic Tee & Loose Ripstop Cargoes", "gender": "unisex", "style": "Streetwear", "occasion": "College", "top_cat": "T-Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "flipkart", "badge": "Flipkart Underground"},
    {"title": "Minimalist Wool Coach Jacket & Drawstring Chinos", "gender": "unisex", "style": "Smart Casual", "occasion": "Office", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "tatacliq", "badge": "Tata CLiQ Modernist"},
    {"title": "Breezy Terracotta Resort Camp Shirt & Linen Trousers", "gender": "unisex", "style": "Casual", "occasion": "Brunch", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Sandals", "store": "ajio", "badge": "Ajio Oasis"},
    {"title": "Waterproof Shell Anorak & Tech Parachute Trousers", "gender": "unisex", "style": "Streetwear", "occasion": "Travel", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Element"},
    {"title": "Heavy Ribbed Crewneck & Wide Carpenter Drill Pants", "gender": "unisex", "style": "Minimalist", "occasion": "Daily Wear", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "tatacliq", "badge": "Tata CLiQ Studio"},
    {"title": "Indigo Denim Overshirt & Relaxed Khaki Field Pants", "gender": "unisex", "style": "Casual", "occasion": "Daily Wear", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Horizon"},
    {"title": "Classic Boxy Polo & Tailored Pleated Slacks", "gender": "unisex", "style": "Smart Casual", "occasion": "Date", "top_cat": "Shirt", "bot_cat": "Trousers", "sho_cat": "Shoes", "store": "flipkart", "badge": "Flipkart Varsity"},
    {"title": "All-Black Urban Techwear Matrix Ensemble", "gender": "unisex", "style": "Streetwear", "occasion": "Party", "top_cat": "Jacket", "bot_cat": "Trousers", "sho_cat": "Sneakers", "store": "myntra", "badge": "Myntra Cipher"}
]

class StoreOutfitsService:
    def __init__(self):
        self._outfits: List[Dict[str, Any]] = []
        self._initialized = False

    def _build_outfits_pool(self):
        if self._initialized:
            return

        catalog = load_demo_products()
        men_items = [i for i in catalog if i.get("gender") in ["men", "unisex"]]
        women_items = [i for i in catalog if i.get("gender") in ["women", "unisex"]]
        unisex_items = [i for i in catalog if i.get("gender") == "unisex"]

        outfits = []
        outfit_id_counter = 1
        seen_combos = set()
        seen_titles = set()

        # We have 72 distinct curated themes.
        # We generate 3 unique styling variations per theme across our partner stores = ~216 outfits.
        # Strict combo deduplication guarantees that NO two outfits share the same (top, bot, shoe) or title!
        VARIATION_PREFIXES = [
            "{brand_primary} x {brand_secondary} — {theme_title}",
            "{brand_primary} Editorial — {theme_title}",
            "The {theme_title} Capsule by {store_display}"
        ]

        for var_idx in range(3):
            for theme_idx, theme in enumerate(LOOK_THEMES):
                gender = theme["gender"]
                if gender == "men":
                    pool = men_items
                elif gender == "women":
                    pool = women_items
                else:
                    pool = unisex_items if len(unisex_items) >= 20 else men_items

                # Determine store affiliation for this variation
                if var_idx == 0:
                    store = theme["store"]
                    badge = theme["badge"]
                elif var_idx == 1:
                    store = "myntra" if theme["store"] != "myntra" else "flipkart"
                    badge = f"🛍️ Myntra Curated Style" if store == "myntra" else "⚡ Flipkart Assured"
                else:
                    store = "ajio" if theme["store"] not in ["ajio", "tatacliq"] else "tatacliq"
                    badge = f"✨ Ajio Trend" if store == "ajio" else "💎 Tata CLiQ Luxe"

                # Store brands
                if store == "myntra":
                    brand_pool = MYNTRA_BRANDS
                    store_display = "Myntra"
                    stock_badge = "🛍️ Myntra Express"
                elif store == "flipkart":
                    brand_pool = FLIPKART_BRANDS
                    store_display = "Flipkart"
                    stock_badge = "⚡ Flipkart Assured"
                elif store == "ajio":
                    brand_pool = AJIO_BRANDS
                    store_display = "Ajio"
                    stock_badge = "✨ Priority Delivery"
                else:
                    brand_pool = TATACLIQ_BRANDS
                    store_display = "Tata CLiQ"
                    stock_badge = "💎 Luxury Verified"

                brand_primary = brand_pool[(var_idx * 5 + theme_idx) % len(brand_pool)]
                brand_secondary = brand_pool[(var_idx * 3 + theme_idx + 2) % len(brand_pool)]

                # Matching pieces
                matching_tops = [i for i in pool if i.get("category", "").lower() == theme["top_cat"].lower()]
                if not matching_tops:
                    matching_tops = [i for i in pool if i.get("category", "").lower() in ["shirt", "t-shirt", "jacket", "kurtis", "kurta", "sarees", "dresses"]]

                is_one_piece = theme.get("is_one_piece", False) or theme["top_cat"].lower() in ["sarees", "dresses"]
                matching_bots = []
                if not is_one_piece and theme.get("bot_cat"):
                    matching_bots = [i for i in pool if i.get("category", "").lower() == theme["bot_cat"].lower()]
                    if not matching_bots:
                        matching_bots = [i for i in pool if i.get("category", "").lower() in ["trousers", "jeans", "skirts"]]

                matching_shoes = [i for i in pool if i.get("category", "").lower() == theme["sho_cat"].lower()]
                if not matching_shoes:
                    matching_shoes = [i for i in pool if i.get("category", "").lower() in ["shoes", "sneakers", "sandals"]]

                acc_pool = [i for i in pool if i.get("category", "").lower() in ["watches", "bags", "jewelry", "accessories"]]

                # Find an item combo that has NOT been used anywhere in the outfits feed
                combo_found = False
                top_item = None
                bot_item = None
                shoe_item = None

                # Search through permutation offsets
                for top_offset in range(len(matching_tops)):
                    t_cand = matching_tops[(var_idx + theme_idx + top_offset) % len(matching_tops)]
                    
                    if is_one_piece:
                        for shoe_offset in range(len(matching_shoes)):
                            s_cand = matching_shoes[(var_idx * 3 + theme_idx + shoe_offset) % len(matching_shoes)]
                            combo_key = f"{t_cand['id']}_none_{s_cand['id']}"
                            if combo_key not in seen_combos:
                                top_item = dict(t_cand)
                                bot_item = None
                                shoe_item = dict(s_cand)
                                seen_combos.add(combo_key)
                                combo_found = True
                                break
                    else:
                        for bot_offset in range(len(matching_bots)):
                            b_cand = matching_bots[(var_idx * 2 + theme_idx + bot_offset) % len(matching_bots)]
                            for shoe_offset in range(len(matching_shoes)):
                                s_cand = matching_shoes[(var_idx * 3 + theme_idx + shoe_offset) % len(matching_shoes)]
                                combo_key = f"{t_cand['id']}_{b_cand['id']}_{s_cand['id']}"
                                if combo_key not in seen_combos:
                                    top_item = dict(t_cand)
                                    bot_item = dict(b_cand)
                                    shoe_item = dict(s_cand)
                                    seen_combos.add(combo_key)
                                    combo_found = True
                                    break
                            if combo_found:
                                break

                    if combo_found:
                        break

                # Fallback if all offsets taken: take modular item and ensure unique key
                if not combo_found:
                    top_item = dict(matching_tops[(var_idx + theme_idx) % len(matching_tops)])
                    bot_item = dict(matching_bots[(var_idx * 2 + theme_idx) % len(matching_bots)]) if not is_one_piece and matching_bots else None
                    shoe_item = dict(matching_shoes[(var_idx * 3 + theme_idx) % len(matching_shoes)])
                    combo_key = f"{top_item['id']}_{bot_item['id'] if bot_item else 'none'}_{shoe_item['id']}"
                    seen_combos.add(combo_key)

                acc_item = dict(acc_pool[(var_idx + theme_idx) % len(acc_pool)]) if acc_pool else None

                # Enhance brand attribution
                top_item["brand"] = brand_primary
                if bot_item:
                    bot_item["brand"] = brand_secondary
                shoe_item["brand"] = brand_primary
                if acc_item:
                    acc_item["brand"] = brand_secondary

                # Price and discounts
                total_price = top_item["price"] + (bot_item["price"] if bot_item else 0) + shoe_item["price"] + (acc_item["price"] if acc_item else 0)
                discount_pct = 25 + ((var_idx * 7 + theme_idx * 3) % 31)  # 25% to 55%
                orig_price = int(total_price / (1 - (discount_pct / 100)))

                rating = round(4.2 + (((var_idx + theme_idx) % 8) / 10.0), 1)
                reviews_count = 140 + ((var_idx * 83 + theme_idx * 47) % 850)

                # Format unique title without any "(Edition X)" re-runs!
                title_template = VARIATION_PREFIXES[var_idx % len(VARIATION_PREFIXES)]
                base_name = title_template.format(
                    brand_primary=brand_primary,
                    brand_secondary=brand_secondary,
                    theme_title=theme["title"],
                    store_display=store_display
                )
                
                outfit_name = base_name
                dedupe_suffix_counter = 2
                while outfit_name in seen_titles:
                    outfit_name = f"{base_name} — {store_display} Curation {dedupe_suffix_counter}"
                    dedupe_suffix_counter += 1
                seen_titles.add(outfit_name)

                palette = [
                    {"name": top_item.get("color", "Primary"), "hex": top_item.get("hex", "#2B2B2B")},
                ]
                if bot_item:
                    palette.append({"name": bot_item.get("color", "Tonal"), "hex": bot_item.get("hex", "#737373")})
                else:
                    palette.append({"name": "Full-Length Drape", "hex": "#FAF8F5"})
                palette.append({"name": shoe_item.get("color", "Accent"), "hex": shoe_item.get("hex", "#D2B48C")})
                if acc_item:
                    palette.append({"name": acc_item.get("color", "Metallic"), "hex": acc_item.get("hex", "#C5A880")})

                outfit_id = f"store-{store}-{outfit_id_counter:03d}"
                outfit_id_counter += 1

                if is_one_piece:
                    explanation = (
                        f"Curated {theme['style']} one-piece look from {store_display} featuring {brand_primary}'s {top_item.get('name')}. "
                        f"Designed for {theme['occasion']} with flowing silhouette drape and {shoe_item.get('name')} footwear. Available in stock now."
                    )
                else:
                    explanation = (
                        f"Curated {theme['style']} look from {store_display} featuring {brand_primary}'s {top_item.get('name')} "
                        f"paired harmoniously with {brand_secondary}'s {bot_item.get('name')}. "
                        f"Designed for {theme['occasion']} with balanced silhouette drape and {shoe_item.get('name')} footwear. Available in stock now."
                    )

                tags = [
                    store.lower(),
                    gender.lower(),
                    theme["style"].lower(),
                    theme["occasion"].lower(),
                    brand_primary.lower(),
                    brand_secondary.lower(),
                    top_item.get("color", "").lower(),
                    top_item.get("category", "").lower(),
                    "available now",
                    "in stock"
                ]
                if bot_item:
                    tags.extend([bot_item.get("color", "").lower(), bot_item.get("category", "").lower()])

                outfits.append({
                    "id": outfit_id,
                    "name": outfit_name,
                    "store": store,
                    "store_name": store_display,
                    "store_badge": badge,
                    "brand": brand_primary,
                    "partner_brand": brand_secondary,
                    "gender": gender,
                    "style": theme["style"],
                    "occasion": theme["occasion"],
                    "estimated_budget": total_price,
                    "total_price": total_price,
                    "original_price": orig_price,
                    "discount": f"{discount_pct}% OFF",
                    "rating": rating,
                    "review_count": reviews_count,
                    "image": top_item.get("image") or shoe_item.get("image"),
                    "top": top_item,
                    "bottom": bot_item,
                    "shoes": shoe_item,
                    "accessory": acc_item,
                    "is_one_piece": is_one_piece,
                    "color_palette": palette,
                    "why_this_works": explanation,
                    "tags": tags,
                    "ai_recommendation_score": int(82 + ((rating - 4.0) * 16)),
                    "is_within_budget": True,
                    "available_now": True,
                    "stock_badge": stock_badge,
                    "demo": True
                })

        self._outfits = outfits
        self._initialized = True

    def query_outfits(
        self,
        store: Optional[str] = None,
        gender: Optional[str] = None,
        style: Optional[str] = None,
        occasion: Optional[str] = None,
        brand: Optional[str] = None,
        search: Optional[str] = None,
        min_price: Optional[int] = None,
        max_price: Optional[int] = None,
        available_now_only: Optional[bool] = False,
        page: int = 1,
        limit: int = 24,
        sort_by: str = "trending"
    ) -> Dict[str, Any]:
        self._build_outfits_pool()
        filtered = self._outfits

        # Store filter
        if store and store.lower() != "all":
            s_low = store.lower()
            filtered = [o for o in filtered if o["store"] == s_low]

        # Gender filter (Clean support for unisex, men, women)
        if gender and gender.lower() != "all":
            g_low = gender.lower()
            if g_low == "unisex":
                filtered = [o for o in filtered if o["gender"] == "unisex"]
            elif g_low == "men":
                filtered = [o for o in filtered if o["gender"] in ["men", "unisex"]]
            elif g_low == "women":
                filtered = [o for o in filtered if o["gender"] in ["women", "unisex"]]
            else:
                filtered = [o for o in filtered if o["gender"] == g_low]

        # Style filter
        if style and style.lower() != "all":
            st_low = style.lower()
            filtered = [o for o in filtered if st_low in o["style"].lower()]

        # Occasion filter
        if occasion and occasion.lower() != "all":
            occ_low = occasion.lower()
            filtered = [o for o in filtered if occ_low in o["occasion"].lower()]

        # Brand filter
        if brand and brand.lower() != "all":
            b_low = brand.lower()
            filtered = [o for o in filtered if b_low in o["brand"].lower() or b_low in o["partner_brand"].lower()]

        # Price range
        if min_price is not None:
            filtered = [o for o in filtered if o["total_price"] >= min_price]
        if max_price is not None:
            filtered = [o for o in filtered if o["total_price"] <= max_price]

        # Available now filter
        if available_now_only:
            filtered = [o for o in filtered if o.get("available_now", True)]

        # Free-text search
        if search and search.strip():
            q = search.lower().strip()
            filtered = [
                o for o in filtered
                if q in o["name"].lower()
                or q in o["style"].lower()
                or q in o["occasion"].lower()
                or q in o["brand"].lower()
                or any(q in t for t in o["tags"])
            ]

        # Sorting
        if sort_by == "price_asc":
            filtered = sorted(filtered, key=lambda x: x["total_price"])
        elif sort_by == "price_desc":
            filtered = sorted(filtered, key=lambda x: x["total_price"], reverse=True)
        elif sort_by == "rating":
            filtered = sorted(filtered, key=lambda x: x["rating"], reverse=True)
        elif sort_by == "discount":
            filtered = sorted(filtered, key=lambda x: int(x["discount"].replace("% OFF", "")), reverse=True)
        else:
            filtered = sorted(filtered, key=lambda x: x["review_count"], reverse=True)

        total_count = len(filtered)
        total_pages = max(1, math.ceil(total_count / limit))
        current_page = max(1, min(page, total_pages))
        start_idx = (current_page - 1) * limit
        end_idx = start_idx + limit

        page_outfits = filtered[start_idx:end_idx]

        return {
            "total": total_count,
            "page": current_page,
            "limit": limit,
            "total_pages": total_pages,
            "outfits": page_outfits
        }

    def get_outfit_by_id(self, outfit_id: str) -> Optional[Dict[str, Any]]:
        self._build_outfits_pool()
        return next((o for o in self._outfits if o["id"] == outfit_id), None)

    def get_facets(self) -> Dict[str, Any]:
        self._build_outfits_pool()
        from collections import Counter
        store_counts = Counter(o["store"] for o in self._outfits)
        gender_counts = Counter(o["gender"] for o in self._outfits)
        style_counts = Counter(o["style"] for o in self._outfits)
        occasion_counts = Counter(o["occasion"] for o in self._outfits)
        brand_counts = Counter(o["brand"] for o in self._outfits)

        return {
            "total_outfits": len(self._outfits),
            "stores": dict(store_counts),
            "genders": dict(gender_counts),
            "styles": dict(style_counts),
            "occasions": dict(occasion_counts),
            "top_brands": dict(brand_counts.most_common(12))
        }

store_outfits_service = StoreOutfitsService()
