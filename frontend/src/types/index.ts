export interface StoreOffer {
  store_id: string;
  store_name: string;
  badge_color: string;
  text_color: string;
  logo_icon: string;
  price: number;
  original_price: number;
  discount: string;
  rating: number;
  review_count: number;
  in_stock: boolean;
  available_now?: boolean;
  delivery_days: string;
  url: string;
  badge?: string;
  stock_badge?: string;
}

export interface ShoppingStore {
  id: string;
  name: string;
  badge_color: string;
  text_color: string;
  tagline: string;
  base_url: string;
  logo_icon: string;
  delivery_est: string;
  return_policy: string;
  in_stock_badge?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  gender: 'men' | 'women' | 'unisex';
  color: string;
  hex: string;
  style: string[];
  occasion: string[];
  price: number;
  fit: string;
  season: string[];
  image: string;
  description: string;
  demo: boolean;
  brand?: string;
  store?: string;
  store_url?: string;
  original_price?: number;
  discount?: string;
  rating?: number;
  store_offers?: StoreOffer[];
  age_groups?: string[];
  target_age_min?: number;
  target_age_max?: number;
  available_now?: boolean;
  in_stock?: boolean;
  stock_badge?: string;
}

export interface ProductAvailabilityResponse {
  product_id: string;
  product_name: string;
  in_stock: boolean;
  stock_badge: string;
  stock_status: string;
  last_verified: string;
  flipkart: {
    available: boolean;
    badge: string;
    delivery: string;
    price: number;
    original_price?: number;
    discount?: string;
    url: string;
    in_stock: boolean;
    seller?: string;
  };
  myntra: {
    available: boolean;
    badge: string;
    delivery: string;
    price: number;
    original_price?: number;
    discount?: string;
    url: string;
    in_stock: boolean;
    seller?: string;
  };
  ajio?: {
    available: boolean;
    badge: string;
    delivery: string;
    price: number;
    url: string;
    in_stock: boolean;
  };
}

export interface ColorSwatch {
  name: string;
  hex: string;
  category?: string;
}

export interface ColorPalette {
  undertone_name: string;
  season?: string;
  description: string;
  recommended: ColorSwatch[];
  neutrals: ColorSwatch[];
  accents: ColorSwatch[];
  experiment: ColorSwatch[];
  avoid_or_caution?: Array<{
    name: string;
    hex: string;
    reason: string;
  }>;
  disclaimer: string;
}

export interface PhotoAnalysis {
  source?: string;
  gender_presentation: 'men' | 'women' | 'unisex';
  gender_label: string;
  gender_confidence: string;
  detected_age_bracket?: string;
  age_group?: string;
  age_styling_note?: string;
  complexion_undertone: string;
  undertone_key: string;
  undertone_description: string;
  photo_composition?: 'head_to_toe_full_body' | 'upper_body_portrait' | 'close_up';
  body_proportions?: {
    composition: string;
    is_full_body: boolean;
    frame_type: string;
    frame_label: string;
    shoulder_to_waist_ratio: number;
    shoulder_waist_desc: string;
    vertical_proportions: string;
    estimated_height: string;
  };
  optimal_fit_recommendation?: {
    primary_fit: string;
    fit_badge: string;
    top_fit_guidance: string;
    bottom_fit_guidance: string;
    outerwear_fit_guidance: string;
    footwear_proportion: string;
    fit_rationale: string;
  };
  visible_clothing: {
    detected_items: string[];
    dominant_color: string;
    approximate_hex: string;
    current_vibe: string;
  };
  styling_recommendations: {
    flattering_silhouettes: string[];
    recommended_fabrics: string[];
    neckline_guidance?: string;
    top_cuts_guidance?: string;
    bottom_cuts_guidance?: string;
    footwear_guidance?: string;
    silhouette_strategies?: Array<{
      title: string;
      summary: string;
      best_for: string;
    }>;
  };
  color_palette: ColorPalette;
  alternative_palettes?: Array<{
    name: string;
    tones: ColorSwatch[];
  }>;
  disclaimer: string;
}

