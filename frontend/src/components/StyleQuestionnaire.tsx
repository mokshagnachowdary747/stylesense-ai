import React, { useState } from 'react';
import { UserPreferences } from '../types';
import { Sparkles, Check, ArrowRight, RefreshCw, IndianRupee, Sliders } from 'lucide-react';

interface StyleQuestionnaireProps {
  initialGender: 'men' | 'women' | 'unisex';
  onSubmit: (preferences: UserPreferences) => void;
  isLoading: boolean;
  initialFit?: string;
}

export const StyleQuestionnaire: React.FC<StyleQuestionnaireProps> = ({
  initialGender,
  onSubmit,
  isLoading,
  initialFit,
}) => {
  const [gender, setGender] = useState<'men' | 'women' | 'unisex'>(initialGender);
  const [age, setAge] = useState<number>(24);
  const [ageGroup, setAgeGroup] = useState<'teens' | 'young_adult' | 'mid_adult' | 'mature'>('young_adult');
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['Casual', 'Minimalist']);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Daily Wear');
  const [selectedFit, setSelectedFit] = useState<string>(initialFit || 'Regular Fit');
  const [selectedBudget, setSelectedBudget] = useState<number>(5000);
  const [isCustomBudget, setIsCustomBudget] = useState<boolean>(false);
  const [customBudgetValue, setCustomBudgetValue] = useState<string>('5000');
  const [selectedSeason, setSelectedSeason] = useState<string>('All-Season');
  const [preferredColors, setPreferredColors] = useState<string[]>(['Warm Beige', 'Navy']);
  const [avoidedColors, setAvoidedColors] = useState<string[]>([]);

  const ageGroupOptions = [
    { id: 'teens' as const, label: 'Teens (13–19)', range: '13–19', defaultAge: 17, note: 'Gen-Z streetwear, oversized cuts & energetic accents' },
    { id: 'young_adult' as const, label: 'Young Adult (20–29)', range: '20–29', defaultAge: 24, note: 'Contemporary chic, versatile date-to-work & smart casuals' },
    { id: 'mid_adult' as const, label: 'Mid Adult (30–45)', range: '30–45', defaultAge: 36, note: 'Refined modern classic, structured tailoring & premium fabrics' },
    { id: 'mature' as const, label: 'Mature / Classic (45+)', range: '45+', defaultAge: 52, note: 'Timeless elegance, comfortable drape & dignified luxury' },
  ];

  const handleAgeChange = (newAge: number) => {
    setAge(newAge);
    if (newAge < 20) setAgeGroup('teens');
    else if (newAge < 30) setAgeGroup('young_adult');
    else if (newAge < 46) setAgeGroup('mid_adult');
    else setAgeGroup('mature');
  };

  const handleAgeGroupSelect = (group: 'teens' | 'young_adult' | 'mid_adult' | 'mature', defaultVal: number) => {
    setAgeGroup(group);
    setAge(defaultVal);
  };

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

  const fitOptions = ['Relaxed Fit', 'Slim Fit', 'Tailored Fit', 'Regular Fit', 'Oversized Fit'];
  const seasonsList = ['All-Season', 'Summer', 'Winter', 'Monsoon', 'Autumn'];
  const colorSwatches = [
    'Warm Beige', 'Crisp White', 'Deep Navy', 'Charcoal Black',
    'Olive', 'Burgundy', 'Mustard', 'Sage Green', 'Emerald Green',
    'Terracotta Rust', 'Cobalt Blue', 'Blush Pink', 'Lavender', 'Ivory Cream'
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
      age,
      age_group: ageGroup,
      styles: selectedStyles,
      occasion: selectedOccasion,
      budget: selectedBudget,
      fit: selectedFit,
      optimal_fit: selectedFit,
      season: selectedSeason,
      preferred_colors: preferredColors,
      avoided_colors: avoidedColors,
    });
  };

  const activeAgeOption = ageGroupOptions.find((opt) => opt.id === ageGroup) || ageGroupOptions[1];

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-[#0D121F]/85 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] space-y-9">
      <div className="text-center">
        <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">STEP 03 // STYLING CONSTRAINTS & BUDGET</span>
        <h2 className="font-editorial text-2xl sm:text-3xl text-white mt-1 font-bold">
          Style, Silhouette & Budget Matrix
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-md mx-auto">
          Calibrate your wardrobe synthesis constraints. We harmonize outputs across India's top fashion stores.
        </p>
      </div>

      {/* 1. Target Gender Collection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
            1. Target Collection (Gender)
          </label>
          <span className="text-[11px] font-mono text-slate-400">Drives garment cuts & silhouette types</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(['men', 'women', 'unisex'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGender(g)}
              className={`py-3 px-4 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                gender === g
                  ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'border-white/10 hover:border-cyan-500/30 text-slate-400 hover:text-white bg-slate-900/50'
              }`}
            >
              {g === 'men' ? "Men's Collection" : g === 'women' ? "Women's Collection" : 'Unisex / All'}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Age Factor & Demographic Silhouette */}
      <div className="space-y-3.5 pt-1">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
            2. Age Factor & Demographic Vibe
          </label>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">Age:</span>
            <input
              type="number"
              min="13"
              max="85"
              value={age}
              onChange={(e) => handleAgeChange(parseInt(e.target.value, 10) || 24)}
              className="w-16 px-2 py-1 rounded-lg border border-white/20 bg-slate-950 text-xs font-mono font-bold text-center text-cyan-300 focus:border-cyan-400 focus:outline-hidden"
            />
            <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-500/30">
              {age} yrs
            </span>
          </div>
        </div>

        {/* Age Group Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ageGroupOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleAgeGroupSelect(opt.id, opt.defaultAge)}
              className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all text-center cursor-pointer ${
                ageGroup === opt.id
                  ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'border-white/10 bg-slate-900/50 hover:border-cyan-500/30 text-slate-300'
              }`}
            >
              <div className="font-semibold">{opt.label}</div>
            </button>
          ))}
        </div>

        {/* Dynamic Demographic Aesthetic Callout */}
        <div className="p-3.5 rounded-2xl bg-slate-900/50 border border-white/10 flex items-start gap-2.5 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white block mb-0.5">
              {activeAgeOption.label} Aesthetic Profile:
            </span>
            <span className="text-slate-400">{activeAgeOption.note}</span>
          </div>
        </div>
      </div>

      {/* 3. Style Preferences (Multi-Select) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
            3. Preferred Styles (Select Multiple)
          </label>
          <span className="text-[11px] font-mono text-slate-400">Multi-select enabled</span>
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
                    ? 'bg-cyan-500 text-slate-950 font-bold border border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-900/60 text-slate-300 border border-white/10 hover:border-cyan-500/30'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-slate-950 font-bold" />}
                <span>{style}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Occasion */}
      <div className="space-y-3">
        <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
          4. Occasion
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
                    ? 'border-2 border-cyan-400 bg-cyan-950/40 text-cyan-200 font-bold shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                    : 'border border-white/10 hover:border-cyan-500/30 text-slate-400 hover:text-white bg-slate-900/40'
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
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-cyan-400" />
            5. Estimated Look Budget
          </label>
          <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/60 px-2.5 py-0.5 rounded-md border border-cyan-500/30">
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
                  ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'border-white/10 hover:border-cyan-500/30 text-slate-300 bg-slate-900/40'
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
                ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'border-white/10 hover:border-cyan-500/30 text-slate-300 bg-slate-900/40'
            }`}
          >
            Custom ₹
          </button>
        </div>

        {isCustomBudget && (
          <div className="pt-2 flex items-center gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cyan-400 font-semibold text-sm">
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
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-white/20 bg-slate-950 text-white text-sm focus:outline-hidden focus:border-cyan-400"
              />
            </div>
            <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
              Target for all 4 items
            </span>
          </div>
        )}
      </div>

      {/* 5. Preferred Fit & Season */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
              6. Preferred Fit Profile
            </label>
            <span className="text-[11px] font-mono text-slate-400">Silhouette style</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {fitOptions.map((fit) => {
              const isSelected = selectedFit.toLowerCase() === fit.toLowerCase();
              return (
                <button
                  key={fit}
                  type="button"
                  onClick={() => setSelectedFit(fit)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-950/50 text-cyan-200 font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                      : 'border-white/10 text-slate-300 bg-slate-900/40 hover:border-cyan-500/30'
                  }`}
                >
                  <span className="block">{fit}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
            7. Season
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
            {seasonsList.map((season) => (
              <button
                key={season}
                type="button"
                onClick={() => setSelectedSeason(season)}
                className={`py-2 px-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer text-center truncate ${
                  selectedSeason === season
                    ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300 font-bold shadow-[0_0_10px_rgba(6,182,212,0.25)]'
                    : 'border-white/10 text-slate-400 bg-slate-900/40 hover:border-cyan-500/30'
                }`}
              >
                {season}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Color Coordination Choices */}
      <div className="space-y-4 pt-2">
        <div>
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block mb-2">
            8. Preferred Palette Tones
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
                      ? 'bg-emerald-900/80 text-emerald-200 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.25)] font-bold'
                      : 'bg-slate-900/60 text-slate-300 border border-white/10 hover:border-white/20'
                  }`}
                >
                  {isSelected ? `✓ ${color}` : color}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block mb-2">
            9. Tones to Avoid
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
                      ? 'bg-red-950/80 text-red-200 border border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.25)] font-bold'
                      : 'bg-slate-900/60 text-slate-300 border border-white/10 hover:border-white/20'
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
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
              <span>Synthesizing Complete Outfits...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Synthesize Personalized Outfits</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
