import React, { useState, useEffect } from 'react';
import { Outfit, Product, SaveVsSplurgeResponse } from '../types';
import {
  X,
  Sparkles,
  Sun,
  Sunset,
  Zap,
  Moon,
  Check,
  ShoppingBag,
  Bookmark,
  BookmarkCheck,
  Shirt,
  RefreshCw,
  MessageSquare,
  ChevronRight,
  TrendingDown,
  Crown,
  Box,
  Layers
} from 'lucide-react';
import { DemoBadge } from './DemoBadge';
import { getCatalogApi, getSaveVsSplurgeApi } from '../services/api';
import { ThreeMannequinCanvas } from './ThreeMannequinCanvas';

interface VisualStylerModalProps {
  outfit: Outfit | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveToggle: (outfit: Outfit) => void;
  isSaved: boolean;
  onOpenStoreCompare?: (product: Product) => void;
  onOpenChatWithOutfit?: (outfit: Outfit) => void;
  onOutfitUpdated?: (updated: Outfit) => void;
}

type AmbientLighting = 'daylight' | 'golden_hour' | 'cyberpunk' | 'midnight';
type ActiveSlot = 'top' | 'bottom' | 'shoes' | 'accessory';

export const VisualStylerModal: React.FC<VisualStylerModalProps> = ({
  outfit,
  isOpen,
  onClose,
  onSaveToggle,
  isSaved,
  onOpenStoreCompare,
  onOpenChatWithOutfit,
  onOutfitUpdated,
}) => {
  const [currentOutfit, setCurrentOutfit] = useState<Outfit | null>(outfit);
  const [ambientLight, setAmbientLight] = useState<AmbientLighting>('cyberpunk');
  const [selectedSlot, setSelectedSlot] = useState<ActiveSlot>('top');
  const [catalogAlternatives, setCatalogAlternatives] = useState<Product[]>([]);
  const [isLoadingAlternatives, setIsLoadingAlternatives] = useState(false);
  const [svsData, setSvsData] = useState<SaveVsSplurgeResponse | null>(null);
  const [activeTier, setActiveTier] = useState<'curated' | 'dupe' | 'splurge'>('curated');
  const [canvasMode, setCanvasMode] = useState<'3d' | 'cards'>('3d');

  useEffect(() => {
    if (outfit) {
      setCurrentOutfit(outfit);
      setActiveTier(outfit.tier || 'curated');
      loadSaveVsSplurge(outfit);
    }
  }, [outfit]);

  const loadSaveVsSplurge = async (targetOutfit: Outfit) => {
    try {
      const res = await getSaveVsSplurgeApi(targetOutfit);
      setSvsData(res);
    } catch (e) {
      console.error('Failed to calculate Save vs Splurge:', e);
    }
  };

  useEffect(() => {
    if (!isOpen || !currentOutfit) return;
    loadSlotAlternatives(selectedSlot);
  }, [selectedSlot, currentOutfit?.id, isOpen]);

  const loadSlotAlternatives = async (slot: ActiveSlot) => {
    if (!currentOutfit) return;
    setIsLoadingAlternatives(true);
    try {
      const gender = currentOutfit.top?.gender || 'men';
      const category =
        slot === 'top'
          ? (currentOutfit.is_one_piece ? 'dresses' : 'shirt')
          : slot === 'bottom'
          ? 'trousers'
          : slot === 'shoes'
          ? 'shoes'
          : 'accessories';

      const items = await getCatalogApi({ gender, category });
      const currentId =
        slot === 'top'
          ? currentOutfit.top?.id
          : slot === 'bottom'
          ? currentOutfit.bottom?.id
          : slot === 'shoes'
          ? currentOutfit.shoes?.id
          : currentOutfit.accessory?.id;

      setCatalogAlternatives(items.filter((it) => it.id !== currentId).slice(0, 8));
    } catch (e) {
      console.error('Failed to load slot alternatives', e);
    } finally {
      setIsLoadingAlternatives(false);
    }
  };

  if (!isOpen || !currentOutfit) return null;

  const isOnePiece = Boolean(
    currentOutfit.is_one_piece ||
      !currentOutfit.bottom ||
      ['dresses', 'sarees'].includes(currentOutfit.top?.category?.toLowerCase() || '')
  );

  const handleSwapItem = (item: Product) => {
    const updated = { ...currentOutfit };
    if (selectedSlot === 'top') {
      updated.top = item;
      const isNowOnePiece = ['dresses', 'sarees'].includes(item.category.toLowerCase());
      updated.is_one_piece = isNowOnePiece;
      if (isNowOnePiece) updated.bottom = null;
    } else if (selectedSlot === 'bottom') {
      updated.bottom = item;
      updated.is_one_piece = false;
    } else if (selectedSlot === 'shoes') {
      updated.shoes = item;
    } else if (selectedSlot === 'accessory') {
      updated.accessory = item;
    }

    const items = [updated.top, updated.bottom, updated.shoes, updated.accessory].filter(Boolean) as Product[];
    updated.estimated_budget = items.reduce((sum, it) => sum + (it.price || 0), 0);
    updated.why_this_works = `Restyled on Visual Styler Canvas: dynamically harmonized with ${item.name}.`;

    setCurrentOutfit(updated);
    onOutfitUpdated?.(updated);
  };

  const handleTierSwitch = (tier: 'curated' | 'dupe' | 'splurge') => {
    setActiveTier(tier);
    if (!svsData) return;
    let chosen: Outfit;
    if (tier === 'dupe') chosen = svsData.save_dupe;
    else if (tier === 'splurge') chosen = svsData.splurge;
    else chosen = svsData.curated;

    setCurrentOutfit(chosen);
    onOutfitUpdated?.(chosen);
  };

  // Lighting profiles styling
  const lightingThemes = {
    daylight: {
      bg: 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950',
      aura: 'from-cyan-400/10 via-sky-500/5 to-transparent',
      border: 'border-white/10',
      accentGlow: 'shadow-[0_0_40px_rgba(255,255,255,0.08)]',
      label: 'Daylight Minimal',
      icon: Sun,
    },
    golden_hour: {
      bg: 'bg-gradient-to-b from-amber-950/40 via-slate-950 to-slate-950',
      aura: 'from-amber-500/25 via-orange-600/10 to-transparent',
      border: 'border-amber-500/30',
      accentGlow: 'shadow-[0_0_50px_rgba(245,158,11,0.25)]',
      label: 'Golden Hour',
      icon: Sunset,
    },
    cyberpunk: {
      bg: 'bg-gradient-to-b from-[#0A0E1A] via-[#0D121F] to-black',
      aura: 'from-cyan-500/30 via-violet-600/20 to-transparent',
      border: 'border-cyan-500/40',
      accentGlow: 'shadow-[0_0_60px_rgba(6,182,212,0.3)]',
      label: 'Cyberpunk Club',
      icon: Zap,
    },
    midnight: {
      bg: 'bg-gradient-to-b from-slate-950 via-black to-black',
      aura: 'from-indigo-500/15 via-slate-800/10 to-transparent',
      border: 'border-white/15',
      accentGlow: 'shadow-[0_0_40px_rgba(99,102,241,0.15)]',
      label: 'Midnight Noir',
      icon: Moon,
    },
  };

  const activeTheme = lightingThemes[ambientLight];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div className={`w-full max-w-5xl rounded-3xl border ${activeTheme.border} ${activeTheme.bg} ${activeTheme.accentGlow} overflow-hidden flex flex-col max-h-[92vh] text-slate-100 transition-all duration-500 shadow-2xl`}>
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/60 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-white tracking-wide">
                  Interactive 3D Human Model Studio
                </h3>
                <DemoBadge label="LIVE CANVAS" variant="gold" size="sm" />
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                {currentOutfit.name} • Total: ₹{currentOutfit.estimated_budget.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Save vs Splurge 3-Way Pill Switcher */}
            <div className="hidden sm:flex items-center p-1 bg-slate-950/80 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => handleTierSwitch('dupe')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  activeTier === 'dupe'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(16,185,129,0.5)]'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Switch to Budget Dupe edition"
              >
                <TrendingDown className="w-3 h-3" />
                <span>Dupe</span>
                {svsData?.savings_amount ? (
                  <span className="text-[10px] opacity-90">(-₹{svsData.savings_amount})</span>
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => handleTierSwitch('curated')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTier === 'curated'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.5)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Curated
              </button>

              <button
                type="button"
                onClick={() => handleTierSwitch('splurge')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  activeTier === 'splurge'
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-[0_0_12px_rgba(251,191,36,0.5)]'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Switch to Luxe Crafted upgrade"
              >
                <Crown className="w-3 h-3" />
                <span>Luxe</span>
              </button>
            </div>



            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors border border-transparent hover:border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Ambient Lighting Quick Toggles */}
        <div className="px-6 py-2.5 border-b border-white/10 bg-slate-950/40 flex items-center justify-between text-xs overflow-x-auto">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
              Ambient Scene Light:
            </span>
            <div className="flex items-center gap-1.5">
              {(Object.keys(lightingThemes) as AmbientLighting[]).map((key) => {
                const config = lightingThemes[key];
                const Icon = config.icon;
                const isSelected = ambientLight === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAmbientLight(key)}
                    className={`px-2.5 py-1 rounded-xl font-medium flex items-center gap-1.5 transition-all cursor-pointer text-[11px] ${
                      isSelected
                        ? 'bg-white/15 text-white border border-white/30 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{config.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentOutfit.dupe_badge && (
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                {currentOutfit.dupe_badge}
              </span>
            )}

            {/* View Mode Toggle */}
            <div className="flex items-center p-0.5 bg-slate-950/80 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setCanvasMode('3d')}
                className={`px-2.5 py-1 text-[11px] font-mono rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  canvasMode === '3d'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_8px_rgba(6,182,212,0.4)]'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Interactive 3D WebGL Mannequin with OrbitControls"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Human Model</span>
              </button>
              <button
                type="button"
                onClick={() => setCanvasMode('cards')}
                className={`px-2.5 py-1 text-[11px] font-mono rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  canvasMode === 'cards'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_8px_rgba(6,182,212,0.4)]'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Slot Garment Cards View"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Slot Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Split Layout: Mannequin Canvas (Left) + Slot Alternatives Panel (Right) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 min-h-0">
          {/* Mannequin Canvas Area (7 Cols) */}
          <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col items-center justify-center relative overflow-hidden bg-radial from-slate-900/30 to-slate-950">
            {/* Ambient Background Aura */}
            <div className={`absolute inset-0 bg-gradient-to-t ${activeTheme.aura} pointer-events-none transition-all duration-700`} />

            {/* Floating Telemetry Stats on Canvas (Cards Mode) */}
            {canvasMode === 'cards' && (
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-slate-950/80 border border-white/10 backdrop-blur-md">
                  {currentOutfit.color_palette?.slice(0, 4).map((col, idx) => (
                    <div
                      key={idx}
                      className="w-4 h-4 rounded-full border border-white/30 shadow-xs"
                      style={{ backgroundColor: col.hex }}
                      title={col.name}
                    />
                  ))}
                </div>

                <div className="px-3 py-1 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold backdrop-blur-md shadow-[0_0_12px_rgba(6,182,212,0.25)]">
                  {currentOutfit.ai_recommendation_score}% SYNERGY
                </div>
              </div>
            )}

            {canvasMode === '3d' ? (
              <div className="w-full h-full min-h-[520px] flex items-center justify-center relative z-10 p-2">
                <ThreeMannequinCanvas
                  outfit={currentOutfit}
                  ambientLight={ambientLight}
                  selectedSlot={selectedSlot}
                  onSlotSelect={(slot) => setSelectedSlot(slot)}
                  gender={(currentOutfit.top?.gender as any) || 'men'}
                />
              </div>
            ) : (
              /* Layered Mannequin Visual Silhouette */
              <div className="relative w-full max-w-sm flex flex-col items-center gap-3.5 my-6 z-10">
                {/* Optional Accessory Slot (Head/Shoulder/Wrist) */}
                <button
                  type="button"
                  onClick={() => setSelectedSlot('accessory')}
                  className={`w-4/5 p-2.5 rounded-2xl border transition-all cursor-pointer text-left flex items-center justify-between backdrop-blur-md ${
                    selectedSlot === 'accessory'
                      ? 'border-cyan-400 bg-cyan-950/60 shadow-[0_0_20px_rgba(6,182,212,0.35)] scale-[1.02]'
                      : 'border-white/10 bg-slate-950/70 hover:border-cyan-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-white/10">
                      <img
                        src={currentOutfit.accessory?.image || 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&q=80'}
                        alt="Accessory"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold block">
                        Accent Piece
                      </span>
                      <span className="text-xs font-bold text-white block truncate max-w-[150px]">
                        {currentOutfit.accessory?.name || 'Minimalist Accents'}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-300">
                    ₹{currentOutfit.accessory?.price || 499}
                  </span>
                </button>

                {/* Top / Upper Garment Slot */}
                <button
                  type="button"
                  onClick={() => setSelectedSlot('top')}
                  className={`w-full p-3.5 rounded-3xl border transition-all cursor-pointer text-left flex items-center justify-between backdrop-blur-md ${
                    selectedSlot === 'top'
                      ? 'border-cyan-400 bg-cyan-950/60 shadow-[0_0_25px_rgba(6,182,212,0.4)] scale-[1.02]'
                      : 'border-white/10 bg-slate-950/70 hover:border-cyan-500/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 shrink-0 border border-white/15">
                      <img
                        src={currentOutfit.top?.image}
                        alt={currentOutfit.top?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider block">
                        {isOnePiece ? '👗 Ensemble Drape' : '👔 Upper Layer'}
                      </span>
                      <h4 className="text-sm font-bold text-white block truncate max-w-[190px]">
                        {currentOutfit.top?.name}
                      </h4>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {currentOutfit.top?.brand || 'Premium Brand'} • {currentOutfit.top?.color}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-extrabold text-cyan-300 block">
                      ₹{currentOutfit.top?.price.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Click to swap</span>
                  </div>
                </button>

                {/* Bottom Garment Slot (If not full one-piece drape) */}
                {!isOnePiece && (
                  <button
                    type="button"
                    onClick={() => setSelectedSlot('bottom')}
                    className={`w-11/12 p-3.5 rounded-3xl border transition-all cursor-pointer text-left flex items-center justify-between backdrop-blur-md ${
                      selectedSlot === 'bottom'
                        ? 'border-cyan-400 bg-cyan-950/60 shadow-[0_0_25px_rgba(6,182,212,0.4)] scale-[1.02]'
                        : 'border-white/10 bg-slate-950/70 hover:border-cyan-500/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-900 shrink-0 border border-white/15">
                        <img
                          src={currentOutfit.bottom?.image}
                          alt={currentOutfit.bottom?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider block">
                          👖 Lower Layer
                        </span>
                        <h4 className="text-sm font-bold text-white block truncate max-w-[170px]">
                          {currentOutfit.bottom?.name || 'Tailored Trousers'}
                        </h4>
                        <span className="text-[11px] text-slate-400 block mt-0.5">
                          {currentOutfit.bottom?.brand || 'Myntra Essentials'} • {currentOutfit.bottom?.color}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-extrabold text-cyan-300 block">
                        ₹{currentOutfit.bottom?.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">Click to swap</span>
                    </div>
                  </button>
                )}

                {/* Footwear Grounding Slot */}
                <button
                  type="button"
                  onClick={() => setSelectedSlot('shoes')}
                  className={`w-4/5 p-3 rounded-2xl border transition-all cursor-pointer text-left flex items-center justify-between backdrop-blur-md ${
                    selectedSlot === 'shoes'
                      ? 'border-cyan-400 bg-cyan-950/60 shadow-[0_0_25px_rgba(6,182,212,0.4)] scale-[1.02]'
                      : 'border-white/10 bg-slate-950/70 hover:border-cyan-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-white/15">
                      <img
                        src={currentOutfit.shoes?.image}
                        alt={currentOutfit.shoes?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block">
                        👟 Footwear Line
                      </span>
                      <h4 className="text-xs font-bold text-white block truncate max-w-[150px]">
                        {currentOutfit.shoes?.name}
                      </h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {currentOutfit.shoes?.color}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-cyan-300 block">
                      ₹{currentOutfit.shoes?.price.toLocaleString()}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">Click to swap</span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Slot Hot-Swap Panel (5 Cols) */}
          <div className="lg:col-span-5 p-6 border-t lg:border-t-0 lg:border-l border-white/10 bg-slate-950/60 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider block">
                    Active Dressing Slot:
                  </span>
                  <h4 className="text-sm font-bold text-white capitalize">
                    {selectedSlot === 'top'
                      ? 'Upper Garment Swaps'
                      : selectedSlot === 'bottom'
                      ? 'Bottom Wear Swaps'
                      : selectedSlot === 'shoes'
                      ? 'Footwear Swaps'
                      : 'Accessory Swaps'}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {catalogAlternatives.length} harmonized choices
                </span>
              </div>

              {/* Slot Switcher Tabs */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedSlot('top')}
                  className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
                    selectedSlot === 'top' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Top
                </button>
                {!isOnePiece && (
                  <button
                    type="button"
                    onClick={() => setSelectedSlot('bottom')}
                    className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
                      selectedSlot === 'bottom' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Bottom
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedSlot('shoes')}
                  className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
                    selectedSlot === 'shoes' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Shoes
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSlot('accessory')}
                  className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
                    selectedSlot === 'accessory' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Accent
                </button>
              </div>

              {/* Alternatives List */}
              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {isLoadingAlternatives ? (
                  <div className="p-8 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                    <span>Analyzing harmonic alternatives...</span>
                  </div>
                ) : catalogAlternatives.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    No alternative pieces in this exact category.
                  </div>
                ) : (
                  catalogAlternatives.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleSwapItem(item)}
                      className="p-2.5 rounded-2xl bg-slate-900/50 hover:bg-slate-900 border border-white/5 hover:border-cyan-400/50 flex items-center justify-between gap-3 cursor-pointer group transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-white group-hover:text-cyan-300 block truncate">
                            {item.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            {item.brand || 'Verified'} • {item.color}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono font-extrabold text-cyan-300 block">
                          ₹{item.price.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-cyan-400 font-semibold group-hover:underline flex items-center gap-0.5 justify-end">
                          <span>Apply</span>
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Action Buttons Footer */}
            <div className="pt-4 border-t border-white/10 space-y-2 mt-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSaveToggle(currentOutfit)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSaved
                      ? 'bg-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.6)]'
                      : 'bg-slate-900 hover:bg-slate-800 text-white border border-white/10'
                  }`}
                >
                  {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  <span>{isSaved ? 'Saved to Wardrobe' : 'Save Ensemble'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChatWithOutfit?.(currentOutfit)}
                  className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Ask AI Stylist</span>
                </button>
              </div>

              {onOpenStoreCompare && currentOutfit.top && (
                <button
                  type="button"
                  onClick={() => onOpenStoreCompare(currentOutfit.top)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-slate-950" />
                  <span>Compare Live Store Prices (Flipkart, Myntra, Ajio)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};