export interface ScoreBreakdown {
  overall_score: number;
  style_compatibility: number;
  occasion_compatibility: number;
  color_compatibility: number;
  age_compatibility?: number;
  budget_compatibility: number;
  fit_compatibility: number;
  notice: string;
}

export interface FitCheckNotes {
  top_cut?: string;
  bottom_cut?: string;
  footwear_line?: string;
  tailoring_rationale?: string;
  is_one_piece?: boolean;
}

export interface Outfit {
  id: string;
  name: string;
  style: string;
  occasion: string;
  color_palette: ColorSwatch[];
  top: Product;
  bottom?: Product | null;
  shoes: Product;
  accessory?: Product | null;
  is_one_piece?: boolean;
  fit_check_notes?: FitCheckNotes;
  estimated_budget: number;
  is_within_budget: boolean;
  budget_status_message: string;
  ai_recommendation_score: number;
  score_breakdown: ScoreBreakdown;
  why_this_works: string;
  image?: string;
  demo: boolean;
  age_bracket?: string;
  target_age?: number;
  available_now?: boolean;
  stock_badge?: string;
  optimal_fit_badge?: string;
  optimal_fit?: string;
  store?: string;
  primary_store?: string;
  store_badge?: string;
  stores_represented?: string[];
  tier?: 'curated' | 'dupe' | 'splurge';
  dupe_badge?: string;
  savings_amount?: number;
  savings_percent?: number;
}

export interface UserPreferences {
  gender: 'men' | 'women' | 'unisex';
  age?: number;
  age_group?: string;
  styles: string[];
  occasion: string;
  budget: number;
  fit: string;
  season: string;
  optimal_fit?: string;
  preferred_colors: string[];
  avoided_colors: string[];
}

export interface CompleteLookResponse {
  hero_item: Product;
  looks: {
    id: string;
    name: string;
    style: string;
    occasion: string;
    hero_item: Product;
    top: Product;
    bottom: Product;
    shoes: Product;
    accessory?: Product | null;
    estimated_budget: number;
    ai_recommendation_score: number;
    why_this_works: string;
    demo: boolean;
  }[];
}

export interface StoreOutfit extends Outfit {
  store: string;
  store_name: string;
  store_badge: string;
  brand: string;
  partner_brand?: string;
  gender: 'men' | 'women' | 'unisex';
  total_price: number;
  original_price: number;
  discount: string;
  rating: number;
  review_count: number;
  tags: string[];
  available_now?: boolean;
  stock_badge?: string;
}

export interface StoreOutfitResponse {
  total: number;
  page: number;
  limit: number;
  total_pages: number;
  outfits: StoreOutfit[];
}

export interface StoreFacets {
  total_outfits: number;
  stores: Record<string, number>;
  genders: Record<string, number>;
  styles: Record<string, number>;
  occasions: Record<string, number>;
  top_brands: Record<string, number>;
}

export interface SaveVsSplurgeResponse {
  curated: Outfit;
  save_dupe: Outfit;
  splurge: Outfit;
  savings_amount: number;
  savings_percent: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedChips?: string[];
  updatedOutfit?: Outfit | null;
}

export interface VtonPreset {
  id: string;
  name: string;
  description: string;
  icon?: string;
}

export interface VtonPresetsData {
  poses: VtonPreset[];
  environments: VtonPreset[];
}

export interface VtonGenerateRequest {
  outfit: Outfit;
  pose?: string;
  environment?: string;
  gender?: 'men' | 'women' | 'unisex';
}

export interface VtonGenerateResponse {
  image_url: string;
  render_engine: string;
  prompt_used: string;
  pose: string;
  environment: string;
  outfit_name: string;
  estimated_budget: number;
}

