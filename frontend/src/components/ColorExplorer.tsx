import React, { useState } from 'react';
import { ColorPalette } from '../types';
import { Palette, Sparkles, RefreshCw, Check, ArrowRight } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface ColorExplorerProps {
  palette?: ColorPalette | null;
  onSelectColor: (colorName: string) => void;
  activeColor?: string | null;
}

export const ColorExplorer: React.FC<ColorExplorerProps> = ({
  palette,
  onSelectColor,
  activeColor,
}) => {
  const [customColorName, setCustomColorName] = useState('');
  const [customHex, setCustomHex] = useState('#8A9A86');

  const defaultSwatches = [
    { name: 'Deep Navy', hex: '#1C2D42', desc: 'Authoritative, grounding, and versatile' },
    { name: 'Warm Beige', hex: '#D4C5B9', desc: 'Soft neutral balancing contrast' },
    { name: 'Olive Green', hex: '#5B6B46', desc: 'Earthy tone that flatters warmth' },
    { name: 'Burgundy Wine', hex: '#6A1A24', desc: 'Opulent evening statement' },
    { name: 'Ivory Cream', hex: '#F5EFE6', desc: 'Effortless lightness' },
    { name: 'Charcoal Black', hex: '#2B2B2A', desc: 'Modern minimalist anchor' },
    { name: 'Terracotta Rust', hex: '#C86D51', desc: 'Rich sun-baked warmth' },
    { name: 'Mustard Ochre', hex: '#D99B26', desc: 'Traditional festive radiance' },
  ];

  const swatches = palette?.recommended?.length
    ? [
        ...palette.recommended,
        ...palette.neutrals.slice(0, 2),
        ...palette.accents.slice(0, 2),
      ]
    : defaultSwatches;

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customColorName.trim()) {
      onSelectColor(customColorName.trim());
    } else {
      onSelectColor('Custom Tone');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10 text-slate-100">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2">
          <Palette className="w-5 h-5 text-cyan-400" />
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-mono">
            Interactive Palette Lab
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-indigo-300 tracking-tight">
          Chromatic Harmony Matrix
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Select any curated harmonic swatch to dynamically synthesize outfits attuned to that exact shade.
          Or calibrate a custom hex coordinate below.
        </p>
      </div>

      {/* Suggested Swatches Grid */}
      <div className="bg-[#0D121F]/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">
              {palette?.undertone_name || 'Harmonious Seasonal Coordinates'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select a tone to focus your dynamic recommendation query.
            </p>
          </div>
          <DemoBadge label="Harmonized" variant="gold" size="sm" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {swatches.map((s, idx) => {
            const isSelected = activeColor?.toLowerCase() === s.name.toLowerCase();
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectColor(s.name)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-32 group ${
                  isSelected
                    ? 'border-cyan-400 ring-2 ring-cyan-400/50 bg-cyan-950/30 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    : 'border-white/10 hover:border-cyan-500/40 bg-slate-900/60 hover:bg-slate-900/90'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="w-8 h-8 rounded-full border border-white/20 shadow-sm"
                    style={{ backgroundColor: s.hex }}
                  />
                  {isSelected && <Check className="w-4 h-4 text-cyan-400 stroke-[3]" />}
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-100 block group-hover:text-cyan-300 transition-colors">
                    {s.name}
                  </span>
                  <span className="text-[10px] text-cyan-400/80 font-mono font-bold">{s.hex}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* "I want to wear my own color" Custom Override */}
      <div className="bg-[#0D121F]/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">
            Calibrate Custom Chromatic Input
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Override algorithmic suggestions with your exact chosen tone (e.g. Lavender, Emerald, Mint, Terracotta).
          </p>
        </div>

        <form onSubmit={handleApplyCustom} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="color"
              value={customHex}
              onChange={(e) => setCustomHex(e.target.value)}
              className="w-12 h-11 p-1 rounded-xl border border-white/15 cursor-pointer bg-slate-950"
              title="Pick color"
            />
            <span className="text-xs font-mono text-cyan-300 font-bold">{customHex}</span>
          </div>

          <input
            type="text"
            value={customColorName}
            onChange={(e) => setCustomColorName(e.target.value)}
            placeholder="Color name (e.g. Royal Indigo, Mustard, Olive)"
            className="flex-1 w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-cyan-400"
          />

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          >
            Regenerate With My Color
          </button>
        </form>
      </div>

      {/* Style Disclaimer */}
      <div className="text-center text-xs text-slate-500 italic font-mono">
        "These are algorithmic coordinates, not limits. Wear whatever elevates your confidence."
      </div>
    </div>
  );
};
