import React, { useState } from 'react';
import { Outfit } from '../types';
import { X, Sliders, RefreshCw, Shirt, Sparkles, ArrowRight } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface OutfitCustomizerModalProps {
  outfit: Outfit | null;
  isOpen: boolean;
  onClose: () => void;
  onApplyAction: (outfit: Outfit, action: string, options?: any) => Promise<void>;
}

export const OutfitCustomizerModal: React.FC<OutfitCustomizerModalProps> = ({
  outfit,
  isOpen,
  onClose,
  onApplyAction,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'swap' | 'vibe' | 'palette'>('swap');

  if (!isOpen || !outfit) return null;

  const handleAction = async (action: string, options?: any) => {
    setIsProcessing(true);
    try {
      await onApplyAction(outfit, action, options);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-xl rounded-3xl border border-[#EBE7E0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#C5A880]" />
            <h3 className="font-semibold text-neutral-900 text-sm">
              Live Outfit Studio — {outfit.name}
            </h3>
            <DemoBadge label="Demo" variant="subtle" size="sm" />
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Outfit Snapshot */}
        <div className="p-4 bg-neutral-50 border-b border-neutral-200 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-200 shrink-0 border border-neutral-300">
            <img src={outfit.top.image || outfit.shoes.image} alt="Preview" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-800">{outfit.name}</span>
              <span className="text-xs font-extrabold text-neutral-900">₹{outfit.estimated_budget.toLocaleString()}</span>
            </div>
            <p className="text-[11px] text-neutral-500 mt-0.5">
              {outfit.top.name} + {outfit.bottom.name} + {outfit.shoes.name}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-neutral-200 bg-white px-6 pt-2">
          <button
            onClick={() => setActiveTab('swap')}
            className={`pb-2.5 px-3 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
              activeTab === 'swap' ? 'border-[#1A1918] text-[#1A1918]' : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Swap Garments
          </button>
          <button
            onClick={() => setActiveTab('vibe')}
            className={`pb-2.5 px-3 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
              activeTab === 'vibe' ? 'border-[#1A1918] text-[#1A1918]' : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Shift Formality & Vibe
          </button>
          <button
            onClick={() => setActiveTab('palette')}
            className={`pb-2.5 px-3 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
              activeTab === 'palette' ? 'border-[#1A1918] text-[#1A1918]' : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Color Palette Focus
          </button>
        </div>

        {/* Action Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'swap' && (
            <div className="space-y-4">
              <p className="text-xs text-neutral-500">
                Replace an individual garment in this look while preserving overall color balance:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('change_top')}
                  className="p-3.5 rounded-2xl border border-neutral-200 hover:border-[#C5A880] bg-[#FAF8F5] text-left transition-all cursor-pointer group"
                >
                  <Shirt className="w-4 h-4 text-[#C5A880] mb-2" />
                  <span className="text-xs font-bold text-neutral-900 block group-hover:text-[#B3956D]">
                    Change Top
                  </span>
                  <span className="text-[10px] text-neutral-500">Swap shirt / jacket</span>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('change_bottom')}
                  className="p-3.5 rounded-2xl border border-neutral-200 hover:border-[#C5A880] bg-[#FAF8F5] text-left transition-all cursor-pointer group"
                >
                  <RefreshCw className="w-4 h-4 text-[#C5A880] mb-2" />
                  <span className="text-xs font-bold text-neutral-900 block group-hover:text-[#B3956D]">
                    Change Bottom
                  </span>
                  <span className="text-[10px] text-neutral-500">Swap trousers / denim</span>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('change_shoes')}
                  className="p-3.5 rounded-2xl border border-neutral-200 hover:border-[#C5A880] bg-[#FAF8F5] text-left transition-all cursor-pointer group"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A880] mb-2" />
                  <span className="text-xs font-bold text-neutral-900 block group-hover:text-[#B3956D]">
                    Change Shoes
                  </span>
                  <span className="text-[10px] text-neutral-500">Swap sneakers / loafers</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'vibe' && (
            <div className="space-y-4">
              <p className="text-xs text-neutral-500">
                Shift the occasion tone without rebuilding the whole ensemble from scratch:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('make_more_casual')}
                  className="p-4 rounded-2xl border border-neutral-200 hover:border-[#1A1918] bg-white text-left transition-all cursor-pointer"
                >
                  <span className="text-xs font-bold text-neutral-900 block">Make More Casual</span>
                  <span className="text-[11px] text-neutral-500 mt-1 block">
                    Swaps in comfortable relaxed layers and minimalist sneakers.
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('make_more_formal')}
                  className="p-4 rounded-2xl border border-neutral-200 hover:border-[#1A1918] bg-white text-left transition-all cursor-pointer"
                >
                  <span className="text-xs font-bold text-neutral-900 block">Make More Formal</span>
                  <span className="text-[11px] text-neutral-500 mt-1 block">
                    Introduces tailored cuts, crisp fabrics, and refined footwear.
                  </span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'palette' && (
            <div className="space-y-4">
              <p className="text-xs text-neutral-500">
                Recenter the upper layer onto a specific harmonic tone:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Warm Beige', 'Deep Navy', 'Olive', 'Charcoal Black', 'Burgundy', 'Off-White'].map((col) => (
                  <button
                    key={col}
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleAction('apply_color', { color_name: col })}
                    className="py-2.5 px-3 rounded-xl border border-neutral-200 hover:border-[#C5A880] text-xs font-medium text-neutral-800 bg-white hover:bg-neutral-50 transition-all text-left cursor-pointer"
                  >
                    Focus {col}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="p-3 bg-neutral-100 rounded-xl flex items-center justify-center gap-2 text-xs text-neutral-600">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C5A880]" />
              <span>Updating look dynamically...</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 bg-[#FAF8F5] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#1A1918] text-white text-xs font-semibold cursor-pointer"
          >
            Done Customizing
          </button>
        </div>
      </div>
    </div>
  );
};
