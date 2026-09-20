import React, { useState } from 'react';
import { Sparkles, Bookmark, Menu, X, Palette, Layers, Shirt } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface NavbarProps {
  savedCount: number;
  onOpenSaved: () => void;
  onNavigate: (view: 'studio' | 'color_explorer' | 'complete_look' | 'catalog') => void;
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
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#EBE7E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('studio')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#1A1918] text-white flex items-center justify-center shadow-sm group-hover:bg-[#C5A880] transition-colors duration-300">
            <Sparkles className="w-5 h-5 text-[#FAF8F5]" />
          </div>
          <div>
            <span className="font-editorial text-2xl font-bold tracking-tight text-[#1A1918]">
              StyleSense
            </span>
            <span className="ml-1 text-xs font-semibold uppercase tracking-widest text-[#C5A880]">
              AI
            </span>
          </div>
        </div>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => onNavigate('studio')}
            className={`text-sm tracking-wide transition-colors ${
              currentView === 'studio'
                ? 'text-[#1A1918] font-semibold border-b-2 border-[#C5A880] pb-1'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            Studio
          </button>
          <button
            onClick={() => onNavigate('color_explorer')}
            className={`text-sm tracking-wide transition-colors flex items-center gap-1.5 ${
              currentView === 'color_explorer'
                ? 'text-[#1A1918] font-semibold border-b-2 border-[#C5A880] pb-1'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            <Palette className="w-4 h-4 text-[#C5A880]" />
            Color Explorer
          </button>
          <button
            onClick={() => onNavigate('complete_look')}
            className={`text-sm tracking-wide transition-colors flex items-center gap-1.5 ${
              currentView === 'complete_look'
                ? 'text-[#1A1918] font-semibold border-b-2 border-[#C5A880] pb-1'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            <Layers className="w-4 h-4 text-[#C5A880]" />
            Complete My Look
          </button>
          <button
            onClick={() => onNavigate('catalog')}
            className={`text-sm tracking-wide transition-colors flex items-center gap-1.5 ${
              currentView === 'catalog'
                ? 'text-[#1A1918] font-semibold border-b-2 border-[#C5A880] pb-1'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            <Shirt className="w-4 h-4 text-[#C5A880]" />
            Demo Catalog
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <DemoBadge label="DEMO MODE" variant="gold" />
          </div>

          <button
            onClick={onOpenSaved}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E0DBD1] bg-white hover:bg-neutral-50 text-neutral-800 transition-all text-xs font-medium shadow-xs cursor-pointer"
            title="View your saved looks"
          >
            <Bookmark className="w-4 h-4 text-[#C5A880]" />
            <span className="hidden sm:inline">My Looks</span>
            {savedCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#1A1918] text-white text-[10px] font-bold flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EBE7E0] bg-[#FAF8F5] px-4 py-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
            <DemoBadge label="DEMO MODE" variant="gold" />
            <span className="text-xs text-neutral-500">Zero Shopping Links</span>
          </div>
          <button
            onClick={() => {
              onNavigate('studio');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-neutral-800"
          >
            Studio
          </button>
          <button
            onClick={() => {
              onNavigate('color_explorer');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-neutral-800 flex items-center gap-2"
          >
            <Palette className="w-4 h-4 text-[#C5A880]" />
            Color Explorer
          </button>
          <button
            onClick={() => {
              onNavigate('complete_look');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-neutral-800 flex items-center gap-2"
          >
            <Layers className="w-4 h-4 text-[#C5A880]" />
            Complete My Look
          </button>
          <button
            onClick={() => {
              onNavigate('catalog');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-sm font-medium text-neutral-800 flex items-center gap-2"
          >
            <Shirt className="w-4 h-4 text-[#C5A880]" />
            Demo Catalog
          </button>
        </div>
      )}
    </header>
  );
};
