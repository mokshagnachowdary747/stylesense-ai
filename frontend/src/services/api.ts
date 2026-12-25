import type {
  Outfit,
  PhotoAnalysis,
  Product,
  UserPreferences,
  CompleteLookResponse,
  ShoppingStore,
  StoreOffer,
  StoreOutfit,
  StoreOutfitResponse,
  StoreFacets,
  ProductAvailabilityResponse,
  SaveVsSplurgeResponse,
  VtonPresetsData,
  VtonGenerateRequest,
  VtonGenerateResponse,
} from '../types';

const API_BASE = '/api';

export async function analyzePhotoApi(file: File): Promise<PhotoAnalysis> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_BASE}/analyze-photo`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ detail: 'Failed to analyze photo.' }));
    throw new Error(errorData.detail || 'Photo analysis failed. Please try another photo.');
  }

  const json = await res.json();
  return json.data;
}

export async function getRecommendationsApi(
  preferences: UserPreferences,
  photoAnalysis?: PhotoAnalysis | null,
  count: number = 24,
  offset: number = 0,
  style_filter?: string,
  occasion_filter?: string,
  diversity_boost: boolean = true,
  exclude_item_ids?: string[]
): Promise<{ outfits: Outfit[]; selected_budget: number; budget_notice?: string; total_generated?: number; distinct_items_used?: number }> {
  const res = await fetch(`${API_BASE}/recommend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      preferences,
      photo_analysis: photoAnalysis,
      count,
      offset,
      style_filter,
      occasion_filter,
      diversity_boost,
      exclude_item_ids,
    }),
  });

  if (!res.ok) {
    throw new Error('Failed to generate recommendations. Please check your preferences.');
  }

  const json = await res.json();
  return json.data;
}

export async function buildCustomOutfitApi(params: {
  top_id: string;
  bottom_id?: string | null;
  shoes_id?: string | null;
  accessory_id?: string | null;
  name?: string;
  occasion?: string;
  style?: string;
}): Promise<Outfit> {
  const res = await fetch(`${API_BASE}/build-outfit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    throw new Error('Failed to build custom outfit.');
  }

  const json = await res.json();
  return json.data;
}


export async function customizeOutfitApi(
  outfit: Outfit,
  action: string,
  options?: Record<string, any>
): Promise<Outfit> {
  const res = await fetch(`${API_BASE}/customize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      outfit,
      action,
      options,
    }),
  });

  if (!res.ok) {
    throw new Error('Could not customize outfit at this moment.');
  }

  const json = await res.json();
  return json.data;
}

export async function completeMyLookApi(productId: string): Promise<CompleteLookResponse> {
  const res = await fetch(`${API_BASE}/complete-look`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ product_id: productId }),
  });

  if (!res.ok) {
    throw new Error('Could not generate Complete My Look combinations.');
  }

  const json = await res.json();
  return json.data;
}

export async function chatStylistApi(
  message: string,
  outfit?: Outfit | null,
  chatHistory: Array<{ role: string; content: string }> = []
): Promise<{ reply: string; updated_outfit?: Outfit | null; suggested_chips?: string[] }> {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      outfit,
      chat_history: chatHistory,
    }),
  });

  if (!res.ok) {
    throw new Error('Stylist chat is momentarily busy. Please try again.');
  }

  const json = await res.json();
  return json.data;
}

export async function getSaveVsSplurgeApi(outfit: Outfit): Promise<SaveVsSplurgeResponse> {
  const res = await fetch(`${API_BASE}/save-vs-splurge`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ outfit }),
  });

  if (!res.ok) {
    throw new Error('Could not calculate Save vs Splurge alternatives.');
  }

  const json = await res.json();
  return json.data;
}

export async function getCatalogApi(params?: {
  gender?: string;
  category?: string;
  style?: string;
  store?: string;
  age_group?: string;
  max_price?: number;
}): Promise<Product[]> {
  const query = new URLSearchParams();
  if (params?.gender) query.append('gender', params.gender);
  if (params?.category) query.append('category', params.category);
  if (params?.style) query.append('style', params.style);
  if (params?.store) query.append('store', params.store);
  if (params?.age_group) query.append('age_group', params.age_group);
  if (params?.max_price) query.append('max_price', params.max_price.toString());

  const res = await fetch(`${API_BASE}/catalog?${query.toString()}`);
  if (!res.ok) {
    throw new Error('Failed to load demo catalog.');
  }
  const json = await res.json();
  return json.data;
}

