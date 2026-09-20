import React, { useState } from 'react';
import { Sparkles, Bookmark, Menu, X, Palette, Layers, Shirt, ShoppingBag } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface NavbarProps {
  savedCount: number;
  onOpenSaved: () => void;
  onNavigate: (view: 'studio' | 'color_explorer' | 'complete_look' | 'catalog' | 'store_outfits') => void;
  currentView: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  savedCount,
  onOpenSaved,
  onNavigate,
  currentView,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#07090E]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('studio')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.25)] group-hover:border-cyan-400/60 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300">
            <Sparkles className="w-5 h-5 text-cyan-300 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
          </div>
          <div className="flex items-center">
            <span className="font-editorial text-2xl font-bold tracking-tight text-white group-hover:text-cyan-100 transition-colors">
              StyleSense
            </span>
            <span className="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-widest bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
              AI
            </span>
          </div>
        </div>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          <button
            onClick={() => onNavigate('studio')}
            className={`text-sm tracking-wide transition-all cursor-pointer ${
              currentView === 'studio'
                ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] pb-1'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Studio
          </button>
          <button
            onClick={() => onNavigate('color_explorer')}
            className={`text-sm tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
              currentView === 'color_explorer'
                ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] pb-1'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Palette className="w-4 h-4 text-cyan-400" />
            Color Explorer
          </button>
          <button
            onClick={() => onNavigate('complete_look')}
            className={`text-sm tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
              currentView === 'complete_look'
                ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] pb-1'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            Complete My Look
          </button>
          <button
            onClick={() => onNavigate('catalog')}
            className={`text-sm tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
              currentView === 'catalog'
                ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] pb-1'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shirt className="w-4 h-4 text-cyan-400" />
            Demo Catalog
          </button>
          <button
            onClick={() => onNavigate('store_outfits')}
            className={`text-sm tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
              currentView === 'store_outfits'
                ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] pb-1'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4 text-[#FF3F6C]" />
            <span>Store Outfits</span>
            <span className="px-1.5 py-0.5 bg-[#FF3F6C]/20 border border-[#FF3F6C]/30 text-[#FF3F6C] text-[10px] font-bold rounded-full shadow-[0_0_8px_rgba(255,63,108,0.3)]">160+</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <DemoBadge label="AI CORE ONLINE" variant="gold" />
          </div>

          <button
            onClick={onOpenSaved}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 bg-slate-900/60 hover:bg-slate-800/80 hover:border-cyan-500/40 text-slate-200 transition-all text-xs font-medium shadow-xs cursor-pointer backdrop-blur-md"
            title="View your saved looks"
          >
            <Bookmark className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">My Looks</span>
            {savedCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-cyan-400 text-black text-[10px] font-extrabold flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.8)]">
                {savedCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800/60 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0F19]/95 backdrop-blur-2xl px-4 py-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <DemoBadge label="AI CORE ONLINE" variant="gold" />
            <span className="text-xs text-slate-400">Next-Gen Styling</span>
          </div>
          <button
            onClick={() => {
              onNavigate('studio');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-cyan-400"
          >
            Studio
          </button>
          <button
            onClick={() => {
              onNavigate('color_explorer');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 flex items-center gap-2"
          >
            <Palette className="w-4 h-4 text-cyan-400" />
            Color Explorer
          </button>
          <button
            onClick={() => {
              onNavigate('complete_look');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 flex items-center gap-2"
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            Complete My Look
          </button>
          <button
            onClick={() => {
              onNavigate('catalog');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 flex items-center gap-2"
          >
            <Shirt className="w-4 h-4 text-cyan-400" />
            Demo Catalog
          </button>
          <button
            onClick={() => {
              onNavigate('store_outfits');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#FF3F6C]" />
              Store Outfits
            </div>
            <span className="px-1.5 py-0.5 bg-[#FF3F6C]/20 border border-[#FF3F6C]/30 text-[#FF3F6C] text-[10px] font-bold rounded-full">160+</span>
          </button>
        </div>
      )}
    </header>
  );
};
