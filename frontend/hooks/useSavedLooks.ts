import { useState, useEffect } from 'react';
import type { Outfit } from '../types';

const STORAGE_KEY = 'stylesense_saved_looks';

export function useSavedLooks() {
  const [savedOutfits, setSavedOutfits] = useState<Outfit[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedOutfits));
    } catch (e) {
      console.error('Failed to persist saved looks to localStorage:', e);
    }
  }, [savedOutfits]);

  const toggleSave = (outfit: Outfit) => {
    setSavedOutfits((prev) => {
      const exists = prev.some((o) => o.id === outfit.id || o.name === outfit.name);
      if (exists) {
        return prev.filter((o) => o.id !== outfit.id && o.name !== outfit.name);
      }
      return [outfit, ...prev];
    });
  };

  const removeLook = (id: string) => {
    setSavedOutfits((prev) => prev.filter((o) => o.id !== id));
  };

  const clearAll = () => {
    setSavedOutfits([]);
  };

  return {
    savedOutfits,
    toggleSave,
    removeLook,
    clearAll,
  };
}