export async function getShoppingStoresApi(): Promise<ShoppingStore[]> {
  const res = await fetch(`${API_BASE}/shopping/stores`);
  if (!res.ok) {
    throw new Error('Failed to load shopping stores.');
  }
  const json = await res.json();
  return json.data;
}

export async function compareProductStoresApi(productId: string): Promise<{
  product_id: string;
  product_name: string;
  brand: string;
  primary_store: string;
  offers: StoreOffer[];
}> {
  const res = await fetch(`${API_BASE}/shopping/compare/${productId}`);
  if (!res.ok) {
    throw new Error('Failed to load store price comparison.');
  }
  const json = await res.json();
  return json;
}

export async function checkProductAvailabilityApi(productId: string, gender: string = 'men'): Promise<ProductAvailabilityResponse> {
  const res = await fetch(`${API_BASE}/shopping/availability/${productId}?gender=${encodeURIComponent(gender)}`);
  if (!res.ok) {
    throw new Error('Failed to verify live store stock availability.');
  }
  const json = await res.json();
  return json.data;
}

export async function searchShoppingApi(params: {
  query?: string;
  store?: string;
  gender?: string;
  age_group?: string;
  max_price?: number;
  available_now_only?: boolean;
}): Promise<Product[]> {
  const query = new URLSearchParams();
  if (params.query) query.append('query', params.query);
  if (params.store) query.append('store', params.store);
  if (params.gender) query.append('gender', params.gender);
  if (params.age_group) query.append('age_group', params.age_group);
  if (params.max_price) query.append('max_price', params.max_price.toString());
  if (params.available_now_only) query.append('available_now_only', 'true');

  const res = await fetch(`${API_BASE}/shopping/search?${query.toString()}`);
  if (!res.ok) {
    throw new Error('Shopping search failed.');
  }
  const json = await res.json();
  return json.data;
}

export async function getStoreOutfitsApi(params: {
  store?: string;
  gender?: string;
  style?: string;
  occasion?: string;
  brand?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
  available_now_only?: boolean;
  page?: number;
  limit?: number;
  sort_by?: string;
} = {}): Promise<StoreOutfitResponse> {
  const query = new URLSearchParams();
  if (params.store && params.store !== 'all') query.append('store', params.store);
  if (params.gender && params.gender !== 'all') query.append('gender', params.gender);
  if (params.style && params.style !== 'all') query.append('style', params.style);
  if (params.occasion && params.occasion !== 'all') query.append('occasion', params.occasion);
  if (params.brand && params.brand !== 'all') query.append('brand', params.brand);
  if (params.search && params.search.trim()) query.append('search', params.search.trim());
  if (params.min_price !== undefined) query.append('min_price', params.min_price.toString());
  if (params.max_price !== undefined) query.append('max_price', params.max_price.toString());
  if (params.available_now_only) query.append('available_now_only', 'true');
  if (params.page !== undefined) query.append('page', params.page.toString());
  if (params.limit !== undefined) query.append('limit', params.limit.toString());
  if (params.sort_by) query.append('sort_by', params.sort_by);

  const res = await fetch(`${API_BASE}/store-outfits?${query.toString()}`);
  if (!res.ok) {
    throw new Error('Failed to load store outfits feed.');
  }
  const json = await res.json();
  return json.data;
}

export async function getStoreOutfitFacetsApi(): Promise<StoreFacets> {
  const res = await fetch(`${API_BASE}/store-outfits/facets`);
  if (!res.ok) {
    throw new Error('Failed to load store facets.');
  }
  const json = await res.json();
  return json.data;
}

export async function getVtonPresetsApi(): Promise<VtonPresetsData> {
  const res = await fetch(`${API_BASE}/vton/presets`);
  if (!res.ok) {
    throw new Error('Failed to load Virtual Try-On presets.');
  }
  const json = await res.json();
  return json.data;
}

export async function generateVtonRenderApi(payload: VtonGenerateRequest): Promise<VtonGenerateResponse> {
  const res = await fetch(`${API_BASE}/vton/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ detail: 'Failed to generate Virtual Try-On render.' }));
    throw new Error(errorData.detail || 'VTON rendering failed. Please try again.');
  }

  const json = await res.json();
  return json.data;
}

