import React, { useState } from 'react';
import { UserPreferences } from '../types';
import { Sparkles, Check, ArrowRight, RefreshCw, IndianRupee, Sliders } from 'lucide-react';

interface StyleQuestionnaireProps {
  initialGender: 'men' | 'women' | 'unisex';
  onSubmit: (preferences: UserPreferences) => void;
  isLoading: boolean;
}

export const StyleQuestionnaire: React.FC<StyleQuestionnaireProps> = ({
  initialGender,
  onSubmit,
  isLoading,
}) => {
  const [gender, setGender] = useState<'men' | 'women' | 'unisex'>(initialGender);
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['Casual', 'Minimalist']);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Daily Wear');
  const [selectedFit, setSelectedFit] = useState<string>('Regular');
  const [selectedBudget, setSelectedBudget] = useState<number>(5000);
  const [isCustomBudget, setIsCustomBudget] = useState<boolean>(false);
  const [customBudgetValue, setCustomBudgetValue] = useState<string>('5000');
  const [selectedSeason, setSelectedSeason] = useState<string>('All-Season');
  const [preferredColors, setPreferredColors] = useState<string[]>(['Warm Beige', 'Navy']);
  const [avoidedColors, setAvoidedColors] = useState<string[]>([]);

  const stylesList = [
    'Casual',
    'Formal',
    'Streetwear',
    'Traditional',
    'Western',
    'Minimalist',
    'Luxury',
    'Smart Casual',
    'Party',
    'College',
    'Office',
  ];

  const occasionsList = [
    'Daily Wear',
    'College',
    'Office',
    'Date',
    'Party',
    'Wedding',
    'Festival',
    'Travel',
    'Interview',
  ];

  const budgetOptions = [
    { label: '₹1,000', value: 1000 },
    { label: '₹2,500', value: 2500 },
    { label: '₹5,000', value: 5000 },
    { label: '₹10,000+', value: 10000 },
  ];

  const fitOptions = ['Slim', 'Regular', 'Relaxed', 'Oversized'];
  const seasonsList = ['All-Season', 'Summer', 'Winter', 'Monsoon', 'Autumn'];
  const colorSwatches = [
    'Warm Beige', 'Crisp White', 'Deep Navy', 'Charcoal Black',
    'Olive', 'Burgundy', 'Mustard', 'Sage Green', 'Blush Pink', 'Ivory Cream'
  ];

  const toggleStyle = (style: string) => {
    if (selectedStyles.includes(style)) {
      if (selectedStyles.length > 1) {
        setSelectedStyles(selectedStyles.filter((s) => s !== style));
      }
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  const togglePreferredColor = (color: string) => {
    if (preferredColors.includes(color)) {
      setPreferredColors(preferredColors.filter((c) => c !== color));
    } else {
      setPreferredColors([...preferredColors, color]);
      // Remove from avoided if present
      setAvoidedColors(avoidedColors.filter((c) => c !== color));
    }
  };

  const toggleAvoidedColor = (color: string) => {
    if (avoidedColors.includes(color)) {
      setAvoidedColors(avoidedColors.filter((c) => c !== color));
    } else {
      setAvoidedColors([...avoidedColors, color]);
      // Remove from preferred if present
      setPreferredColors(preferredColors.filter((c) => c !== color));
    }
  };

  const handleBudgetSelect = (val: number) => {
    setIsCustomBudget(false);
    setSelectedBudget(val);
  };

  const handleCustomBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomBudgetValue(val);
    const num = parseInt(val, 10);
    if (!isNaN(num) && num > 0) {
      setSelectedBudget(num);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      gender,
      styles: selectedStyles,
      occasion: selectedOccasion,
      budget: selectedBudget,
      fit: selectedFit,
      season: selectedSeason,
      preferred_colors: preferredColors,
      avoided_colors: avoidedColors,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#EBE7E0] shadow-sm space-y-9">
      <div className="text-center">
        <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">Step 3 of 3</span>
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#1A1918] mt-1 font-semibold">
          Style & Budget Questionnaire
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-md mx-auto">
          Tailor your fashion parameters. We respect your INR budget and synthesize complete looks without retail markups.
        </p>
      </div>

      {/* 1. Target Gender Collection */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 block">
          1. Target Styling Collection
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['men', 'women', 'unisex'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGender(g)}
              className={`py-3 px-4 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                gender === g
                  ? 'border-[#1A1918] bg-[#1A1918] text-white shadow-xs'
                  : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-neutral-50/50'
              }`}
            >
              {g === 'men' ? "Men's" : g === 'women' ? "Women's" : 'Unisex'}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Style Preferences (Multi-Select) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-700">
            2. Preferred Styles (Select Multiple)
          </label>
          <span className="text-[11px] text-neutral-400">Multiple selections allowed</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {stylesList.map((style) => {
            const isSelected = selectedStyles.includes(style);
            return (
              <button
                key={style}
                type="button"
                onClick={() => toggleStyle(style)}
                className={`py-2 px-3.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1918] text-white border border-[#1A1918] shadow-xs'
                    : 'bg-[#FAF8F5] text-neutral-700 border border-neutral-200 hover:border-neutral-300'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-[#C5A880]" />}
                <span>{style}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Occasion */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 block">
          3. Occasion
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {occasionsList.map((occ) => {
            const isSelected = selectedOccasion === occ;
            return (
              <button
                key={occ}
                type="button"
                onClick={() => setSelectedOccasion(occ)}
                className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all cursor-pointer text-center ${
                  isSelected
                    ? 'border-2 border-[#C5A880] bg-[#FAF8F5] text-[#1A1918] font-bold shadow-xs'
                    : 'border border-neutral-200 hover:border-neutral-300 text-neutral-600 bg-white'
                }`}
              >
                {occ}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Budget Selection (INR) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-[#C5A880]" />
            4. Estimated Look Budget
          </label>
          <span className="text-xs font-bold text-neutral-900 bg-neutral-100 px-2.5 py-0.5 rounded-md">
            ₹{selectedBudget.toLocaleString()} Total Target
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {budgetOptions.map((b) => (
            <button
              key={b.value}
              type="button"
              onClick={() => handleBudgetSelect(b.value)}
              className={`py-3 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                !isCustomBudget && selectedBudget === b.value
                  ? 'border-[#1A1918] bg-[#1A1918] text-white shadow-xs'
                  : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white'
              }`}
            >
              {b.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIsCustomBudget(true)}
            className={`py-3 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              isCustomBudget
                ? 'border-[#1A1918] bg-[#1A1918] text-white shadow-xs'
                : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white'
            }`}
          >
            Custom ₹
          </button>
        </div>

        {isCustomBudget && (
          <div className="pt-2 flex items-center gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 font-semibold text-sm">
                ₹
              </span>
              <input
                type="number"
                min="500"
                max="50000"
                step="100"
                value={customBudgetValue}
                onChange={handleCustomBudgetChange}
                placeholder="Enter custom budget in INR (e.g. 3500)"
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-hidden focus:border-[#C5A880]"
              />
            </div>
            <span className="text-xs text-neutral-500 whitespace-nowrap">
              Approx. target for all 4 items
            </span>
          </div>
        )}
      </div>

      {/* 5. Preferred Fit & Season */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 block">
            5. Preferred Fit
          </label>
          <div className="grid grid-cols-2 gap-2">
            {fitOptions.map((fit) => (
              <button
                key={fit}
                type="button"
                onClick={() => setSelectedFit(fit)}
                className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all cursor-pointer text-center ${
                  selectedFit === fit
                    ? 'border-[#1A1918] bg-[#FAF8F5] text-neutral-900 font-bold'
                    : 'border-neutral-200 text-neutral-600 bg-white hover:border-neutral-300'
                }`}
              >
                {fit}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 block">
            6. Season
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
            {seasonsList.map((season) => (
              <button
                key={season}
                type="button"
                onClick={() => setSelectedSeason(season)}
                className={`py-2 px-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer text-center truncate ${
                  selectedSeason === season
                    ? 'border-[#1A1918] bg-[#FAF8F5] text-neutral-900 font-bold'
                    : 'border-neutral-200 text-neutral-600 bg-white hover:border-neutral-300'
                }`}
              >
                {season}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Color Coordination Choices */}
      <div className="space-y-4 pt-2">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 block mb-2">
            7. Preferred Colors
          </label>
          <div className="flex flex-wrap gap-1.5">
            {colorSwatches.map((color) => {
              const isSelected = preferredColors.includes(color);
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => togglePreferredColor(color)}
                  className={`py-1.5 px-3 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {isSelected ? `✓ ${color}` : color}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 block mb-2">
            8. Colors to Avoid
          </label>
          <div className="flex flex-wrap gap-1.5">
            {colorSwatches.map((color) => {
              const isAvoided = avoidedColors.includes(color);
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => toggleAvoidedColor(color)}
                  className={`py-1.5 px-3 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isAvoided
                      ? 'bg-red-800 text-white shadow-xs'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {isAvoided ? `✕ ${color}` : color}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 rounded-2xl bg-[#1A1918] hover:bg-neutral-800 text-white font-medium text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-[#C5A880]" />
              <span>Synthesizing Complete Outfits...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#C5A880]" />
              <span>Curate My Outfits</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
