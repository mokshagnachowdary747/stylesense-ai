import React, { useState } from 'react';
import { Outfit } from '../types';
import { Bookmark, BookmarkCheck, Sliders, RefreshCw, ChevronDown, ChevronUp, Sparkles, Layers, Info } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface OutfitCardProps {
  outfit: Outfit;
  isSaved: boolean;
  onSaveToggle: (outfit: Outfit) => void;
  onCustomize: (outfit: Outfit) => void;
  onTryAnother: (outfit: Outfit) => void;
  onCompleteMyLook: (productId: string) => void;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({
  outfit,
  isSaved,
  onSaveToggle,
  onCustomize,
  onTryAnother,
  onCompleteMyLook,
}) => {
  const [showScoreBreakdown, setShowScoreBreakdown] = useState(false);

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
  } = outfit;

  const items = [
    { label: 'Top', item: top },
    { label: 'Bottom', item: bottom },
    { label: 'Footwear', item: shoes },
    ...(accessory ? [{ label: 'Accessory', item: accessory }] : []),
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#EBE7E0] shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
      {/* Top Banner Image & Metadata */}
      <div className="relative aspect-16/10 sm:aspect-16/9 bg-neutral-100 overflow-hidden">
        <img
          src={top.image || shoes.image}
          alt={name}
          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-semibold tracking-wide">
              {name}
            </span>
            <DemoBadge label="Demo Look" variant="subtle" size="sm" />
          </div>

          <button
            onClick={() => onSaveToggle(outfit)}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#C5A880] text-white shadow-sm'
                : 'bg-white/80 hover:bg-white text-neutral-800'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save this look'}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        {/* Bottom Image Overlay Details */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-200">
              <span>{style}</span>
              <span>•</span>
              <span>{occasion}</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              {color_palette.map((c, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full border border-white/60 shadow-xs"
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
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/95 text-[#1A1918] text-xs font-bold shadow-md cursor-pointer hover:bg-white"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>{ai_recommendation_score}% AI Match</span>
              {showScoreBreakdown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Score Breakdown */}
      {showScoreBreakdown && score_breakdown && (
        <div className="p-4 bg-[#FAF8F5] border-b border-neutral-200 text-xs space-y-2.5 animate-fadeIn">
          <div className="flex items-center justify-between font-semibold text-neutral-800">
            <span>AI Style Synergy Breakdown</span>
            <span className="text-[11px] text-neutral-400 font-normal">0–100% Normalized</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-neutral-600">
              <span>Style Compatibility</span>
              <span className="font-semibold">{score_breakdown.style_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#1A1918] rounded-full" style={{ width: `${score_breakdown.style_compatibility}%` }} />
            </div>

            <div className="flex justify-between text-neutral-600">
              <span>Color Harmony</span>
              <span className="font-semibold">{score_breakdown.color_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#C5A880] rounded-full" style={{ width: `${score_breakdown.color_compatibility}%` }} />
            </div>

            <div className="flex justify-between text-neutral-600">
              <span>Occasion Fit</span>
              <span className="font-semibold">{score_breakdown.occasion_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#1A1918] rounded-full" style={{ width: `${score_breakdown.occasion_compatibility}%` }} />
            </div>

            <div className="flex justify-between text-neutral-600">
              <span>Budget Alignment</span>
              <span className="font-semibold">{score_breakdown.budget_compatibility}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${score_breakdown.budget_compatibility}%` }} />
            </div>
          </div>

          <p className="text-[10px] text-neutral-400 italic pt-1">
            *This is an AI-generated compatibility score and not an objective measurement.
          </p>
        </div>
      )}

      {/* Itemized Clothing Elements */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-400 pb-1 border-b border-neutral-100">
            <span>Ensemble Components</span>
            <span>Reference Price</span>
          </div>

          <div className="space-y-2.5">
            {items.map(({ label, item }, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-neutral-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-neutral-800">{item.name}</span>
                      <DemoBadge label="Demo" variant="outline" size="sm" />
                    </div>
                    <p className="text-[11px] text-neutral-400">
                      {label} • {item.color} • {item.fit}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-neutral-900">
                    ₹{item.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => onCompleteMyLook(item.id)}
                    className="opacity-0 group-hover:opacity-100 text-[10px] text-[#C5A880] hover:underline font-semibold flex items-center gap-0.5 transition-opacity"
                    title="Build looks around this item"
                  >
                    <Layers className="w-3 h-3" />
                    <span>Focus</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Budget Total Summary */}
          <div className="mt-3 pt-3 border-t border-neutral-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-neutral-700 block">
                Estimated Total
              </span>
              <span className={`text-[11px] font-medium ${is_within_budget ? 'text-emerald-700' : 'text-amber-700'}`}>
                {is_within_budget ? '✓ Within Your Budget' : '• Closest Alternative'}
              </span>
            </div>
            <div className="text-right">
              <span className="text-base font-extrabold text-neutral-900">
                ₹{estimated_budget.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Editorial Rationale */}
          <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EBE7E0] text-xs text-neutral-600 leading-relaxed">
            <span className="font-semibold text-neutral-800 block mb-0.5">Why this works:</span>
            {why_this_works}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-neutral-100 flex items-center gap-2">
          <button
            onClick={() => onCustomize(outfit)}
            className="flex-1 py-2.5 px-3 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-neutral-800 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Customize</span>
          </button>

          <button
            onClick={() => onTryAnother(outfit)}
            className="flex-1 py-2.5 px-3 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-neutral-800 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Try Variation</span>
          </button>

          <button
            onClick={() => onSaveToggle(outfit)}
            className={`py-2.5 px-3.5 rounded-xl text-xs font-medium flex items-center justify-center transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#C5A880] text-white'
                : 'bg-[#1A1918] text-white hover:bg-neutral-800'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};
