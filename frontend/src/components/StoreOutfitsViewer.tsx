import React, { useState, useEffect } from 'react';
import type { StoreOutfit, StoreFacets, Outfit } from '../types';
import { getStoreOutfitsApi, getStoreOutfitFacetsApi } from '../services/api';
import { Search, ShoppingBag, Bookmark, BookmarkCheck, SlidersHorizontal, Sparkles, ArrowUpDown, ChevronLeft, ChevronRight, RefreshCw, Star, Tag, Info } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface StoreOutfitsViewerProps {
  onSaveToggle: (outfit: Outfit) => void;
  savedOutfits: Outfit[];
  onCustomize?: (outfit: Outfit) => void;
  onCompleteMyLook?: (productId: string) => void;
}

export const StoreOutfitsViewer: React.FC<StoreOutfitsViewerProps> = ({
  onSaveToggle,
  savedOutfits,
  onCustomize,
  onCompleteMyLook,
}) => {
  const [outfits, setOutfits] = useState<StoreOutfit[]>([]);
  const [facets, setFacets] = useState<StoreFacets | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedStore, setSelectedStore] = useState<string>('all');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedSort, setSelectedSort] = useState<string>('trending');
  const [availableNowOnly, setAvailableNowOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);

  useEffect(() => {
    loadFacets();
  }, []);

  useEffect(() => {
    loadOutfits();
  }, [selectedStore, selectedStyle, selectedGender, selectedSort, availableNowOnly, currentPage]);

  const loadFacets = async () => {
    try {
      const data = await getStoreOutfitFacetsApi();
      setFacets(data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadOutfits = async () => {
    setLoading(true);
    try {
      const res = await getStoreOutfitsApi({
        store: selectedStore,
        style: selectedStyle,
        gender: selectedGender,
        sort_by: selectedSort,
        search: searchQuery,
        available_now_only: availableNowOnly,
        page: currentPage,
        limit: 12,
      });
      setOutfits(res.outfits);
      setTotalPages(res.total_pages);
      setTotalCount(res.total);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    loadOutfits();
  };

  const isSaved = (outfitId: string, outfitName: string) => {
    return savedOutfits.some((s) => s.id === outfitId || s.name === outfitName);
  };

  const getStoreBadgeColor = (store: string) => {
    if (store === 'flipkart') return 'bg-[#2874F0] text-white';
    if (store === 'myntra') return 'bg-[#FF3F6C] text-white';
    if (store === 'ajio') return 'bg-[#2C4152] text-white';
    return 'bg-[#1A1918] text-white';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      {/* Header & Badges */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center gap-1 font-mono">
              <ShoppingBag className="w-3 h-3 text-cyan-400" />
              Store Telemetry Feed
            </span>
            <DemoBadge label="LIVE STORE SYNC" variant="subtle" />
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-indigo-300 tracking-tight">
            Myntra, Flipkart & Ajio Fashion Outfits
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl font-light leading-relaxed">
            Browse and explore over <strong className="font-semibold text-slate-200">200+ unique curated complete looks</strong> across Men, Women, and Unisex from leading fashion brands like Roadster, Metronaut, HRX, FabIndia, Biba, W, Superdry, and Mango. Real store links with live stock verification.
          </p>
        </div>

        {/* Total stats pill */}
        <div className="flex items-center gap-3 self-start md:self-auto bg-slate-900/80 border border-white/10 px-4 py-2.5 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.15)] backdrop-blur-xl">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-xs text-slate-400 font-medium font-mono">Available Ensembles</div>
            <div className="text-base font-extrabold text-cyan-300 font-mono">{facets?.total_outfits || 216} Outfits</div>
          </div>
        </div>
      </div>

      {/* Store Filter Tabs & Available Now Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => { setSelectedStore('all'); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedStore === 'all'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'bg-slate-900/60 border border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            All Stores ({facets?.total_outfits || 180})
          </button>

          <button
            onClick={() => { setSelectedStore('flipkart'); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              selectedStore === 'flipkart'
                ? 'bg-[#2874F0] text-white shadow-[0_0_15px_rgba(40,116,240,0.4)]'
                : 'bg-slate-900/60 border border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#2874F0]" />
            Flipkart Assured ({facets?.stores?.['flipkart'] || 55})
          </button>

          <button
            onClick={() => { setSelectedStore('myntra'); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              selectedStore === 'myntra'
                ? 'bg-[#FF3F6C] text-white shadow-[0_0_15px_rgba(255,63,108,0.4)]'
                : 'bg-slate-900/60 border border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#FF3F6C]" />
            Myntra Picks ({facets?.stores?.['myntra'] || 58})
          </button>

          <button
            onClick={() => { setSelectedStore('ajio'); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              selectedStore === 'ajio'
                ? 'bg-[#2C4152] text-white shadow-[0_0_15px_rgba(44,65,82,0.4)]'
                : 'bg-slate-900/60 border border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#2C4152]" />
            Ajio Trends ({facets?.stores?.['ajio'] || 55})
          </button>

          <button
            onClick={() => { setSelectedStore('tatacliq'); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              selectedStore === 'tatacliq'
                ? 'bg-slate-800 text-cyan-300 border border-cyan-400 shadow-sm'
                : 'bg-slate-900/60 border border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            Tata CLiQ Luxe ({facets?.stores?.['tatacliq'] || 12})
          </button>
        </div>

        <button
          onClick={() => { setAvailableNowOnly(!availableNowOnly); setCurrentPage(1); }}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            availableNowOnly
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
              : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800 border border-white/10'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${availableNowOnly ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
          <span>Available Now Only</span>
        </button>
      </div>

      {/* Search & Style Filter Toolbar */}
      <div className="bg-[#0D121F]/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search brands (Roadster, FabIndia, HRX, Biba...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-cyan-400"
          />
        </form>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Gender */}
          <select
            value={selectedGender}
            onChange={(e) => { setSelectedGender(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 text-xs rounded-xl bg-slate-950/70 border border-white/10 text-slate-200 focus:outline-hidden focus:border-cyan-400"
          >
            <option value="all">All Genders</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="unisex">Unisex</option>
          </select>

          {/* Style */}
          <select
            value={selectedStyle}
            onChange={(e) => { setSelectedStyle(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 text-xs rounded-xl bg-slate-950/70 border border-white/10 text-slate-200 focus:outline-hidden focus:border-cyan-400"
          >
            <option value="all">All Styles</option>
            <option value="Streetwear">Streetwear</option>
            <option value="Traditional">Traditional / Festive</option>
            <option value="Smart Casual">Smart Casual</option>
            <option value="Formal">Formal</option>
            <option value="Casual">Casual</option>
            <option value="Party">Party / Evening</option>
            <option value="Minimalist">Minimalist</option>
          </select>

          {/* Sort By */}
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-950/70 border border-white/10 text-slate-200 focus:outline-hidden focus:border-cyan-400"
          >
            <option value="trending">Most Trending</option>
            <option value="rating">Top Rated</option>
            <option value="discount">Highest Discount</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Outfits Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-3">
          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
          <p className="text-xs text-slate-400 font-medium font-mono">Synchronizing store telemetry...</p>
        </div>
      ) : outfits.length === 0 ? (
        <div className="text-center py-16 bg-[#0D121F]/80 rounded-2xl border border-white/10 p-8 backdrop-blur-xl">
          <p className="text-base font-semibold text-slate-200">No outfits matched your filters</p>
          <p className="text-xs text-slate-500 mt-1">Try resetting your search query or filter options.</p>
          <button
            onClick={() => {
              setSelectedStore('all');
              setSelectedStyle('all');
              setSelectedGender('all');
              setSearchQuery('');
              setCurrentPage(1);
            }}
            className="mt-4 px-4 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400 cursor-pointer transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outfits.map((outfit) => {
            const saved = isSaved(outfit.id, outfit.name);
            return (
              <div
                key={outfit.id}
                className="bg-[#0D121F]/85 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-lg hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Image Hero with Store Badge */}
                  <div className="relative h-56 w-full bg-slate-950 overflow-hidden">
                    <img
                      src={outfit.image}
                      alt={outfit.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D121F] via-transparent to-black/40 pointer-events-none" />

                    {/* Top Store Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${getStoreBadgeColor(outfit.store)} shadow-sm`}>
                        {outfit.store_badge}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-950/80 text-cyan-300 backdrop-blur-md border border-cyan-500/30 font-mono">
                        {outfit.discount}
                      </span>
                      {outfit.available_now && (
                        <span className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 shadow-sm font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Available Now</span>
                        </span>
                      )}
                    </div>

                    {/* Save Button */}
                    <button
                      onClick={() => onSaveToggle(outfit)}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                        saved
                          ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                          : 'bg-slate-900/80 text-slate-200 hover:bg-slate-800 border border-white/10'
                      }`}
                      title={saved ? 'Remove from Saved Looks' : 'Save to Wardrobe'}
                    >
                      {saved ? <BookmarkCheck className="w-4 h-4 text-slate-950" /> : <Bookmark className="w-4 h-4" />}
                    </button>

                    {/* Bottom Title & Price */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider font-mono">
                        {outfit.style} • {outfit.occasion}
                      </div>
                      <h3 className="font-editorial text-lg font-bold truncate text-slate-100">
                        {outfit.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5 font-mono">
                        <span className="text-sm font-extrabold text-cyan-400">₹{outfit.total_price.toLocaleString()}</span>
                        <span className="text-xs text-slate-500 line-through">₹{outfit.original_price.toLocaleString()}</span>
                        <span className="text-[10px] text-amber-400 font-semibold flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-amber-400" /> {outfit.rating} ({outfit.review_count})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Components breakdown (Top, Bottom, Shoes) */}
                  <div className="p-4 space-y-3">
                    <div className="grid grid-cols-3 gap-2">
                      {/* Top */}
                      <div className="p-2 rounded-xl bg-slate-950/60 border border-white/5 flex flex-col items-center text-center">
                        <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">Upper</span>
                        <span className="text-[11px] font-semibold text-slate-200 truncate w-full mt-0.5">
                          {outfit.top.name}
                        </span>
                        <span className="text-[10px] text-cyan-400 font-mono">₹{outfit.top.price}</span>
                      </div>

                      {/* Bottom / One-Piece */}
                      <div className="p-2 rounded-xl bg-slate-950/60 border border-white/5 flex flex-col items-center text-center">
                        <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">{outfit.bottom ? 'Bottom' : 'Silhouette'}</span>
                        <span className="text-[11px] font-semibold text-slate-200 truncate w-full mt-0.5">
                          {outfit.bottom?.name || 'One-Piece Drape'}
                        </span>
                        <span className="text-[10px] text-cyan-400 font-mono">{outfit.bottom ? `₹${outfit.bottom.price}` : 'Full Length'}</span>
                      </div>

                      {/* Footwear */}
                      <div className="p-2 rounded-xl bg-slate-950/60 border border-white/5 flex flex-col items-center text-center">
                        <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">Footwear</span>
                        <span className="text-[11px] font-semibold text-slate-200 truncate w-full mt-0.5">
                          {outfit.shoes.name}
                        </span>
                        <span className="text-[10px] text-cyan-400 font-mono">₹{outfit.shoes.price}</span>
                      </div>
                    </div>

                    {/* Stylist Rationale */}
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-light">
                      {outfit.why_this_works}
                    </p>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-4 pt-0 border-t border-white/5 mt-2 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSaveToggle(outfit)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      saved
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                    }`}
                  >
                    {saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                    {saved ? 'Saved' : 'Save Look'}
                  </button>

                  {onCustomize && (
                    <button
                      onClick={() => onCustomize(outfit)}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-white/10 hover:border-cyan-500/40 hover:bg-slate-800 text-slate-200 cursor-pointer transition-colors"
                    >
                      Customize
                    </button>
                  )}

                  {onCompleteMyLook && outfit.top && (
                    <button
                      onClick={() => onCompleteMyLook(outfit.top.id)}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-cyan-950/40 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-950/70 cursor-pointer transition-colors"
                      title="Inspect piece combinations"
                    >
                      Inspect
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-white/10 pt-6">
          <div className="text-xs text-slate-400 font-mono">
            Showing Page <strong className="font-semibold text-slate-200">{currentPage}</strong> of <strong className="font-semibold text-slate-200">{totalPages}</strong> ({totalCount} outfits)
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-xl border border-white/10 bg-slate-900 text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold px-2 text-cyan-400">{currentPage}</span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl border border-white/10 bg-slate-900 text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
