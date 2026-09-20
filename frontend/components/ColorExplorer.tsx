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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2">
          <Palette className="w-5 h-5 text-[#C5A880]" />
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">
            Interactive Palette Lab
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#1A1918] font-semibold">
          Color Explorer
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500">
          Click any curated color swatch to dynamically regenerate outfit recommendations focused on that shade.
          Or define your own color below.
        </p>
      </div>

      {/* Suggested Swatches Grid */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EBE7E0] shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
              {palette?.undertone_name || 'Harmonious Seasonal Swatches'}
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              Select a tone to focus your next recommendation query.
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
                    ? 'border-[#1A1918] ring-2 ring-[#C5A880] bg-[#FAF8F5] shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-400 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="w-8 h-8 rounded-full border border-black/10 shadow-xs"
                    style={{ backgroundColor: s.hex }}
                  />
                  {isSelected && <Check className="w-4 h-4 text-[#1A1918]" />}
                </div>
                <div>
                  <span className="text-xs font-bold text-neutral-900 block group-hover:text-[#B3956D]">
                    {s.name}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-mono">{s.hex}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* "I want to wear my own color" Custom Override */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EBE7E0] shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
            I Want to Wear My Own Color
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">
            Override the AI recommendation with your personal choice (e.g. Lavender, Emerald, Mint, Terracotta).
          </p>
        </div>

        <form onSubmit={handleApplyCustom} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="color"
              value={customHex}
              onChange={(e) => setCustomHex(e.target.value)}
              className="w-12 h-11 p-1 rounded-xl border border-neutral-300 cursor-pointer bg-white"
              title="Pick color"
            />
            <span className="text-xs font-mono text-neutral-600 font-semibold">{customHex}</span>
          </div>

          <input
            type="text"
            value={customColorName}
            onChange={(e) => setCustomColorName(e.target.value)}
            placeholder="Color name (e.g. Royal Indigo, Mustard, Olive)"
            className="flex-1 w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-hidden focus:border-[#C5A880]"
          />

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#1A1918] hover:bg-neutral-800 text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
          >
            Regenerate With My Color
          </button>
        </form>
      </div>

      {/* Style Disclaimer */}
      <div className="text-center text-xs text-neutral-400 italic">
        "These are style suggestions, not rules. Wear whatever makes you feel confident."
      </div>
    </div>
  );
};
