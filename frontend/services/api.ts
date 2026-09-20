import type { Outfit, PhotoAnalysis, Product, UserPreferences, CompleteLookResponse } from '../types';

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
  photoAnalysis?: PhotoAnalysis | null
): Promise<{ outfits: Outfit[]; selected_budget: number; budget_notice?: string }> {
  const res = await fetch(`${API_BASE}/recommend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      preferences,
      photo_analysis: photoAnalysis,
    }),
  });

  if (!res.ok) {
    throw new Error('Failed to generate recommendations. Please check your preferences.');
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
): Promise<{ reply: string; updated_outfit?: Outfit | null }> {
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

export async function getCatalogApi(params?: {
  gender?: string;
  category?: string;
  style?: string;
  max_price?: number;
}): Promise<Product[]> {
  const query = new URLSearchParams();
  if (params?.gender) query.append('gender', params.gender);
  if (params?.category) query.append('category', params.category);
  if (params?.style) query.append('style', params.style);
  if (params?.max_price) query.append('max_price', params.max_price.toString());

  const res = await fetch(`${API_BASE}/catalog?${query.toString()}`);
  if (!res.ok) {
    throw new Error('Failed to load demo catalog.');
  }
  const json = await res.json();
  return json.data;
}
