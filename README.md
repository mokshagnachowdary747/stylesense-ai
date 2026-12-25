# StyleSense AI — Personal AI Fashion Stylist & Visual Studio

> **Your AI Stylist. Your Style. Your Look.**  
> A cutting-edge, production-grade AI fashion styling and outfit recommendation platform featuring interactive mannequin 3D styling, conversational AI co-pilots, and dynamic budget dupe engines.

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI%20Python%203.11-009688)](#backend)
[![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript%20%2B%20Tailwind-61DAFB)](#frontend)
[![INR Budget](https://img.shields.io/badge/Budget-Optimized%20in%20%E2%82%B9%20INR-green)](#budget-optimization)
[![Multi-Store Price Comparison](https://img.shields.io/badge/Stores-Myntra%20%7C%20Ajio%20%7C%20Flipkart%20%7C%20Tata%20CLiQ-purple)](#multi-store-price-comparison)

---

## 🌟 Key Features

### 1. 🪞 Interactive Mannequin Canvas / Visual Styler
- **Layered Visual Silhouette Canvas**: Step inside a digital fitting room where garments are dynamically rendered slot-by-slot on an illuminated mannequin (Top / Saree Ensemble, Bottom, Footwear, Accessories).
- **4 Dynamic Ambient Lighting Environments**:
  - ☀️ **Daylight**: Crisp natural daytime lighting with neutral shadow cast.
  - 🌅 **Golden Hour**: Sunset radiance with warm amber highlights and soft halo glows.
  - ⚡ **Cyberpunk Club**: Neon cyan and magenta backlighting with high-contrast obsidian tones.
  - 🌙 **Midnight Noir**: Moody deep navy backlighting with dramatic noir specular depth.
- **Slot-by-Slot Hot-Swapping**: Click any garment slot to open the **Alternatives Drawer**, instantly query the wardrobe catalog, and swap items with 1-click live preview.
- **Multi-Store Price Comparison**: Inspect live comparative prices across Myntra, Ajio, Flipkart, and Tata CLiQ directly from the canvas.

### 2. 🤖 Conversational AI Stylist Co-Pilot ("Aura")
- **Floating HUD & Contextual Drawer**: Accessible anytime via the floating HUD button or directly on individual outfit cards.
- **Context-Aware Styling Chat**: Converses in natural language about the active look, with context-aware prompt chips:
  - `💰 Find a budget dupe under ₹2,000`
  - `✨ Upgrade to Luxe Edition`
  - `👟 Swap for casual sneakers`
  - `🖤 Shift to all-black monochrome`
  - `🌧️ Make it rain/monsoon friendly`
- **One-Click Look Proposals**: Renders restyled outfit proposals directly in the conversation stream with **"Apply to Look"** and **"Open in Mannequin Styler"** buttons.

### 3. 💰 "Save vs. Splurge" Dupe Finder
- **3-Way Tier Toggle**: Integrated directly on outfit cards and inside the Visual Styler:
  - **💰 Dupe**: Slices 20%–45% off the ensemble total by finding style-matched, value-engineered garments while retaining color harmony and aesthetic silhouette.
  - **⚡ Curated**: The primary balanced look calibrated for versatility, occasion match, and aesthetic synergy.
  - **✨ Luxe**: Elevates the outfit with heritage fabrics, structured tailoring, artisan leather footwear, and statement jewelry.
- **Dynamic Savings Indicator**: Computes and highlights real rupee savings and discount percentages (e.g., `Save ₹2,100 (28% OFF)`).

### 4. 🎨 AI Vision & Complexion Undertone Analysis
- **Ageless, Body-Neutral Architecture**: Grounded in visual color science and aesthetic coordination without speculative body-typing or forced fit restrictions.
- **Dual AI Engine**: Supports Google Gemini Multimodal Vision API when `GEMINI_API_KEY` is provided, with an automatic fallback to our native Python computer vision & color science engine (offline-ready!).
- **4-Tier Chromatic Palettes**: Recommended, Neutral, Accent, and Experiment color palettes tailored to detected complexion undertones (Warm Golden, Cool Rosy, Neutral Olive, Deep Warm Rich).

### 5. 🛍️ Diverse Multi-Gender Wardrobe Catalog
- Curated, unique items across **Men's**, **Women's**, and **Unisex** collections.
- Full support for Western, Ethnic (Sarees, Kurtis, Nehru Jackets), Streetwear, Minimalist, and Formal ensembles.
- Smart one-piece garment handling (e.g. Sarees and Dresses do not require artificial bottom slots).

---

## 📁 Project Architecture

```
stylesense-ai/
├── backend/
│   ├── main.py                     # FastAPI application entrypoint with CORS & routes
│   ├── requirements.txt            # Python dependencies (FastAPI, Uvicorn, Pillow, GenAI)
│   ├── .env.example                # Configuration template
│   ├── api/
│   │   ├── routes_analyze.py       # Photo upload & vision analysis endpoints
│   │   ├── routes_recommend.py     # Outfit recommendation, customize & Save vs Splurge
│   │   ├── routes_catalog.py       # Wardrobe catalog endpoints
│   │   └── routes_chat.py          # Conversational AI stylist chat
│   └── services/
│       ├── image_analysis.py       # Gemini multimodal vision + PIL computer vision fallback
│       ├── color_analysis.py       # 4-tier color science & undertone palette generator
│       ├── fashion_service.py      # Unified fashion service facade
│       └── store_outfits_service.py# Multi-store price comparison and verified looks
│
├── ai/
│   ├── image_analysis/             # Undertone & visual feature extraction
│   ├── recommendation/             # 4-factor transparent scoring (Style, Occasion, Color, Budget)
│   └── styling/
│       ├── engine.py               # Ensemble synthesis, Save vs Splurge, and customizer
│       └── rules.py                # Fashion color harmony matrices and rules
│
├── frontend/
│   ├── src/
│   │   ├── types/index.ts          # Complete TypeScript models
│   │   ├── services/api.ts         # Backend API client
│   │   ├── components/
│   │   │   ├── VisualStylerModal.tsx      # Interactive 3D Mannequin Canvas with 4 ambient lighting presets
│   │   │   ├── AiStylistChatDrawer.tsx    # Conversational AI Stylist Co-Pilot ("Aura")
│   │   │   ├── OutfitCard.tsx             # Outfit card with Save vs Splurge 3-way toggle
│   │   │   ├── StoreCompareModal.tsx      # Multi-store price comparison modal
│   │   │   ├── OutfitCustomizerModal.tsx  # Dynamic garment swapping & formality shifts
│   │   │   ├── CompleteMyLookModal.tsx    # Complete looks built around any hero garment
│   │   │   ├── StyleQuestionnaire.tsx     # Multi-step preferences and ₹ budget questionnaire
│   │   │   └── RecommendationDashboard.tsx# Results dashboard with filtering & sorting
│   │   ├── App.tsx                 # Master state machine & flow controller
│   │   └── index.css               # Tailwind CSS & cyberpunk dark glassmorphism
│   ├── vite.config.ts              # Vite config with API proxy
│   └── package.json
│
├── tests/
│   ├── test_backend.py             # Integration test for catalog, palettes & outfit generation
│   └── test_photo_analysis.py      # Integration test for photo upload & color extraction
├── .gitignore                      # Standard repository exclusions
└── README.md
```

---

## 🛠️ Quick Start Guide

### Prerequisites
* **Python 3.10+** (Tested on Python 3.11)
* **Node.js 20+** and **npm**

---

### Step 1: Start Backend (FastAPI)

```bash
cd backend

# (Optional) Set up virtual environment
python -m venv venv
# Windows:
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# (Optional) Add your Gemini API key in backend/.env:
# GEMINI_API_KEY=your_key_here
# If omitted, StyleSense AI will automatically run the built-in local Computer Vision engine!

# Run backend server
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

* Backend API Docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
* Health Check: [http://127.0.0.1:8000/api/health](http://127.0.0.1:8000/api/health)

---

### Step 2: Start Frontend (React + Vite)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev -- --host 127.0.0.1 --port 5173
```

* Web App Interface: [http://127.0.0.1:5173](http://127.0.0.1:5173)

---

## 🧪 Verification & Automated Tests

To execute the automated test suites:

```bash
# Test backend recommendations and Save vs Splurge:
python tests/test_backend.py

# Test photo upload multipart analysis and color science:
python tests/test_photo_analysis.py

# Test frontend production build:
cd frontend
npm run build
```

---

## 🔒 Privacy & Ethical Guidelines

1. **Ephemeral Processing**: Photos are analyzed in memory strictly to calculate fashion parameters and are not retained on disk or databases.
2. **Inclusive & Constructive**: No deterministic assertions regarding skin tone, ethnicity, or body type. Color palettes and silhouettes are presented as empowering suggestions.
3. **No Commercial Bias**: Impartial multi-store pricing and objective color harmony algorithms.
#   s t y l e - s e n c e - a i  
 