import React, { useState, useEffect } from 'react';
import { Product, Outfit } from '../types';
import { getCatalogApi } from '../services/api';
import { buildCustomOutfitApi } from '../services/api';
import { X, Plus, Sparkles, Shirt, Check, Layers, Slash } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface OutfitBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOutfitCreated: (outfit: Outfit) => void;
  gender?: 'men' | 'women' | 'unisex';
}

export const OutfitBuilderModal: React.FC<OutfitBuilderModalProps> = ({
  isOpen,
  onClose,
  onOutfitCreated,
  gender = 'men',
}) => {
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedTop, setSelectedTop] = useState<Product | null>(null);
  const [selectedBottom, setSelectedBottom] = useState<Product | null>(null);
  const [selectedShoes, setSelectedShoes] = useState<Product | null>(null);
  const [selectedAcc, setSelectedAcc] = useState<Product | null>(null);

  const [activeTab, setActiveTab] = useState<'tops' | 'bottoms' | 'shoes' | 'accessories'>('tops');
  const [outfitName, setOutfitName] = useState<string>('Custom Curated Look');
  const [selectedStyle, setSelectedStyle] = useState<string>('Smart Casual');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Daily Wear');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getCatalogApi()
        .then((items) => {
          setCatalog(items);
          const allowedGenders = [gender, 'unisex'];
          const filtered = items.filter((it) => allowedGenders.includes(it.gender));
          
          const tops = filtered.filter((i) => ['shirt', 't-shirt', 'kurta', 'kurtis', 'jacket', 'sarees', 'dresses'].includes(i.category.toLowerCase()));
          const bottoms = filtered.filter((i) => ['trousers', 'jeans', 'skirts', 'shorts'].includes(i.category.toLowerCase()));
          const shoes = filtered.filter((i) => ['shoes', 'sneakers', 'sandals'].includes(i.category.toLowerCase()));
          const accs = filtered.filter((i) => ['accessories', 'watches', 'bags', 'jewelry'].includes(i.category.toLowerCase()));

          if (tops.length > 0 && !selectedTop) {
            const initTop = tops[0];
            setSelectedTop(initTop);
            const isOnePiece = ['sarees', 'dresses'].includes(initTop.category.toLowerCase());
            if (bottoms.length > 0 && !selectedBottom && !isOnePiece) {
              setSelectedBottom(bottoms[0]);
            }
          }
          if (shoes.length > 0 && !selectedShoes) setSelectedShoes(shoes[0]);
          if (accs.length > 0 && !selectedAcc) setSelectedAcc(accs[0]);
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, gender]);

  if (!isOpen) return null;

  const allowedGenders = [gender, 'unisex'];
  const eligibleProducts = catalog.filter((it) => allowedGenders.includes(it.gender));

  const tops = eligibleProducts.filter((i) => ['shirt', 't-shirt', 'kurta', 'kurtis', 'jacket', 'sarees', 'dresses'].includes(i.category.toLowerCase()));
  const bottoms = eligibleProducts.filter((i) => ['trousers', 'jeans', 'skirts', 'shorts'].includes(i.category.toLowerCase()));
  const shoes = eligibleProducts.filter((i) => ['shoes', 'sneakers', 'sandals'].includes(i.category.toLowerCase()));
  const accessories = eligibleProducts.filter((i) => ['accessories', 'watches', 'bags', 'jewelry'].includes(i.category.toLowerCase()));

  const isOnePieceTop = Boolean(
    selectedTop && ['sarees', 'dresses'].includes(selectedTop.category.toLowerCase())
  );

  const totalCost = (selectedTop?.price || 0) + (isOnePieceTop ? 0 : (selectedBottom?.price || 0)) + (selectedShoes?.price || 0) + (selectedAcc?.price || 0);

  const handleBuildOutfit = async () => {
    if (!selectedTop) return;
    setIsSubmitting(true);
    try {
      const outfit = await buildCustomOutfitApi({
        top_id: selectedTop.id,
        bottom_id: isOnePieceTop ? null : (selectedBottom?.id || null),
        shoes_id: selectedShoes?.id || null,
        accessory_id: selectedAcc?.id || null,
        name: outfitName.trim() || 'Custom Curated Look',
        occasion: selectedOccasion,
        style: selectedStyle,
      });
      onOutfitCreated(outfit);
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentTabItems =
    activeTab === 'tops'
      ? tops
      : activeTab === 'bottoms'
      ? bottoms
      : activeTab === 'shoes'
      ? shoes
      : accessories;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D121F]/95 w-full max-w-4xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92vh] backdrop-blur-2xl text-slate-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              <Plus className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                Outfit Builder — Add Custom Ensemble
                <DemoBadge label="Fashion Lab" variant="subtle" size="sm" />
              </h3>
              <p className="text-[11px] text-slate-400">
                Mix & match garments from your catalog to synthesize a new outfit ensemble.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-100 cursor-pointer transition-colors border border-transparent hover:border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Builder Body: 2 Columns */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Column: Item Pickers (7 Cols) */}
          <div className="lg:col-span-7 p-6 space-y-4">
            {/* Category Selector Tabs */}
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-950/60 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('tops')}
                className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'tops' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tops / Sarees ({tops.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('bottoms')}
                className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'bottoms' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Bottoms {isOnePieceTop ? '(Optional)' : `(${bottoms.length})`}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('shoes')}
                className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'shoes' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Shoes ({shoes.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('accessories')}
                className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'accessories' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Acc ({accessories.length})
              </button>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="text-center py-12 text-xs text-slate-400">Loading catalog items...</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[360px] overflow-y-auto pr-1">
                {/* Explicit Empty Slot / None Option for Bottoms, Shoes, Accessories */}
                {activeTab !== 'tops' && (
                  <div
                    onClick={() => {
                      if (activeTab === 'bottoms') setSelectedBottom(null);
                      else if (activeTab === 'shoes') setSelectedShoes(null);
                      else setSelectedAcc(null);
                    }}
                    className={`relative p-2.5 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center text-center group min-h-[170px] ${
                      (activeTab === 'bottoms' && !selectedBottom) ||
                      (activeTab === 'shoes' && !selectedShoes) ||
                      (activeTab === 'accessories' && !selectedAcc)
                        ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                        : 'border-white/15 bg-slate-950/40 hover:border-white/30 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center mb-2 border border-white/10 group-hover:border-cyan-400/40 transition-colors">
                      <Slash className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span className="text-xs font-bold text-slate-100 block">
                      {activeTab === 'bottoms'
                        ? (isOnePieceTop ? 'No Bottom (One-Piece)' : 'Leave Bottom Empty')
                        : activeTab === 'shoes'
                        ? 'Leave Footwear Empty'
                        : 'No Accessory'}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1 leading-tight px-1">
                      {activeTab === 'bottoms'
                        ? (isOnePieceTop ? 'Saree / Dress is a full drape' : 'Leave lower garment empty')
                        : 'Leave this slot empty'}
                    </span>
                    {((activeTab === 'bottoms' && !selectedBottom) ||
                      (activeTab === 'shoes' && !selectedShoes) ||
                      (activeTab === 'accessories' && !selectedAcc)) && (
                      <span className="mt-2 text-[9px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                        Slot Empty
                      </span>
                    )}
                  </div>
                )}

                {currentTabItems.map((item) => {
                  const isSelected =
                    activeTab === 'tops'
                      ? selectedTop?.id === item.id
                      : activeTab === 'bottoms'
                      ? selectedBottom?.id === item.id
                      : activeTab === 'shoes'
                      ? selectedShoes?.id === item.id
                      : selectedAcc?.id === item.id;

                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (activeTab === 'tops') {
                          setSelectedTop(item);
                          if (['sarees', 'dresses'].includes(item.category.toLowerCase())) {
                            setSelectedBottom(null); // Auto-clear bottom for one-piece garments
                          }
                        } else if (activeTab === 'bottoms') {
                          setSelectedBottom(item);
                        } else if (activeTab === 'shoes') {
                          setSelectedShoes(item);
                        } else {
                          setSelectedAcc(item);
                        }
                      }}
                      className={`relative p-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-cyan-400 bg-cyan-950/30 ring-1 ring-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                          : 'border-white/10 bg-slate-900/50 hover:border-white/20'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}
                      <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-950 mb-2 border border-white/10">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-bold text-slate-100 line-clamp-1 block">
                          {item.name}
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-cyan-400 font-mono font-bold">₹{item.price}</span>
                          <span className="text-[9px] text-slate-400 truncate max-w-[65px]">{item.color}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Outfit Preview & Metadata (5 Cols) */}
          <div className="lg:col-span-5 p-6 bg-slate-950/40 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold block font-mono">
                Outfit Synthesis Preview
              </span>

              {/* Selected Items Stack */}
              <div className="space-y-2.5 bg-slate-900/70 p-3.5 rounded-2xl border border-white/10">
                {/* Top */}
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                    {selectedTop && <img src={selectedTop.image} alt="Top" className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block font-mono">Upper Garment</span>
                    <span className="text-xs font-bold text-slate-100 truncate block">
                      {selectedTop?.name || 'Select a top'}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 font-bold">₹{selectedTop?.price || 0}</span>
                </div>

                {/* Bottom */}
                {isOnePieceTop ? (
                  <div className="flex items-center gap-3 pt-2 border-t border-white/10 opacity-85">
                    <div className="w-11 h-11 rounded-lg border border-dashed border-cyan-500/30 bg-cyan-950/20 flex items-center justify-center shrink-0 text-cyan-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-cyan-400 uppercase font-semibold block font-mono">Bottom Wear</span>
                      <span className="text-xs font-semibold text-cyan-200 truncate block">
                        None Required (One-Piece Saree / Dress)
                      </span>
                    </div>
                    <span className="text-[10px] text-cyan-400/70 font-mono italic">Complete</span>
                  </div>
                ) : selectedBottom ? (
                  <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                    <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                      <img src={selectedBottom.image} alt="Bottom" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block font-mono">Bottom Wear</span>
                      <span className="text-xs font-bold text-slate-100 truncate block">
                        {selectedBottom.name}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-cyan-400 font-bold">₹{selectedBottom.price}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedBottom(null)}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Leave bottom slot empty"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 pt-2 border-t border-white/10 opacity-70">
                    <div className="w-11 h-11 rounded-lg border border-dashed border-white/20 bg-slate-950/60 flex items-center justify-center shrink-0 text-slate-500">
                      <Slash className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block font-mono">Bottom Wear</span>
                      <span className="text-xs font-semibold text-slate-400 italic block">
                        Slot Left Empty (No Bottom)
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-500 font-bold">₹0</span>
                  </div>
                )}

                {/* Shoes */}
                {selectedShoes ? (
                  <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                    <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                      <img src={selectedShoes.image} alt="Shoes" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block font-mono">Footwear</span>
                      <span className="text-xs font-bold text-slate-100 truncate block">
                        {selectedShoes.name}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-cyan-400 font-bold">₹{selectedShoes.price}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedShoes(null)}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Leave footwear slot empty"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 pt-2 border-t border-white/10 opacity-70">
                    <div className="w-11 h-11 rounded-lg border border-dashed border-white/20 bg-slate-950/60 flex items-center justify-center shrink-0 text-slate-500">
                      <Slash className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block font-mono">Footwear</span>
                      <span className="text-xs font-semibold text-slate-400 italic block">
                        Slot Left Empty (No Footwear)
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-500 font-bold">₹0</span>
                  </div>
                )}

                {/* Accessory */}
                {selectedAcc && (
                  <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                    <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                      <img src={selectedAcc.image} alt="Accessory" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block font-mono">Accessory</span>
                      <span className="text-xs font-bold text-slate-100 truncate block">{selectedAcc.name}</span>
                    </div>
                    <span className="text-xs font-mono text-cyan-400 font-bold">₹{selectedAcc.price}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedAcc(null)}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Remove accessory"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Total Estimated Budget */}
              <div className="flex items-center justify-between p-3.5 bg-slate-900/90 border border-cyan-500/30 text-white rounded-2xl shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                <span className="text-xs font-medium text-slate-300">Total Reference Budget</span>
                <span className="text-sm font-extrabold text-cyan-300 font-mono">₹{totalCost.toLocaleString()}</span>
              </div>

              {/* Outfit Metadata Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                    Outfit Name
                  </label>
                  <input
                    type="text"
                    value={outfitName}
                    onChange={(e) => setOutfitName(e.target.value)}
                    placeholder="e.g. Minimalist Sunday Espresso"
                    className="w-full px-3 py-2 bg-slate-950/70 border border-white/10 rounded-xl text-xs font-medium text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Style Aesthetic
                    </label>
                    <select
                      value={selectedStyle}
                      onChange={(e) => setSelectedStyle(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-950/70 border border-white/10 rounded-xl text-xs font-medium text-slate-200 focus:outline-hidden focus:border-cyan-400"
                    >
                      <option value="Minimalist">Minimalist</option>
                      <option value="Smart Casual">Smart Casual</option>
                      <option value="Casual">Casual</option>
                      <option value="Streetwear">Streetwear</option>
                      <option value="Formal">Formal</option>
                      <option value="Traditional">Traditional</option>
                      <option value="Party">Party</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Occasion
                    </label>
                    <select
                      value={selectedOccasion}
                      onChange={(e) => setSelectedOccasion(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-950/70 border border-white/10 rounded-xl text-xs font-medium text-slate-200 focus:outline-hidden focus:border-cyan-400"
                    >
                      <option value="Daily Wear">Daily Wear</option>
                      <option value="Office">Office</option>
                      <option value="Date">Date</option>
                      <option value="Party">Party</option>
                      <option value="College">College</option>
                      <option value="Festive">Festive</option>
                      <option value="Travel">Travel</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 rounded-xl cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleBuildOutfit}
                disabled={isSubmitting || !selectedTop}
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer disabled:opacity-40 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                <span>{isSubmitting ? 'Adding...' : 'Add Outfit to Looks'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
