import React, { useState, useEffect } from 'react';
import { Outfit, Product } from '../types';
import {
  Bookmark,
  BookmarkCheck,
  Sliders,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Layers,
  ExternalLink,
  ShoppingBag,
  Wand2,
  Bot,
  TrendingDown,
  Crown,
  Loader2
} from 'lucide-react';
import { DemoBadge } from './DemoBadge';
import { StoreCompareModal } from './StoreCompareModal';
import { getSaveVsSplurgeApi } from '../services/api';

interface OutfitCardProps {
  outfit: Outfit;
  isSaved: boolean;
  onSaveToggle: (outfit: Outfit) => void;
  onCustomize: (outfit: Outfit) => void;
  onTryAnother: (outfit: Outfit) => void;
  onCompleteMyLook: (productId: string) => void;
  onOpenVisualStyler?: (outfit: Outfit) => void;
  onOpenChat?: (outfit: Outfit) => void;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({
  outfit,
  isSaved,
  onSaveToggle,
  onCustomize,
  onTryAnother,
  onCompleteMyLook,
  onOpenVisualStyler,
  onOpenChat,
}) => {
  const [activeOutfit, setActiveOutfit] = useState<Outfit>(outfit);
  const [activeTier, setActiveTier] = useState<'curated' | 'dupe' | 'splurge'>(outfit.tier || 'curated');
  const [tierCache, setTierCache] = useState<Record<string, Outfit>>({ [outfit.tier || 'curated']: outfit });
  const [isLoadingTier, setIsLoadingTier] = useState(false);
  const [showScoreBreakdown, setShowScoreBreakdown] = useState(false);
  const [compareProduct, setCompareProduct] = useState<Product | null>(null);

  useEffect(() => {
    setActiveOutfit(outfit);
    setActiveTier(outfit.tier || 'curated');
    setTierCache((prev) => ({ ...prev, [outfit.tier || 'curated']: outfit }));
  }, [outfit]);

  const handleSwitchTier = async (tier: 'curated' | 'dupe' | 'splurge') => {
    if (tier === activeTier) return;
    if (tierCache[tier]) {
      setActiveTier(tier);
      setActiveOutfit(tierCache[tier]);
      return;
    }

    setIsLoadingTier(true);
    try {
      const baseLook = tierCache['curated'] || activeOutfit;
      const res = await getSaveVsSplurgeApi(baseLook);
      const newCache = {
        curated: res.curated,
        dupe: res.save_dupe,
        splurge: res.splurge,
      };
      setTierCache(newCache);
      setActiveTier(tier);
      if (tier === 'dupe') setActiveOutfit(res.save_dupe);
      else if (tier === 'splurge') setActiveOutfit(res.splurge);
      else setActiveOutfit(res.curated);
    } catch (e) {
      console.error('Failed to load dupe/splurge tier:', e);
    } finally {
      setIsLoadingTier(false);
    }
  };

  const {
    name,
    style,
    occasion,
    color_palette,
    top,
    bottom,
    shoes,
    accessory,
    estimated_budget,
    is_within_budget,
    ai_recommendation_score,
    score_breakdown,
    why_this_works,
  } = activeOutfit;

  const isOnePiece = Boolean(
    activeOutfit.is_one_piece || !bottom || (top && ['dresses', 'sarees'].includes(top.category.toLowerCase()))
  );

  const topLabel = isOnePiece
    ? (top.category.toLowerCase() === 'sarees' ? 'Saree Ensemble' : 'One-Piece Dress')
    : 'Top';

  const items = [
    ...(top ? [{ label: topLabel, item: top }] : []),
    ...(!isOnePiece && bottom ? [{ label: 'Bottom', item: bottom }] : []),
    ...(shoes ? [{ label: 'Footwear', item: shoes }] : []),
    ...(accessory ? [{ label: 'Accessory', item: accessory }] : []),
  ];

  return (
    <div className="bg-[#0D121F]/85 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all overflow-hidden flex flex-col">
      {/* Top Banner Image & Metadata */}
      <div className="relative aspect-16/10 sm:aspect-16/9 bg-slate-950 overflow-hidden">
        <img
          src={top?.image || shoes?.image || ''}
          alt={name}
          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105 opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-black/80 border border-white/15 backdrop-blur-md text-white text-xs font-semibold tracking-wide">
              {name}
            </span>
            {activeOutfit.store_badge && (
              <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 backdrop-blur-md text-cyan-300 text-xs font-mono font-semibold tracking-wide border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                {activeOutfit.store_badge}
              </span>
            )}
            {activeOutfit.dupe_badge ? (
              <span className="px-2.5 py-1 rounded-full bg-emerald-950/90 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                {activeOutfit.dupe_badge}
              </span>
            ) : (
              <DemoBadge label="CURATED LOOK" variant="gold" size="sm" />
            )}
          </div>

          <button
            onClick={() => onSaveToggle(activeOutfit)}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer ${
              isSaved
                ? 'bg-cyan-400 text-black shadow-[0_0_15px_rgba(6,182,212,0.7)]'
                : 'bg-black/60 hover:bg-black/90 text-slate-300 hover:text-white border border-white/15'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save this look'}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        {/* Bottom Image Overlay Details */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span>{style}</span>
              <span className="text-cyan-500">•</span>
              <span>{occasion}</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              {color_palette.map((c, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full border border-white/30 shadow-xs"
                  style={{ backgroundColor: c.hex }}
                  title={`${c.name} (${c.hex})`}
                />
              ))}
            </div>
          </div>

          {/* AI Match Score Badge */}
          <div className="text-right">
            <button
              type="button"
              onClick={() => setShowScoreBreakdown(!showScoreBreakdown)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)] cursor-pointer hover:bg-slate-800 transition-all backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
              <span>{ai_recommendation_score}% SYNERGY</span>
              {showScoreBreakdown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Score Breakdown */}
      {showScoreBreakdown && score_breakdown && (
        <div className="p-4 bg-slate-950/90 border-b border-white/10 text-xs space-y-2.5 animate-fadeIn backdrop-blur-md">
          <div className="flex items-center justify-between font-mono font-semibold text-slate-200">
            <span>NEURAL HARMONY MATRIX</span>
            <span className="text-[11px] text-cyan-400 font-normal">0–100% Calibrated</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-slate-400 font-mono text-[11px]">
              <span>Style Compatibility</span>
              <span className="text-white font-bold">{score_breakdown.style_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{ width: `${score_breakdown.style_compatibility}%` }} />
            </div>

            <div className="flex justify-between text-slate-400 font-mono text-[11px]">
              <span>Color Harmony</span>
              <span className="text-white font-bold">{score_breakdown.color_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-violet-400 rounded-full shadow-[0_0_8px_rgba(139,92,246,0.6)]" style={{ width: `${score_breakdown.color_compatibility}%` }} />
            </div>

            <div className="flex justify-between text-slate-400 font-mono text-[11px]">
              <span>Occasion Fit</span>
              <span className="text-white font-bold">{score_breakdown.occasion_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-400 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" style={{ width: `${score_breakdown.occasion_compatibility}%` }} />
            </div>

            <div className="flex justify-between text-slate-400 font-mono text-[11px]">
              <span>Budget Calibration</span>
              <span className="text-white font-bold">{score_breakdown.budget_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]" style={{ width: `${score_breakdown.budget_compatibility}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* Save vs Splurge 3-Way Selector Bar */}
      <div className="px-5 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 rounded-2xl bg-slate-950/70 border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleSwitchTier('dupe')}
              disabled={isLoadingTier}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTier === 'dupe'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <TrendingDown className="w-3.5 h-3.5" />
              <span>💰 Dupe</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTier('curated')}
              disabled={isLoadingTier}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTier === 'curated'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <span>⚡ Curated</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTier('splurge')}
              disabled={isLoadingTier}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTier === 'splurge'
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>✨ Luxe</span>
            </button>
          </div>

          <div className="flex items-center justify-end">
            {isLoadingTier ? (
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono pr-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Sourcing Tier...</span>
              </div>
            ) : activeTier === 'dupe' && activeOutfit.savings_amount ? (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono text-[11px] font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                Save ₹{activeOutfit.savings_amount.toLocaleString()} ({activeOutfit.savings_percent}% OFF)
              </span>
            ) : activeTier === 'splurge' ? (
              <span className="px-2.5 py-1 rounded-lg bg-amber-950/80 border border-amber-500/40 text-amber-300 font-mono text-[11px] font-bold shadow-[0_0_10px_rgba(245,158,11,0.3)]">
                Haute Heritage Tier
              </span>
            ) : (
              <span className="text-[11px] font-mono text-slate-400 pr-2">
                Balanced Value Look
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Itemized Clothing Elements */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          {activeOutfit.store_badge && (
            <div className="flex items-center gap-2">
              <div className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-white/10 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                  <span>{activeOutfit.store_badge}</span>
                </span>
                <span className="text-[10px] font-mono text-cyan-400 font-bold bg-slate-950 px-2 py-0.5 rounded-md border border-white/10">
                  Verified
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider text-slate-400 pb-1 border-b border-white/10">
            <span>Ensemble Components</span>
            <span>Price & Stores</span>
          </div>

          <div className="space-y-2.5">
            {items.map(({ label, item }, idx) => {
              const primaryStore = item.store || 'Myntra';
              const sLow = primaryStore.toLowerCase();
              const storeColor = sLow === 'flipkart' ? '#2874F0' : (sLow === 'ajio' ? '#2C4152' : (sLow === 'tatacliq' ? '#8B5CF6' : '#FF3F6C'));
              return (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-2xl bg-slate-900/40 hover:bg-slate-800/60 transition-all border border-white/5 hover:border-cyan-500/30 gap-2 group backdrop-blur-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-white">{item.name}</span>
                        {item.brand && (
                          <span className="text-[10px] font-semibold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded border border-white/5">
                            {item.brand}
                          </span>
                        )}
                        <span
                          className="px-1.5 py-0.5 rounded text-[10px] font-bold text-white tracking-wide shadow-xs"
                          style={{ backgroundColor: storeColor }}
                        >
                          {primaryStore}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 shadow-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Live Stock</span>
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {label} • {item.color} • {item.fit} Fit
                        {item.discount && (
                          <span className="text-emerald-400 font-semibold ml-1.5">
                            {item.discount}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Store Actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-2 pt-1 sm:pt-0 border-t sm:border-t-0 border-white/10">
                    <span className="text-xs font-mono font-bold text-cyan-300">
                      ₹{item.price.toLocaleString()}
                    </span>

                    <button
                      type="button"
                      onClick={() => setCompareProduct(item)}
                      className="px-2 py-1 rounded-lg border border-white/15 hover:border-cyan-500/40 text-[10px] font-semibold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-700 flex items-center gap-1 transition-all cursor-pointer shadow-xs"
                      title="Compare price on Myntra, Flipkart, Ajio & Tata CLiQ"
                    >
                      <ShoppingBag className="w-3 h-3 text-cyan-400" />
                      <span>Compare</span>
                    </button>

                    {item.store_url && (
                      <a
                        href={item.store_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 text-[10px] font-bold flex items-center gap-1 transition-all shadow-xs cursor-pointer"
                        title={`Buy on ${primaryStore}`}
                      >
                        <span>Buy</span>
                        <ExternalLink className="w-2.5 h-2.5 text-slate-950" />
                      </a>
                    )}

                    <button
                      onClick={() => onCompleteMyLook(item.id)}
                      className="opacity-0 group-hover:opacity-100 text-[10px] text-cyan-400 hover:underline font-semibold flex items-center gap-0.5 transition-opacity cursor-pointer"
                      title="Build looks around this item"
                    >
                      <Layers className="w-3 h-3" />
                      <span>Focus</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Budget Total Summary */}
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-semibold text-slate-300 block">
                Estimated Ensemble Total
              </span>
              <span className={`text-[11px] font-mono ${is_within_budget ? 'text-emerald-400' : 'text-amber-400'}`}>
                {is_within_budget ? '✓ Within Target Budget' : '• Optimized Calibration'}
              </span>
            </div>
            <div className="text-right">
              <span className="text-base font-mono font-extrabold text-white">
                ₹{estimated_budget.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Editorial Rationale */}
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 text-xs text-slate-300 leading-relaxed">
            <span className="font-bold text-white block mb-0.5 font-mono text-[11px] text-cyan-400">WHY THIS WORKS:</span>
            {why_this_works}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-white/10 space-y-2">
          {/* Flagship AI & Visual Styler Row */}
          <div className="grid grid-cols-2 gap-2">
            {onOpenVisualStyler && (
              <button
                type="button"
                onClick={() => onOpenVisualStyler(activeOutfit)}
                className="py-2.5 px-3 rounded-xl border border-cyan-500/40 hover:border-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 hover:text-cyan-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] cursor-pointer"
                title="Open 3D Mannequin Visual Styler with ambient lighting"
              >
                <Wand2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Visual Styler</span>
              </button>
            )}

            {onOpenChat && (
              <button
                type="button"
                onClick={() => onOpenChat(activeOutfit)}
                className="py-2.5 px-3 rounded-xl border border-violet-500/40 hover:border-violet-300 bg-violet-950/40 hover:bg-violet-900/60 text-violet-300 hover:text-violet-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(139,92,246,0.15)] cursor-pointer"
                title="Chat with AI Stylist Co-Pilot about this look"
              >
                <Bot className="w-3.5 h-3.5 text-violet-400" />
                <span>AI Stylist</span>
              </button>
            )}
          </div>

          {/* Standard Controls Row */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onCustomize(activeOutfit)}
              className="flex-1 py-2 px-2.5 rounded-xl border border-white/15 hover:border-cyan-500/40 bg-slate-900/50 hover:bg-slate-800 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Customize</span>
            </button>

            <button
              onClick={() => onTryAnother(activeOutfit)}
              className="flex-1 py-2 px-2.5 rounded-xl border border-white/15 hover:border-cyan-500/40 bg-slate-900/50 hover:bg-slate-800 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Variation</span>
            </button>

            <button
              onClick={() => onSaveToggle(activeOutfit)}
              className={`py-2 px-3.5 rounded-xl text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                isSaved
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.6)]'
                  : 'bg-slate-800 hover:bg-slate-700 text-white border border-white/10'
              }`}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Store Price Comparison Modal */}
      <StoreCompareModal
        isOpen={!!compareProduct}
        onClose={() => setCompareProduct(null)}
        product={compareProduct}
      />
    </div>
  );
};
