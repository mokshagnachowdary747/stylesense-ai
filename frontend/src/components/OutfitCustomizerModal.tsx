import React, { useState } from 'react';
import { Outfit } from '../types';
import { X, Sliders, RefreshCw, Shirt, Sparkles, ArrowRight, Slash, Plus } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D121F]/95 w-full max-w-xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90vh] backdrop-blur-2xl text-slate-100">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              <Sliders className="w-4 h-4 text-cyan-400" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm">
              Live Outfit Studio — {outfit.name}
            </h3>
            <DemoBadge label="Realtime Engine" variant="subtle" size="sm" />
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-100 cursor-pointer transition-colors border border-transparent hover:border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Outfit Snapshot */}
        <div className="p-4 bg-slate-950/40 border-b border-white/10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-white/10">
            <img src={outfit.top.image || outfit.shoes.image} alt="Preview" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-100">{outfit.name}</span>
              <span className="text-xs font-extrabold text-cyan-400 font-mono">₹{outfit.estimated_budget.toLocaleString()}</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {outfit.top.name} {outfit.bottom ? `+ ${outfit.bottom.name}` : '(One-Piece)'} + {outfit.shoes.name}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 bg-slate-900/40 px-6 pt-2">
          <button
            onClick={() => setActiveTab('swap')}
            className={`pb-2.5 px-3 text-xs font-semibold cursor-pointer border-b-2 transition-all ${
              activeTab === 'swap' ? 'border-cyan-400 text-cyan-300 shadow-[0_4px_12px_rgba(6,182,212,0.2)]' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Swap Garments
          </button>
          <button
            onClick={() => setActiveTab('vibe')}
            className={`pb-2.5 px-3 text-xs font-semibold cursor-pointer border-b-2 transition-all ${
              activeTab === 'vibe' ? 'border-cyan-400 text-cyan-300 shadow-[0_4px_12px_rgba(6,182,212,0.2)]' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Shift Formality & Vibe
          </button>
          <button
            onClick={() => setActiveTab('palette')}
            className={`pb-2.5 px-3 text-xs font-semibold cursor-pointer border-b-2 transition-all ${
              activeTab === 'palette' ? 'border-cyan-400 text-cyan-300 shadow-[0_4px_12px_rgba(6,182,212,0.2)]' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Color Palette Focus
          </button>
        </div>

        {/* Action Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'swap' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Replace an individual garment in this look while preserving overall color balance:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('change_top')}
                  className="p-3.5 rounded-2xl border border-white/10 hover:border-cyan-500/50 bg-slate-900/50 hover:bg-slate-900/90 text-left transition-all cursor-pointer group shadow-sm"
                >
                  <Shirt className="w-4 h-4 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-100 block group-hover:text-cyan-300">
                    Change Top
                  </span>
                  <span className="text-[10px] text-slate-400">Swap shirt / jacket / saree</span>
                </button>

                {outfit.bottom ? (
                  <>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => handleAction('change_bottom')}
                      className="p-3.5 rounded-2xl border border-white/10 hover:border-cyan-500/50 bg-slate-900/50 hover:bg-slate-900/90 text-left transition-all cursor-pointer group shadow-sm"
                    >
                      <RefreshCw className="w-4 h-4 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-slate-100 block group-hover:text-cyan-300">
                        Change Bottom
                      </span>
                      <span className="text-[10px] text-slate-400">Swap trousers / denim / skirt</span>
                    </button>

                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => handleAction('remove_bottom')}
                      className="p-3.5 rounded-2xl border border-white/10 hover:border-rose-500/50 bg-slate-900/50 hover:bg-slate-900/90 text-left transition-all cursor-pointer group shadow-sm"
                    >
                      <Slash className="w-4 h-4 text-rose-400 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-slate-100 block group-hover:text-rose-300">
                        Remove Bottom (One-Piece)
                      </span>
                      <span className="text-[10px] text-slate-400">Convert to one-piece drape</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleAction('add_bottom')}
                    className="p-3.5 rounded-2xl border border-white/10 hover:border-emerald-500/50 bg-slate-900/50 hover:bg-slate-900/90 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Plus className="w-4 h-4 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-slate-100 block group-hover:text-emerald-300">
                      Add Bottom Wear
                    </span>
                    <span className="text-[10px] text-slate-400">Pair trousers or skirt</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('change_shoes')}
                  className="p-3.5 rounded-2xl border border-white/10 hover:border-cyan-500/50 bg-slate-900/50 hover:bg-slate-900/90 text-left transition-all cursor-pointer group shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-100 block group-hover:text-cyan-300">
                    Change Shoes
                  </span>
                  <span className="text-[10px] text-slate-400">Swap sneakers / loafers / heels</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'vibe' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Shift the occasion tone without rebuilding the whole ensemble from scratch:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('make_more_casual')}
                  className="p-4 rounded-2xl border border-white/10 hover:border-cyan-500/50 bg-slate-900/50 hover:bg-slate-900/90 text-left transition-all cursor-pointer group shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 block">Make More Casual</span>
                  <span className="text-[11px] text-slate-400 mt-1 block leading-relaxed">
                    Swaps in comfortable relaxed layers and minimalist sneakers.
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleAction('make_more_formal')}
                  className="p-4 rounded-2xl border border-white/10 hover:border-cyan-500/50 bg-slate-900/50 hover:bg-slate-900/90 text-left transition-all cursor-pointer group shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 block">Make More Formal</span>
                  <span className="text-[11px] text-slate-400 mt-1 block leading-relaxed">
                    Introduces tailored cuts, crisp fabrics, and refined footwear.
                  </span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'palette' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Recenter the upper layer onto a specific harmonic tone:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Warm Beige', 'Deep Navy', 'Olive', 'Charcoal Black', 'Burgundy', 'Off-White'].map((col) => (
                  <button
                    key={col}
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleAction('apply_color', { color_name: col })}
                    className="py-2.5 px-3 rounded-xl border border-white/10 hover:border-cyan-500/50 text-xs font-semibold text-slate-300 bg-slate-900/60 hover:bg-slate-900/90 hover:text-cyan-300 transition-all text-left cursor-pointer"
                  >
                    Focus {col}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded-xl flex items-center justify-center gap-2 text-xs text-cyan-300">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
              <span>Updating look dynamically...</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-900/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer transition-all"
          >
            Done Customizing
          </button>
        </div>
      </div>
    </div>
  );
};
