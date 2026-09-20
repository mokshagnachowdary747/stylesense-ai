import React, { useState } from 'react';
import { Outfit } from '../types';
import { OutfitCard } from './OutfitCard';
import { Sparkles, SlidersHorizontal, ArrowUpDown, AlertCircle, RefreshCw, Layers, Plus, BookmarkCheck, Loader2, ShoppingBag, Palette } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface RecommendationDashboardProps {
  outfits: Outfit[];
  savedOutfits: Outfit[];
  onSaveToggle: (outfit: Outfit) => void;
  onSaveAllVisible?: (outfits: Outfit[]) => void;
  onCustomize: (outfit: Outfit) => void;
  onTryAnother: (outfit: Outfit) => void;
  onCompleteMyLook: (productId: string) => void;
  onRestartPreferences: () => void;
  onGenerateMore?: () => Promise<void>;
  onOpenOutfitBuilder?: () => void;
  onOpenStoreOutfits?: () => void;
  onOpenVisualStyler?: (outfit: Outfit) => void;
  onOpenChat?: (outfit: Outfit) => void;
  isGeneratingMore?: boolean;
  budgetNotice?: string | null;
  targetBudget?: number;
}

export const RecommendationDashboard: React.FC<RecommendationDashboardProps> = ({
  outfits,
  savedOutfits,
  onSaveToggle,
  onSaveAllVisible,
  onCustomize,
  onTryAnother,
  onCompleteMyLook,
  onRestartPreferences,
  onGenerateMore,
  onOpenOutfitBuilder,
  onOpenStoreOutfits,
  onOpenVisualStyler,
  onOpenChat,
  isGeneratingMore = false,
  budgetNotice,
  targetBudget,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [colorFilter, setColorFilter] = useState<string>('all');
  const [storeFilter, setStoreFilter] = useState<string>('all');
  const [availableNowOnly, setAvailableNowOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'match' | 'budget_asc' | 'budget_desc' | 'style'>('match');

  const colorOptions = [
    { id: 'all', label: 'All Colors', hex: 'transparent' },
    { id: 'olive', label: 'Olive', hex: '#5B6B46' },
    { id: 'burgundy', label: 'Burgundy', hex: '#6A1A24' },
    { id: 'navy', label: 'Navy', hex: '#1B2A4A' },
    { id: 'cobalt', label: 'Cobalt', hex: '#1E4B94' },
    { id: 'terracotta', label: 'Terracotta', hex: '#C86D51' },
    { id: 'mustard', label: 'Mustard', hex: '#D99B26' },
    { id: 'sage', label: 'Sage Green', hex: '#8A9A86' },
    { id: 'emerald', label: 'Emerald', hex: '#1B5E41' },
    { id: 'beige', label: 'Warm Beige', hex: '#D4C5B9' },
    { id: 'charcoal', label: 'Charcoal', hex: '#333333' },
    { id: 'white', label: 'White', hex: '#F4F1EA' },
    { id: 'blush', label: 'Blush Pink', hex: '#DDA7A5' },
    { id: 'lavender', label: 'Lavender', hex: '#BDB2CF' },
  ];

  const getColorCount = (colorId: string) => {
    if (colorId === 'all') return outfits.length;
    return outfits.filter((outfit) => {
      const allItems = [outfit.top, outfit.bottom, outfit.shoes, outfit.accessory].filter(Boolean);
      const cLower = colorId.toLowerCase();
      return allItems.some((item) => {
        const cName = (item?.color || '').toLowerCase();
        return cName.includes(cLower) || (colorId === 'navy' && cName.includes('blue')) || (colorId === 'sage' && cName.includes('green'));
      });
    }).length;
  };

  const getStoreCount = (storeId: string) => {
    if (storeId === 'all') return outfits.length;
    const sLow = storeId.toLowerCase();
    return outfits.filter((outfit) => {
      const allItems = [outfit.top, outfit.bottom, outfit.shoes, outfit.accessory].filter(Boolean);
      return allItems.some((item) => (item?.store || '').toLowerCase() === sLow) ||
        (outfit.stores_represented || []).some((s: string) => s.toLowerCase() === sLow) ||
        (outfit.primary_store || outfit.store || '').toLowerCase() === sLow;
    }).length;
  };

  const getTabCount = (tabId: string) => {
    if (tabId === 'all') return outfits.length;
    return outfits.filter((outfit) => {
      const styleLower = outfit.style.toLowerCase();
      const nameLower = outfit.name.toLowerCase();
      if (tabId === 'minimalist') return styleLower.includes('minimal') || nameLower.includes('minimal');
      if (tabId === 'smart') return styleLower.includes('smart') || nameLower.includes('smart');
      if (tabId === 'casual') return styleLower.includes('casual') || nameLower.includes('relaxed');
      if (tabId === 'streetwear') return styleLower.includes('street') || nameLower.includes('street');
      if (tabId === 'formal') return styleLower.includes('formal') || nameLower.includes('formal');
      if (tabId === 'traditional') return styleLower.includes('trad') || nameLower.includes('traditional') || nameLower.includes('festive');
      if (tabId === 'party') return styleLower.includes('party') || nameLower.includes('evening');
      return true;
    }).length;
  };

  const filterTabs = [
    { id: 'all', label: 'All Looks' },
    { id: 'minimalist', label: 'Minimalist' },
    { id: 'smart', label: 'Smart Casual' },
    { id: 'casual', label: 'Casual' },
    { id: 'streetwear', label: 'Streetwear' },
    { id: 'formal', label: 'Formal' },
    { id: 'traditional', label: 'Traditional' },
    { id: 'party', label: 'Evening' },
  ];

  // Store Filtering, Color Filtering & Style Filtering
  const filteredOutfits = outfits.filter((outfit) => {
    // Available Now filter
    if (availableNowOnly) {
      const allItems = [outfit.top, outfit.bottom, outfit.shoes, outfit.accessory].filter(Boolean);
      const allInStock = allItems.every((item) => item?.in_stock !== false);
      if (!allInStock) return false;
    }

    // Color filter
    if (colorFilter !== 'all') {
      const allItems = [outfit.top, outfit.bottom, outfit.shoes, outfit.accessory].filter(Boolean);
      const cLower = colorFilter.toLowerCase();
      const hasColor = allItems.some((item) => {
        const cName = (item?.color || '').toLowerCase();
        return cName.includes(cLower) || (colorFilter === 'navy' && cName.includes('blue')) || (colorFilter === 'sage' && cName.includes('green'));
      });
      if (!hasColor) return false;
    }

    // Store filter
    if (storeFilter !== 'all') {
      const allItems = [outfit.top, outfit.bottom, outfit.shoes, outfit.accessory].filter(Boolean);
      const sLow = storeFilter.toLowerCase();
      const matchStore = allItems.some((item) => (item?.store || '').toLowerCase() === sLow) ||
        (outfit.stores_represented || []).some((s: string) => s.toLowerCase() === sLow) ||
        (outfit.primary_store || outfit.store || '').toLowerCase() === sLow;
      if (!matchStore) return false;
    }

    if (activeFilter === 'all') return true;
    const styleLower = outfit.style.toLowerCase();
    const nameLower = outfit.name.toLowerCase();
    if (activeFilter === 'minimalist') return styleLower.includes('minimal') || nameLower.includes('minimal');
    if (activeFilter === 'smart') return styleLower.includes('smart') || nameLower.includes('smart');
    if (activeFilter === 'casual') return styleLower.includes('casual') || nameLower.includes('relaxed');
    if (activeFilter === 'streetwear') return styleLower.includes('street') || nameLower.includes('street');
    if (activeFilter === 'formal') return styleLower.includes('formal') || nameLower.includes('formal');
    if (activeFilter === 'traditional') return styleLower.includes('trad') || nameLower.includes('traditional') || nameLower.includes('festive');
    if (activeFilter === 'party') return styleLower.includes('party') || nameLower.includes('evening');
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

  const activeAgeBracket = outfits[0]?.age_bracket;
  const activeTargetAge = outfits[0]?.target_age;
  const activeGender = outfits[0]?.top?.gender;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">
              AI STYLE SYNTHESIS
            </span>
            <span className="px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-wide">
              {activeGender === 'women' ? "Women's Matrix" : "Men's Matrix"}
            </span>
            {activeTargetAge && (
              <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-white/10 text-slate-300 text-[10px] font-mono font-semibold">
                Age {activeTargetAge} yrs ({activeAgeBracket || 'Young Adult'})
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full bg-pink-950/80 border border-pink-500/30 text-pink-300 text-[10px] font-mono font-bold shadow-[0_0_8px_rgba(255,63,108,0.25)]">
              🛍️ Myntra & Flipkart Live Deals
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl text-white mt-1 font-bold">
            Your Calibrated Looks ({outfits.length} Outfits)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Engineered via biometric color harmony, silhouette geometry, and strict INR budget discipline.
            {targetBudget && <span className="font-mono text-cyan-300"> Target Budget: <strong>₹{targetBudget.toLocaleString()}</strong></span>}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenOutfitBuilder && (
            <button
              onClick={onOpenOutfitBuilder}
              className="px-3.5 py-2 rounded-xl bg-slate-900/70 border border-white/15 hover:border-cyan-500/40 text-xs font-semibold text-slate-200 transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md hover:bg-slate-800"
            >
              <Plus className="w-3.5 h-3.5 text-cyan-400" />
              <span>+ Custom Builder</span>
            </button>
          )}

          {onGenerateMore && (
            <button
              onClick={onGenerateMore}
              disabled={isGeneratingMore}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-50"
            >
              {isGeneratingMore ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-950" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                  <span>+ Synthesize More</span>
                </>
              )}
            </button>
          )}

          {onSaveAllVisible && sortedOutfits.length > 0 && (
            <button
              onClick={() => onSaveAllVisible(sortedOutfits)}
              className="px-3.5 py-2 rounded-xl border border-white/15 bg-slate-900/60 hover:bg-slate-800 text-xs font-semibold text-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Save all visible looks into your Wardrobe"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Save All</span>
            </button>
          )}

          <button
            onClick={onRestartPreferences}
            className="px-3.5 py-2 rounded-xl border border-white/15 bg-slate-900/60 hover:bg-slate-800 text-xs font-semibold text-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Refine</span>
          </button>
        </div>
      </div>

      {/* Budget Notice Banner if applicable */}
      {budgetNotice && (
        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-3 backdrop-blur-md">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <p>{budgetNotice}</p>
        </div>
      )}

      {/* Store Outfits Explore Banner */}
      <div className="p-4.5 rounded-3xl bg-gradient-to-r from-slate-950 via-[#0D121F] to-slate-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_0_30px_rgba(6,182,212,0.12)] border border-cyan-500/30 backdrop-blur-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            <ShoppingBag className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400">EXPANDED COMMERCIAL CATALOG</div>
            <div className="text-sm font-bold text-white">Explore 320+ Ready-to-Wear Outfits across Myntra, Flipkart, Ajio & Tata CLiQ</div>
          </div>
        </div>
        {onOpenStoreOutfits && (
          <button
            onClick={onOpenStoreOutfits}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white text-xs font-bold transition-all shrink-0 cursor-pointer shadow-[0_0_15px_rgba(255,63,108,0.4)] flex items-center gap-1.5"
          >
            <span>Browse 320+ Store Outfits →</span>
          </button>
        )}
      </div>

      {/* Filter and Sort Controls */}
      <div className="bg-[#0D121F]/85 backdrop-blur-2xl p-4 rounded-3xl border border-white/10 space-y-3.5 shadow-lg">
        {/* Style Category Tabs & Sort */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Filter Pills with Counts */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {filterTabs.map((tab) => {
              const count = getTabCount(tab.id);
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    activeFilter === tab.id
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      activeFilter === tab.id
                        ? 'bg-black/20 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs text-slate-400 font-mono">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs font-mono font-semibold text-slate-200 bg-slate-950 border border-white/15 rounded-lg px-2.5 py-1.5 focus:outline-hidden focus:border-cyan-400 cursor-pointer"
            >
              <option value="match">Best AI Match</option>
              <option value="budget_asc">Lowest Budget (₹)</option>
              <option value="budget_desc">Highest Budget (₹)</option>
              <option value="style">Most Stylish</option>
            </select>
          </div>
        </div>

        {/* Color Palette Filter Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full pt-2 border-t border-white/10 pb-0.5">
          <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
            <Palette className="w-3.5 h-3.5 text-cyan-400" />
            COLOR:
          </span>
          {colorOptions.map((c) => {
            const isSelected = colorFilter === c.id;
            const count = getColorCount(c.id);
            if (count === 0 && c.id !== 'all') return null;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setColorFilter(c.id)}
                className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                    : 'bg-slate-900/60 border border-white/10 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {c.id !== 'all' && (
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/30 shrink-0"
                    style={{ backgroundColor: c.hex }}
                  />
                )}
                <span>{c.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? 'bg-cyan-500 text-black font-bold' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Store Filter Tabs & Available Now Switch */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
              Store Network:
            </span>
            {[
              { id: 'all', label: 'All Stores' },
              { id: 'myntra', label: 'Myntra Deals', color: '#FF3F6C' },
              { id: 'flipkart', label: 'Flipkart Assured', color: '#2874F0' },
              { id: 'ajio', label: 'Ajio Deals', color: '#2C4152' },
              { id: 'tatacliq', label: 'Tata CLiQ Luxe', color: '#8B5CF6' }
            ].map((st) => {
              const count = getStoreCount(st.id);
              const isSelected = storeFilter === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setStoreFilter(st.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-slate-800 border border-cyan-500/40 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.25)]'
                      : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/10 hover:bg-slate-800'
                  }`}
                >
                  {st.color && (
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: st.color }}
                    />
                  )}
                  <span>{st.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected
                        ? 'bg-cyan-500 text-black font-bold'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAvailableNowOnly(!availableNowOnly)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              availableNowOnly
                ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'bg-slate-900/60 text-slate-400 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/30'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${availableNowOnly ? 'bg-emerald-400 shadow-[0_0_6px_#34D399]' : 'bg-emerald-500 animate-pulse'}`} />
            <span>Live Stock Only</span>
          </button>
        </div>
      </div>

      {/* Outfits Grid */}
      {sortedOutfits.length > 0 ? (
        <div className="space-y-8">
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
                  onOpenVisualStyler={onOpenVisualStyler}
                  onOpenChat={onOpenChat}
                />
              );
            })}
          </div>

          {/* Bottom Add More Outfits Banner */}
          <div className="p-8 rounded-3xl bg-white border border-[#EBE7E0] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-base font-bold text-[#1A1918] flex items-center justify-center sm:justify-start gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A880]" />
                Looking for even more outfit variety?
              </h3>
              <p className="text-xs text-neutral-500">
                Generate more distinct outfit looks or build your own custom look from 70+ demo items.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {onOpenOutfitBuilder && (
                <button
                  type="button"
                  onClick={onOpenOutfitBuilder}
                  className="px-4 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Build Custom Look</span>
                </button>
              )}
              {onGenerateMore && (
                <button
                  type="button"
                  onClick={onGenerateMore}
                  disabled={isGeneratingMore}
                  className="px-5 py-2.5 bg-[#1A1918] hover:bg-black text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors disabled:opacity-50"
                >
                  {isGeneratingMore ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C5A880]" />
                      <span>Generating More...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>+ Generate 4 More Looks</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-neutral-200 p-8 space-y-3">
          <Sparkles className="w-8 h-8 text-[#C5A880] mx-auto" />
          <h3 className="font-semibold text-neutral-800 text-base">No outfits match this filter</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto">
            Try switching to 'All Looks' or adjust your style preferences.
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
