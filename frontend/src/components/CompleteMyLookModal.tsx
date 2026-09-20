import React, { useState, useEffect } from 'react';
import { Product, Outfit, CompleteLookResponse } from '../types';
import { completeMyLookApi, getCatalogApi } from '../services/api';
import { X, Layers, Sparkles, Bookmark, BookmarkCheck, ArrowRight, RefreshCw, Shirt } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface CompleteMyLookModalProps {
  initialProductId?: string | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveOutfit: (outfit: Outfit) => void;
  savedOutfits: Outfit[];
}

export const CompleteMyLookModal: React.FC<CompleteMyLookModalProps> = ({
  initialProductId,
  isOpen,
  onClose,
  onSaveOutfit,
  savedOutfits,
}) => {
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProductId || 'top-m-001');
  const [result, setResult] = useState<CompleteLookResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      loadInitialCatalog();
    }
  }, [isOpen]);

  useEffect(() => {
    if (initialProductId) {
      setSelectedProductId(initialProductId);
      generateLooksForProduct(initialProductId);
    }
  }, [initialProductId]);

  const loadInitialCatalog = async () => {
    try {
      const items = await getCatalogApi();
      setCatalog(items);
      const targetId = initialProductId || items[0]?.id || 'top-m-001';
      setSelectedProductId(targetId);
      generateLooksForProduct(targetId);
    } catch (e) {
      console.error(e);
    }
  };

  const generateLooksForProduct = async (prodId: string) => {
    setIsLoading(true);
    try {
      const res = await completeMyLookApi(prodId);
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D121F]/95 w-full max-w-4xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92vh] backdrop-blur-2xl text-slate-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              <Layers className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm">
                Complete My Look Engine
              </h3>
              <p className="text-[11px] text-slate-400">
                Choose any hero garment; synthesize 3 complementary ensembles around it.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-100 cursor-pointer transition-colors border border-transparent hover:border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Garment Selector Carousel/Grid */}
        <div className="p-4 bg-slate-950/40 border-b border-white/10 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-mono">
            Select Hero Garment:
          </span>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {catalog.slice(0, 12).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedProductId(item.id);
                  generateLooksForProduct(item.id);
                }}
                className={`flex items-center gap-2 p-1.5 pr-3 rounded-xl border text-left shrink-0 transition-all cursor-pointer ${
                  selectedProductId === item.id
                    ? 'border-cyan-400 bg-cyan-950/40 text-cyan-200 ring-1 ring-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                    : 'border-white/10 bg-slate-900/50 hover:border-white/20 text-slate-300'
                }`}
              >
                <div className="w-9 h-9 rounded-lg overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-100 block truncate max-w-[120px]">
                    {item.name}
                  </span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold">₹{item.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Look Outputs (Look A, Look B, Look C) */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {isLoading ? (
            <div className="text-center py-16 space-y-3">
              <RefreshCw className="w-8 h-8 animate-spin text-cyan-400 mx-auto" />
              <p className="text-xs text-slate-400">Styling 3 custom ensembles around selected hero piece...</p>
            </div>
          ) : result && result.looks ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-100">
                    Hero Garment: {result.hero_item.name} ({result.hero_item.color})
                  </span>
                  <span className="text-xs text-slate-400 block mt-0.5 font-mono">
                    3 distinct silhouettes generated:
                  </span>
                </div>
                <DemoBadge label="Curated Outfits" variant="subtle" size="sm" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {result.looks.map((look) => {
                  const outfitObj: Outfit = {
                    id: look.id,
                    name: look.name,
                    style: look.style,
                    occasion: look.occasion,
                    color_palette: [
                      { name: look.top.color, hex: look.top.hex },
                      look.bottom
                        ? { name: look.bottom.color, hex: look.bottom.hex }
                        : { name: 'One-Piece Drape', hex: '#0D121F' },
                      { name: look.shoes.color, hex: look.shoes.hex },
                    ],
                    top: look.top,
                    bottom: look.bottom,
                    shoes: look.shoes,
                    accessory: look.accessory,
                    estimated_budget: look.estimated_budget,
                    is_within_budget: true,
                    budget_status_message: 'Complete Look',
                    ai_recommendation_score: look.ai_recommendation_score,
                    score_breakdown: {
                      overall_score: look.ai_recommendation_score,
                      style_compatibility: 92,
                      occasion_compatibility: 94,
                      color_compatibility: 90,
                      budget_compatibility: 95,
                      fit_compatibility: 91,
                      notice: 'Complete Look Match',
                    },
                    why_this_works: look.why_this_works,
                    image: look.top.image,
                    demo: true,
                  };

                  const isSaved = savedOutfits.some((s) => s.id === look.id || s.name === look.name);

                  return (
                    <div
                      key={look.id}
                      className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 flex flex-col justify-between hover:border-cyan-500/40 hover:bg-slate-900/80 transition-all group shadow-sm"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-100">{look.name}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-mono">
                            {look.ai_recommendation_score}% Match
                          </span>
                        </div>

                        {/* Visual Swatch Row */}
                        <div className="flex gap-2">
                          <div className="w-1/3 aspect-square rounded-xl overflow-hidden bg-slate-950 border border-white/10">
                            <img src={look.top.image} alt={look.top.name} className="w-full h-full object-cover" />
                          </div>
                          {look.bottom && (
                            <div className="w-1/3 aspect-square rounded-xl overflow-hidden bg-slate-950 border border-white/10">
                              <img src={look.bottom.image} alt={look.bottom.name} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className={`${look.bottom ? 'w-1/3' : 'w-2/3'} aspect-square rounded-xl overflow-hidden bg-slate-950 border border-white/10`}>
                            <img src={look.shoes.image} alt={look.shoes.name} className="w-full h-full object-cover" />
                          </div>
                        </div>

                        {/* Garment details */}
                        <div className="space-y-1.5 text-[11px]">
                          <div className="p-2 rounded-xl bg-slate-950/60 border border-white/5 flex items-center justify-between">
                            <span className="text-slate-400 font-mono">{look.bottom ? 'Top:' : 'Ensemble:'}</span>
                            <span className="font-medium text-slate-200 text-right truncate max-w-[140px]">
                              {look.top.name}
                            </span>
                          </div>
                          {look.bottom ? (
                            <div className="p-2 rounded-xl bg-slate-950/60 border border-white/5 flex items-center justify-between">
                              <span className="text-slate-400 font-mono">Bottom:</span>
                              <span className="font-medium text-slate-200 text-right truncate max-w-[140px]">
                                {look.bottom.name}
                              </span>
                            </div>
                          ) : (
                            <div className="p-2 rounded-xl bg-slate-950/60 border border-white/5 flex items-center justify-between">
                              <span className="text-slate-400 font-mono">Silhouette:</span>
                              <span className="font-medium text-cyan-400 text-right truncate max-w-[140px]">
                                Full-Length Drape
                              </span>
                            </div>
                          )}
                          <div className="p-2 rounded-xl bg-slate-950/60 border border-white/5 flex items-center justify-between">
                            <span className="text-slate-400 font-mono">Shoes:</span>
                            <span className="font-medium text-slate-200 text-right truncate max-w-[140px]">
                              {look.shoes.name}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                          <span className="text-slate-400 font-mono">Total Look:</span>
                          <span className="font-extrabold text-cyan-400 font-mono">₹{look.estimated_budget.toLocaleString()}</span>
                        </div>

                        <p className="text-[11px] text-slate-400 leading-relaxed italic">
                          {look.why_this_works}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSaveOutfit(outfitObj)}
                        className={`w-full mt-3 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          isSaved
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-3.5 h-3.5" />
                            <span>Saved to My Looks</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" />
                            <span>Save This Look</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-900/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-bold cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
