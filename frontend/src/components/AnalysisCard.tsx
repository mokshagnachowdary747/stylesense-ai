import React from 'react';
import { PhotoAnalysis } from '../types';
import { Sparkles, Palette, User, Shirt, ArrowRight } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface AnalysisCardProps {
  analysis: PhotoAnalysis;
  onGenderChange: (newGender: 'men' | 'women' | 'unisex') => void;
  onProceed: () => void;
  onPreferencesChange?: (prefs: { fit?: string }) => void;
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
    <div className="max-w-3xl mx-auto bg-[#0D121F]/85 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] space-y-8">
      {/* Header */}
      <div className="text-center">
        <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">
          STEP 02 // COLOR & STYLE HARMONY TELEMETRY
        </span>
        <h2 className="font-editorial text-2xl sm:text-3xl text-white mt-1 font-bold">
          AI Style & Color Harmony Telemetry
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-lg mx-auto">
          Visual complexion undertone frequency and curated style palettes calibrated for your wardrobe synthesis.
        </p>
      </div>

      {/* Identified Profile Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Identified Styling & Gender Presentation */}
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3 flex flex-col justify-between backdrop-blur-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                Target Collection
              </span>
              <DemoBadge label="DETECTED" variant="gold" size="sm" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white capitalize">
                {gender_presentation === 'men'
                  ? "Men's Focus"
                  : gender_presentation === 'women'
                  ? "Women's Focus"
                  : "Unisex Focus"}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Targeted silhouette cuts and proportion balance.
              </p>
            </div>
          </div>

          {/* User Gender Override Switch */}
          <div className="pt-2 border-t border-white/10">
            <span className="text-[11px] font-mono text-slate-400 block mb-1.5">
              Switch collection:
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-950 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => onGenderChange('men')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  gender_presentation === 'men'
                    ? 'bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Men's
              </button>
              <button
                type="button"
                onClick={() => onGenderChange('women')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  gender_presentation === 'women'
                    ? 'bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Women's
              </button>
              <button
                type="button"
                onClick={() => onGenderChange('unisex')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  gender_presentation === 'unisex'
                    ? 'bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Unisex
              </button>
            </div>
          </div>
        </div>

        {/* Identified Complexion Undertone */}
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3 flex flex-col justify-between backdrop-blur-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-cyan-400" />
                Skin Undertone
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">CHROMATIC</span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                {complexion_undertone}
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {undertone_description}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full border border-cyan-500/40 shadow-[0_0_8px_rgba(6,182,212,0.4)]"
              style={{ backgroundColor: color_palette?.recommended?.[0]?.hex || '#06B6D4' }}
            />
            <span className="text-xs text-slate-300 font-mono">
              Anchor: <strong className="text-cyan-300">{color_palette?.recommended?.[0]?.name || 'Warm Tone'}</strong>
            </span>
          </div>
        </div>

        {/* Detected Visible Clothing & Aesthetic Vibe */}
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3 flex flex-col justify-between backdrop-blur-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Shirt className="w-3.5 h-3.5 text-cyan-400" />
                Detected Style Vibe
              </span>
              <DemoBadge label="VISION AI" variant="subtle" size="sm" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                {visible_clothing?.current_vibe || 'Contemporary Aesthetic'}
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {visible_clothing?.detected_items?.length
                  ? `Observed garments: ${visible_clothing.detected_items.join(', ')}.`
                  : 'Harmonized with your personal aesthetic tone.'}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full border border-white/30 shadow-xs"
              style={{ backgroundColor: visible_clothing?.approximate_hex || '#4A5568' }}
            />
            <span className="text-xs text-slate-300 font-mono">
              Observed tone: <strong className="text-slate-200">{visible_clothing?.dominant_color || 'Neutral'}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Suggested 4-Tier Color Palette */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="font-editorial text-lg text-white font-bold flex items-center gap-2">
            <Palette className="w-4 h-4 text-cyan-400" />
            Tailored 4-Tier Chromatic Palette
          </h3>
          <span className="text-xs font-mono text-slate-400">CHROMATIC HARMONY</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Recommended */}
          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
              Recommended
            </span>
            <div className="space-y-1.5">
              {color_palette.recommended.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-xs" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-slate-300 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Neutrals */}
          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Neutrals
            </span>
            <div className="space-y-1.5">
              {color_palette.neutrals.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-xs" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-slate-300 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Accents */}
          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400 block">
              Accents
            </span>
            <div className="space-y-1.5">
              {color_palette.accents.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-xs" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-slate-300 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experiment */}
          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-violet-400 block">
              Experiment
            </span>
            <div className="space-y-1.5">
              {color_palette.experiment.slice(0, 4).map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-xs" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs text-slate-300 font-medium truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Alternative Palettes */}
      {analysis.alternative_palettes && analysis.alternative_palettes.length > 0 && (
        <div className="space-y-3 pt-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
            ALTERNATIVE AESTHETIC PALETTES
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {analysis.alternative_palettes.map((alt, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
                <span className="text-xs font-semibold text-white block">{alt.name}</span>
                <div className="flex items-center gap-3">
                  {alt.tones.map((t, ti) => (
                    <div key={ti} className="flex items-center gap-1.5" title={`${t.name} (${t.hex})`}>
                      <div className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-xs" style={{ backgroundColor: t.hex }} />
                      <span className="text-[11px] text-slate-300 font-medium truncate max-w-[70px]">{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Multiple Silhouette Strategies */}
      {styling_recommendations.silhouette_strategies && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              MULTIPLE SILHOUETTE FORMULATIONS
            </h4>
            <span className="text-[11px] text-slate-400">Calibrated to posture geometry</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {styling_recommendations.silhouette_strategies.map((strat, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-1">
                <span className="text-xs font-bold text-white block">{strat.title}</span>
                <p className="text-xs text-slate-300 leading-relaxed">{strat.summary}</p>
                <span className="text-[10px] font-mono text-cyan-400 font-semibold block pt-1">
                  Ideal for: {strat.best_for}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Garment Cuts Suitability Breakdown */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-4">
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <Shirt className="w-3.5 h-3.5 text-cyan-400" />
          GARMENT CUT SUITABILITY AUDIT
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-3 bg-slate-950/60 rounded-xl border border-white/10">
            <span className="font-bold text-white block mb-1">👔 Top & Collar Cuts:</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {styling_recommendations.top_cuts_guidance || styling_recommendations.neckline_guidance}
            </p>
          </div>

          <div className="p-3 bg-slate-950/60 rounded-xl border border-white/10">
            <span className="font-bold text-white block mb-1">👖 Bottom & Inseam Cuts:</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {styling_recommendations.bottom_cuts_guidance || "Straight-fit trousers and single-pleat chinos create balanced proportions."}
            </p>
          </div>

          <div className="p-3 bg-slate-950/60 rounded-xl border border-white/10">
            <span className="font-bold text-white block mb-1">👟 Footwear Geometry:</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {styling_recommendations.footwear_guidance || "Minimalist court sneakers for daytime; leather loafers or juttis for celebrations."}
            </p>
          </div>
        </div>
      </div>

      {/* Style Disclaimer */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-white/10 flex items-center gap-3 text-xs text-slate-400">
        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
        <p className="italic">
          "{disclaimer}"
        </p>
      </div>

      {/* CTA Button */}
      <button
        onClick={onProceed}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2 transition-all cursor-pointer"
      >
        <span>Proceed to Styling Constraints & Budget</span>
        <ArrowRight className="w-4 h-4 text-slate-950" />
      </button>
    </div>
  );
};
