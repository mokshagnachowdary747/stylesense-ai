import React, { useState } from 'react';
import { Outfit } from '../types';
import { OutfitCard } from './OutfitCard';
import { Sparkles, SlidersHorizontal, ArrowUpDown, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface RecommendationDashboardProps {
  outfits: Outfit[];
  savedOutfits: Outfit[];
  onSaveToggle: (outfit: Outfit) => void;
  onCustomize: (outfit: Outfit) => void;
  onTryAnother: (outfit: Outfit) => void;
  onCompleteMyLook: (productId: string) => void;
  onRestartPreferences: () => void;
  budgetNotice?: string | null;
  targetBudget?: number;
}

export const RecommendationDashboard: React.FC<RecommendationDashboardProps> = ({
  outfits,
  savedOutfits,
  onSaveToggle,
  onCustomize,
  onTryAnother,
  onCompleteMyLook,
  onRestartPreferences,
  budgetNotice,
  targetBudget,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'match' | 'budget_asc' | 'budget_desc' | 'style'>('match');

  const filterTabs = [
    { id: 'all', label: 'All Curations' },
    { id: 'casual', label: 'Casual' },
    { id: 'formal', label: 'Formal / Smart' },
    { id: 'streetwear', label: 'Streetwear' },
  ];

  // Filtering
  const filteredOutfits = outfits.filter((outfit) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'casual') return outfit.style.toLowerCase().includes('casual');
    if (activeFilter === 'formal') return outfit.style.toLowerCase().includes('formal') || outfit.style.toLowerCase().includes('smart');
    if (activeFilter === 'streetwear') return outfit.style.toLowerCase().includes('streetwear');
    return true;
  });

  // Sorting
  const sortedOutfits = [...filteredOutfits].sort((a, b) => {
    if (sortBy === 'match') {
      return b.ai_recommendation_score - a.ai_recommendation_score;
    }
    if (sortBy === 'budget_asc') {
      return a.estimated_budget - b.estimated_budget;
    }
    if (sortBy === 'budget_desc') {
      return b.estimated_budget - a.estimated_budget;
    }
    if (sortBy === 'style') {
      return (b.score_breakdown?.style_compatibility || 0) - (a.score_breakdown?.style_compatibility || 0);
    }
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#EBE7E0]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">
              Curated Style Ensemble
            </span>
            <DemoBadge label="Demo Fashion Mode" variant="gold" size="sm" />
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#1A1918] mt-1 font-semibold">
            Your Personalized Looks
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Engineered using color harmony science and strict INR budget discipline.
            {targetBudget && <span> Target Budget: <strong>₹{targetBudget.toLocaleString()}</strong></span>}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onRestartPreferences}
            className="px-4 py-2 rounded-xl border border-neutral-300 hover:bg-white text-xs font-semibold text-neutral-700 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Refine Preferences</span>
          </button>
        </div>
      </div>

      {/* Budget Notice Banner if applicable */}
      {budgetNotice && (
        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <p>{budgetNotice}</p>
        </div>
      )}

      {/* Filter and Sort Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-[#EBE7E0]">
        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-[#1A1918] text-white shadow-xs'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
          <span className="text-xs text-neutral-500 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-xs font-semibold text-neutral-800 bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 focus:outline-hidden focus:border-[#C5A880] cursor-pointer"
          >
            <option value="match">Best AI Match</option>
            <option value="budget_asc">Lowest Budget (₹)</option>
            <option value="budget_desc">Highest Budget (₹)</option>
            <option value="style">Most Stylish</option>
          </select>
        </div>
      </div>

      {/* Outfits Grid */}
      {sortedOutfits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {sortedOutfits.map((outfit) => {
            const isSaved = savedOutfits.some((s) => s.id === outfit.id || s.name === outfit.name);
            return (
              <OutfitCard
                key={outfit.id}
                outfit={outfit}
                isSaved={isSaved}
                onSaveToggle={onSaveToggle}
                onCustomize={onCustomize}
                onTryAnother={onTryAnother}
                onCompleteMyLook={onCompleteMyLook}
              />
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-neutral-200 p-8 space-y-3">
          <Sparkles className="w-8 h-8 text-[#C5A880] mx-auto" />
          <h3 className="font-semibold text-neutral-800 text-base">No outfits match this filter</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto">
            Try switching to 'All Curations' or adjust your style preferences.
          </p>
          <button
            onClick={() => setActiveFilter('all')}
            className="px-4 py-2 rounded-xl bg-[#1A1918] text-white text-xs font-medium cursor-pointer"
          >
            Show All Outfits
          </button>
        </div>
      )}
    </div>
  );
};
