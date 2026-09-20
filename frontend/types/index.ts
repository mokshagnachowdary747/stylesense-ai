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
}

export interface ColorSwatch {
  name: string;
  hex: string;
  category?: string;
}

export interface ColorPalette {
  undertone_name: string;
  description: string;
  recommended: ColorSwatch[];
  neutrals: ColorSwatch[];
  accents: ColorSwatch[];
  experiment: ColorSwatch[];
  disclaimer: string;
}

export interface PhotoAnalysis {
  source?: string;
  gender_presentation: 'men' | 'women' | 'unisex';
  gender_label: string;
  gender_confidence: string;
  complexion_undertone: string;
  undertone_key: string;
  undertone_description: string;
  visible_clothing: {
    detected_items: string[];
    dominant_color: string;
    approximate_hex: string;
    current_vibe: string;
  };
  styling_recommendations: {
    flattering_silhouettes: string[];
    recommended_fabrics: string[];
    neckline_guidance: string;
  };
  color_palette: ColorPalette;
  disclaimer: string;
}

export interface ScoreBreakdown {
  overall_score: number;
  style_compatibility: number;
  occasion_compatibility: number;
  color_compatibility: number;
  budget_compatibility: number;
  fit_compatibility: number;
  notice: string;
}

export interface Outfit {
  id: string;
  name: string;
  style: string;
  occasion: string;
  color_palette: ColorSwatch[];
  top: Product;
  bottom: Product;
  shoes: Product;
  accessory?: Product | null;
  estimated_budget: number;
  is_within_budget: boolean;
  budget_status_message: string;
  ai_recommendation_score: number;
  score_breakdown: ScoreBreakdown;
  why_this_works: string;
  image?: string;
  demo: boolean;
}

export interface UserPreferences {
  gender: 'men' | 'women' | 'unisex';
  styles: string[];
  occasion: string;
  budget: number;
  fit: string;
  season: string;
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
