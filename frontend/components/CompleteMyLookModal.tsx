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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-4xl rounded-3xl border border-[#EBE7E0] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#1A1918] text-white flex items-center justify-center">
              <Layers className="w-4 h-4 text-[#C5A880]" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 text-sm">
                Complete My Look Engine
              </h3>
              <p className="text-[11px] text-neutral-500">
                Choose any single demo garment; generate 3 versatile looks around it.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-200 text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Garment Selector Carousel/Grid */}
        <div className="p-4 bg-neutral-50 border-b border-neutral-200 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
            Select Hero Garment from Demo Catalog:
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
                    ? 'border-[#1A1918] bg-white shadow-xs'
                    : 'border-neutral-200 bg-white/60 hover:bg-white text-neutral-600'
                }`}
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden bg-neutral-200 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-800 block truncate max-w-[120px]">
                    {item.name}
                  </span>
                  <span className="text-[10px] text-neutral-400">₹{item.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Look Outputs (Look A, Look B, Look C) */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {isLoading ? (
            <div className="text-center py-16 space-y-3">
              <RefreshCw className="w-8 h-8 animate-spin text-[#C5A880] mx-auto" />
              <p className="text-xs text-neutral-500">Styling 3 custom ensembles around selected hero piece...</p>
            </div>
          ) : result && result.looks ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-neutral-800">
                    Hero Garment: {result.hero_item.name} ({result.hero_item.color})
                  </span>
                  <span className="text-xs text-neutral-400 block mt-0.5">
                    3 distinct silhouettes generated:
                  </span>
                </div>
                <DemoBadge label="Demo Products" variant="subtle" size="sm" />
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
                      { name: look.bottom.color, hex: look.bottom.hex },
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
                      budget_compatibility: 89,
                      fit_compatibility: 91,
                      notice: 'AI Match',
                    },
                    why_this_works: look.why_this_works,
                    image: look.top.image,
                    demo: true,
                  };

                  const isSaved = savedOutfits.some((s) => s.id === look.id || s.name === look.name);

                  return (
                    <div
                      key={look.id}
                      className="rounded-2xl border border-neutral-200 bg-[#FAF8F5] p-4 flex flex-col justify-between space-y-4 hover:shadow-xs transition-shadow"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-neutral-900">{look.name}</span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-neutral-200 text-[#C5A880]">
                            {look.style}
                          </span>
                        </div>

                        {/* Items Stack */}
                        <div className="space-y-2 text-xs">
                          <div className="p-2 rounded-xl bg-white border border-neutral-200/80 flex items-center justify-between">
                            <span className="text-neutral-500">Top:</span>
                            <span className="font-medium text-neutral-800 text-right truncate max-w-[140px]">
                              {look.top.name}
                            </span>
                          </div>
                          <div className="p-2 rounded-xl bg-white border border-neutral-200/80 flex items-center justify-between">
                            <span className="text-neutral-500">Bottom:</span>
                            <span className="font-medium text-neutral-800 text-right truncate max-w-[140px]">
                              {look.bottom.name}
                            </span>
                          </div>
                          <div className="p-2 rounded-xl bg-white border border-neutral-200/80 flex items-center justify-between">
                            <span className="text-neutral-500">Shoes:</span>
                            <span className="font-medium text-neutral-800 text-right truncate max-w-[140px]">
                              {look.shoes.name}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-neutral-200 text-xs">
                          <span className="text-neutral-500">Total Look:</span>
                          <span className="font-bold text-neutral-900">₹{look.estimated_budget.toLocaleString()}</span>
                        </div>

                        <p className="text-[11px] text-neutral-500 leading-relaxed italic">
                          {look.why_this_works}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSaveOutfit(outfitObj)}
                        className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#C5A880] text-white'
                            : 'bg-[#1A1918] text-white hover:bg-neutral-800'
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
        <div className="p-4 border-t border-neutral-200 bg-[#FAF8F5] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#1A1918] text-white text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
