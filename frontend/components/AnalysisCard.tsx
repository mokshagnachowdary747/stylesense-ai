import React from 'react';
import { PhotoAnalysis } from '../types';
import { Sparkles, Palette, User, Shirt, Check, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface AnalysisCardProps {
  analysis: PhotoAnalysis;
  onGenderChange: (newGender: 'men' | 'women' | 'unisex') => void;
  onProceed: () => void;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({
  analysis,
  onGenderChange,
  onProceed,
}) => {
  const {
    gender_presentation,
    complexion_undertone,
    undertone_description,
    visible_clothing,
    styling_recommendations,
    color_palette,
    disclaimer,
  } = analysis;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#EBE7E0] shadow-sm space-y-8">
      {/* Header */}
      <div className="text-center">
        <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">Step 2 of 3</span>
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#1A1918] mt-1 font-semibold">
          AI Style & Color Analysis
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-lg mx-auto">
          Based on your photo's visual characteristics, we have formulated these personalized styling and color harmony suggestions.
        </p>
      </div>

      {/* Identified Profile Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Identified Styling & Gender Presentation */}
        <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE7E0] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#C5A880]" />
              Identified Styling Focus
            </span>
            <DemoBadge label="AI Inferred" variant="subtle" size="sm" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-neutral-900 capitalize">
              {gender_presentation === 'men'
                ? "Men's Styling Focus"
                : gender_presentation === 'women'
                ? "Women's Styling Focus"
                : "Unisex Styling Focus"}
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              Targeted silhouette cuts and proportion balance.
            </p>
          </div>

          {/* User Gender Override Switch */}
          <div className="pt-2 border-t border-neutral-200/80">
            <span className="text-[11px] font-medium text-neutral-400 block mb-1.5">
              Not what you wanted? Tap to switch collection:
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-xl border border-neutral-200">
              <button
                type="button"
                onClick={() => onGenderChange('men')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  gender_presentation === 'men'
                    ? 'bg-[#1A1918] text-white shadow-xs'
                    : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                Men's
              </button>
              <button
                type="button"
                onClick={() => onGenderChange('women')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  gender_presentation === 'women'
                    ? 'bg-[#1A1918] text-white shadow-xs'
                    : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                Women's
              </button>
              <button
                type="button"
                onClick={() => onGenderChange('unisex')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  gender_presentation === 'unisex'
                    ? 'bg-[#1A1918] text-white shadow-xs'
                    : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                Unisex
              </button>
            </div>
          </div>
        </div>

        {/* Identified Complexion Undertone */}
        <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EBE7E0] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#C5A880]" />
              Complexion & Undertone
            </span>
            <span className="text-[11px] font-medium text-[#C5A880]">Color Harmony</span>
          </div>

          <div>
            <h3 className="text-lg font-bold text-neutral-900">
              {complexion_undertone}
            </h3>
            <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
              {undertone_description}
            </p>
          </div>

          <div className="pt-2 border-t border-neutral-200/80 flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border border-neutral-300" style={{ backgroundColor: color_palette?.recommended?.[0]?.hex || '#C5A880' }} />
            <span className="text-xs text-neutral-500">
              Lead Tone: <strong>{color_palette?.recommended?.[0]?.name || 'Warm Tone'}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Suggested 4-Tier Color Palette */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="font-editorial text-lg text-neutral-900 font-semibold flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#C5A880]" />
            Your Tailored 4-Tier Color Palette
          </h3>
          <span className="text-xs text-neutral-400">Optional Fashion Suggestions</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Recommended */}
          <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EBE7E0] space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">
              Recommended
            </span>
            <div className="space-y-1.5">
              {color_palette.recommended.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-black/10 shrink-0" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-neutral-700 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Neutrals */}
          <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EBE7E0] space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 block">
              Neutrals
            </span>
            <div className="space-y-1.5">
              {color_palette.neutrals.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-black/10 shrink-0" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-neutral-700 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Accents */}
          <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EBE7E0] space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#B3956D] block">
              Accents
            </span>
            <div className="space-y-1.5">
              {color_palette.accents.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-black/10 shrink-0" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-neutral-700 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experiment */}
          <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EBE7E0] space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 block">
              Experiment
            </span>
            <div className="space-y-1.5">
              {color_palette.experiment.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-black/10 shrink-0" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-neutral-700 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Flattering Silhouettes & Visible Garment Note */}
      <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
          <Shirt className="w-3.5 h-3.5 text-[#C5A880]" />
          Silhouettes & Styling Guidance
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-600">
          <div>
            <span className="font-semibold text-neutral-800 block mb-1">Recommended Silhouettes:</span>
            <ul className="space-y-1 list-disc list-inside text-neutral-600">
              {styling_recommendations.flattering_silhouettes.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="font-semibold text-neutral-800 block mb-1">Necklines & Fabrics:</span>
            <p className="text-neutral-600">{styling_recommendations.neckline_guidance}</p>
            <p className="mt-1 text-neutral-500">
              Best fabrics: {styling_recommendations.recommended_fabrics.join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* Respectful Style Disclaimer */}
      <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EBE7E0] flex items-center gap-3 text-xs text-neutral-600">
        <Sparkles className="w-4 h-4 text-[#C5A880] shrink-0" />
        <p className="italic">
          "{disclaimer}"
        </p>
      </div>

      {/* CTA Button */}
      <button
        onClick={onProceed}
        className="w-full py-4 rounded-2xl bg-[#1A1918] hover:bg-neutral-800 text-white font-medium text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
      >
        <span>Continue to Preferences & Budget</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
