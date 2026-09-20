import React from 'react';
import { Outfit } from '../types';
import { X, Trash2, Sliders, Bookmark, ArrowRight, Sparkles } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface SavedLooksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedOutfits: Outfit[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onCustomize: (outfit: Outfit) => void;
}

export const SavedLooksDrawer: React.FC<SavedLooksDrawerProps> = ({
  isOpen,
  onClose,
  savedOutfits,
  onRemove,
  onClearAll,
  onCustomize,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-[#EBE7E0] flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between bg-[#FAF8F5]">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-[#C5A880]" />
              <div>
                <h3 className="font-semibold text-neutral-900 text-base">
                  My Saved Looks
                </h3>
                <span className="text-xs text-neutral-500">
                  {savedOutfits.length} ensemble{savedOutfits.length === 1 ? '' : 's'} saved locally
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Saved Looks */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {savedOutfits.length > 0 ? (
              savedOutfits.map((outfit) => (
                <div
                  key={outfit.id}
                  className="rounded-2xl border border-neutral-200 bg-[#FAF8F5] p-4 space-y-3 relative group hover:border-neutral-300 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        {outfit.name}
                      </span>
                      <span className="text-[11px] text-neutral-500">
                        {outfit.style} • {outfit.occasion}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(outfit.id)}
                      className="p-1 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Remove look"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Garments Preview */}
                  <div className="flex items-center gap-2 overflow-x-auto py-1">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-neutral-200 shrink-0 border border-neutral-200">
                      <img src={outfit.top.image} alt={outfit.top.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-neutral-200 shrink-0 border border-neutral-200">
                      <img src={outfit.bottom.image} alt={outfit.bottom.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-neutral-200 shrink-0 border border-neutral-200">
                      <img src={outfit.shoes.image} alt={outfit.shoes.name} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-neutral-200/80">
                    <span className="font-bold text-neutral-900">
                      ₹{outfit.estimated_budget.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onCustomize(outfit);
                        onClose();
                      }}
                      className="text-[#C5A880] hover:text-[#B3956D] font-semibold flex items-center gap-1 cursor-pointer text-[11px]"
                    >
                      <Sliders className="w-3 h-3" />
                      <span>Customize</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 space-y-3">
                <Bookmark className="w-10 h-10 text-neutral-300 mx-auto" />
                <h4 className="text-sm font-semibold text-neutral-700">No saved looks yet</h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                  Click the 'Save' button on any outfit recommendation card to store your favorite combinations here.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          {savedOutfits.length > 0 && (
            <div className="p-4 border-t border-neutral-200 bg-[#FAF8F5] flex items-center justify-between">
              <button
                onClick={onClearAll}
                className="text-xs text-neutral-500 hover:text-red-600 transition-colors cursor-pointer"
              >
                Clear all
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#1A1918] text-white text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
