import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getCatalogApi } from '../services/api';
import { Shirt, Layers, Search, Filter, RefreshCw, Tag, Sparkles } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface CatalogViewerProps {
  onCompleteLook: (productId: string) => void;
}

export const CatalogViewer: React.FC<CatalogViewerProps> = ({ onCompleteLook }) => {
  const [items, setItems] = useState<Product[]>([]);
  const [filteredItems, setFilteredItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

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

    if (selectedGender !== 'all') {
      result = result.filter(
        (it) => it.gender === selectedGender || it.gender === 'unisex'
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter(
        (it) => it.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (it) =>
          it.name.toLowerCase().includes(q) ||
          it.color.toLowerCase().includes(q) ||
          it.description.toLowerCase().includes(q) ||
          it.style.some((s) => s.toLowerCase().includes(q))
      );
    }

    setFilteredItems(result);
  }, [selectedGender, selectedCategory, searchQuery, items]);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2">
          <Shirt className="w-5 h-5 text-[#C5A880]" />
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">
            Local Style Reference
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#1A1918] font-semibold">
          Demo Fashion Catalog
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto">
          Explore our local demo wardrobe of curated pieces. Every garment serves as a style reference with zero external shopping links.
        </p>
        <DemoBadge label="Demo Fashion Only • No External E-Commerce" variant="gold" />
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#EBE7E0] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Gender Filter */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            {['all', 'men', 'women', 'unisex'].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGender(g)}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedGender === g
                    ? 'bg-[#1A1918] text-white shadow-xs'
                    : 'text-neutral-600 hover:bg-neutral-100 bg-neutral-50'
                }`}
              >
                {g === 'all' ? 'All' : g}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by color, fabric, style..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-hidden focus:border-[#C5A880]"
            />
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1A1918] text-white'
                  : 'bg-[#FAF8F5] text-neutral-700 hover:bg-neutral-200 border border-neutral-200/80'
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
          <RefreshCw className="w-8 h-8 animate-spin text-[#C5A880] mx-auto mb-2" />
          <p className="text-xs text-neutral-400">Loading catalog items...</p>
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#EBE7E0] overflow-hidden hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-4/5 bg-neutral-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <DemoBadge label="Demo Product" variant="subtle" size="sm" />
                  </div>
                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="px-2.5 py-1 rounded-full bg-black/75 text-white text-xs font-bold backdrop-blur-xs">
                      ₹{item.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400">
                    <span>{item.category}</span>
                    <span className="capitalize">{item.gender}</span>
                  </div>
                  <h4 className="text-xs font-bold text-neutral-900 line-clamp-1">{item.name}</h4>
                  <p className="text-[11px] text-neutral-500 line-clamp-2">{item.description}</p>
                </div>
              </div>

              <div className="p-3.5 pt-0">
                <button
                  type="button"
                  onClick={() => onCompleteLook(item.id)}
                  className="w-full py-2 px-3 rounded-xl border border-neutral-300 hover:border-[#1A1918] bg-white hover:bg-neutral-50 text-[11px] font-semibold text-neutral-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Complete Look Around This</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-neutral-200 p-8 space-y-2">
          <p className="text-sm font-semibold text-neutral-700">No demo products match your search</p>
          <p className="text-xs text-neutral-400">Try resetting filters or searching for another term.</p>
        </div>
      )}
    </div>
  );
};
