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
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0D121F]/95 shadow-[0_0_50px_rgba(0,0,0,0.9)] border-l border-white/10 flex flex-col backdrop-blur-2xl text-slate-100">
          {/* Header */}
          <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.3)]">
                <Bookmark className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-100 text-base">
                  My Saved Looks
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  {savedOutfits.length} ensemble{savedOutfits.length === 1 ? '' : 's'} stored locally
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-100 cursor-pointer transition-colors border border-transparent hover:border-white/10"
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
                  className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 space-y-3 relative group hover:border-cyan-500/50 hover:bg-slate-900/80 transition-all shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-slate-100 block">
                        {outfit.name}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {outfit.style} • {outfit.occasion}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(outfit.id)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Remove look"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Garments Preview */}
                  <div className="flex items-center gap-2 overflow-x-auto py-1">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                      <img src={outfit.top.image} alt={outfit.top.name} className="w-full h-full object-cover" />
                    </div>
                    {outfit.bottom && (
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                        <img src={outfit.bottom.image} alt={outfit.bottom.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                      <img src={outfit.shoes.image} alt={outfit.shoes.name} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2.5 border-t border-white/10">
                    <span className="font-extrabold text-cyan-400 font-mono">
                      ₹{outfit.estimated_budget.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onCustomize(outfit);
                        onClose();
                      }}
                      className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer text-[11px] transition-colors"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Customize</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-24 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center mx-auto text-slate-600">
                  <Bookmark className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-semibold text-slate-300">No saved looks yet</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Click 'Save' on any outfit recommendation card to bookmark your favorite ensembles here.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          {savedOutfits.length > 0 && (
            <div className="p-4 border-t border-white/10 bg-slate-900/60 flex items-center justify-between">
              <button
                onClick={onClearAll}
                className="text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              >
                Clear all
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer transition-all"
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
