import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getCatalogApi } from '../services/api';
import { Shirt, Layers, Search, Filter, RefreshCw, ShoppingBag, ExternalLink, Sparkles } from 'lucide-react';
import { DemoBadge } from './DemoBadge';
import { StoreCompareModal } from './StoreCompareModal';

interface CatalogViewerProps {
  onCompleteLook: (productId: string) => void;
}

export const CatalogViewer: React.FC<CatalogViewerProps> = ({ onCompleteLook }) => {
  const [items, setItems] = useState<Product[]>([]);
  const [filteredItems, setFilteredItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedStore, setSelectedStore] = useState<string>('all');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [compareProduct, setCompareProduct] = useState<Product | null>(null);

  useEffect(() => {
    loadCatalog();
  }, []);

  const loadCatalog = async () => {
    setLoading(true);
    try {
      const data = await getCatalogApi();
      setItems(data);
      setFilteredItems(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = [...items];

    // Gender filter
    if (selectedGender !== 'all') {
      result = result.filter(
        (it) => it.gender === selectedGender || it.gender === 'unisex'
      );
    }

    // Store filter
    if (selectedStore !== 'all') {
      result = result.filter((it) => {
        const primary = (it.store || '').toLowerCase();
        const hasOffer = (it.store_offers || []).some(
          (o) => o.store_id.toLowerCase() === selectedStore.toLowerCase()
        );
        return primary === selectedStore.toLowerCase() || hasOffer;
      });
    }

    // Age Group filter
    if (selectedAgeGroup !== 'all') {
      result = result.filter((it) => {
        const groups = (it.age_groups || []).map((g) => g.toLowerCase());
        return groups.includes(selectedAgeGroup.toLowerCase());
      });
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(
        (it) => it.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (it) =>
          it.name.toLowerCase().includes(q) ||
          (it.brand || '').toLowerCase().includes(q) ||
          it.color.toLowerCase().includes(q) ||
          it.description.toLowerCase().includes(q) ||
          it.style.some((s) => s.toLowerCase().includes(q))
      );
    }

    setFilteredItems(result);
  }, [selectedGender, selectedStore, selectedAgeGroup, selectedCategory, searchQuery, items]);

  const categories = [
    'all',
    'Shirt',
    'T-Shirt',
    'Trousers',
    'Jeans',
    'Jackets',
    'Kurtas',
    'Kurtis',
    'Dresses',
    'Sarees',
    'Sneakers',
    'Shoes',
    'Watches',
    'Accessories',
  ];

  const stores = [
    { id: 'all', label: 'All Stores' },
    { id: 'flipkart', label: 'Flipkart', color: '#2874F0' },
    { id: 'myntra', label: 'Myntra', color: '#FF3F6C' },
    { id: 'ajio', label: 'Ajio', color: '#2C4152' },
    { id: 'tatacliq', label: 'Tata CLiQ', color: '#000000' },
  ];

  const ageGroups = [
    { id: 'all', label: 'All Ages' },
    { id: 'teens', label: 'Teens (13–19)' },
    { id: 'young_adult', label: 'Young Adult (20–29)' },
    { id: 'mid_adult', label: 'Mid Adult (30–45)' },
    { id: 'mature', label: 'Mature (45+)' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-slate-100">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2">
          <Shirt className="w-5 h-5 text-cyan-400" />
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-mono">
            Multi-Store Fashion Matrix
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-indigo-300">
          Curated Wardrobe & Shopping APIs
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          Explore synchronized fashion assets across Flipkart, Myntra, Ajio & Tata CLiQ with live telemetry stock verification.
        </p>
        <div className="flex items-center justify-center gap-2 flex-wrap pt-1">
          <DemoBadge label="Flipkart & Myntra Live" variant="gold" />
          <DemoBadge label="Available Now Verified" variant="subtle" />
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#0D121F]/80 backdrop-blur-xl p-5 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] space-y-4">
        {/* Row 1: Search & Gender */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Gender Filter */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1 font-mono">Gender:</span>
            {['all', 'men', 'women', 'unisex'].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGender(g)}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedGender === g
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                    : 'text-slate-400 hover:text-slate-200 bg-slate-900/60 border border-white/5 hover:border-white/15'
                }`}
              >
                {g === 'all' ? 'All' : g}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by brand, item, color, style..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950/70 border border-white/10 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Row 2: Store Filters & Age Group Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-white/10">
          {/* Store Filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1 font-mono">
              <ShoppingBag className="w-3 h-3 text-cyan-400" />
              Store:
            </span>
            {stores.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedStore(s.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedStore === s.id
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800 border border-white/10'
                }`}
              >
                {s.color && (
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: s.color }}
                  />
                )}
                <span>{s.label}</span>
              </button>
            ))}
          </div>

          {/* Age Group Filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1 font-mono">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              Age:
            </span>
            {ageGroups.map((ag) => (
              <button
                key={ag.id}
                onClick={() => setSelectedAgeGroup(ag.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedAgeGroup === ag.id
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800 border border-white/10'
                }`}
              >
                {ag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 3: Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                  : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800 border border-white/10'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Catalog Items */}
      {loading ? (
        <div className="text-center py-20">
          <RefreshCw className="w-8 h-8 animate-spin text-cyan-400 mx-auto mb-2" />
          <p className="text-xs text-slate-400 font-mono">Synchronizing catalog feed...</p>
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredItems.map((item) => {
            const primaryStore = item.store || 'Myntra';
            const storeColor = primaryStore.toLowerCase() === 'ajio' ? '#2C4152' : '#FF3F6C';
            return (
              <div
                key={item.id}
                className="bg-[#0D121F]/80 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-4/5 bg-slate-950 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D121F] via-transparent to-black/30 pointer-events-none" />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1 flex-wrap">
                      <span
                        className="px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-wider shadow-sm"
                        style={{ backgroundColor: storeColor }}
                      >
                        {primaryStore}
                      </span>
                      {item.discount && (
                        <span className="px-2 py-0.5 rounded bg-black/80 text-cyan-300 text-[10px] font-bold font-mono border border-cyan-500/30">
                          {item.discount}
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-2.5 right-2.5">
                      <span className="px-2.5 py-1 rounded-full bg-slate-950/90 text-cyan-400 text-xs font-extrabold backdrop-blur-md border border-cyan-500/30 font-mono">
                        ₹{item.price.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span className="font-semibold text-cyan-400">{item.brand || item.category}</span>
                      <span className="capitalize text-slate-400">{item.gender}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-100 line-clamp-1">{item.name}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <div className="p-3.5 pt-0 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCompareProduct(item)}
                      className="flex-1 py-1.5 px-2 rounded-xl border border-white/10 hover:border-cyan-500/40 bg-slate-900/80 hover:bg-slate-800 text-[10px] font-bold text-slate-200 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3 text-cyan-400" />
                      <span>Compare Stores</span>
                    </button>

                    {item.store_url && (
                      <a
                        href={item.store_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-1.5 px-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-[10px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                        title={`Buy on ${primaryStore}`}
                      >
                        <span>Buy</span>
                        <ExternalLink className="w-2.5 h-2.5 stroke-[2.5]" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onCompleteLook(item.id)}
                    className="w-full py-1.5 px-3 rounded-xl border border-white/10 hover:border-cyan-500/40 bg-slate-950/60 hover:bg-slate-900 text-[11px] font-bold text-cyan-300 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Complete Look</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#0D121F]/80 rounded-3xl border border-white/10 p-8 space-y-2 backdrop-blur-xl">
          <p className="text-sm font-semibold text-slate-200">No products match your telemetry filters</p>
          <p className="text-xs text-slate-500">Try switching Store, Age group, or Gender options.</p>
        </div>
      )}

      {/* Multi-Store Comparison Modal */}
      <StoreCompareModal
        isOpen={!!compareProduct}
        onClose={() => setCompareProduct(null)}
        product={compareProduct}
      />
    </div>
  );
};
