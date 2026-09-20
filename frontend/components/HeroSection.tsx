import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Palette, Coins, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onGetStarted }) => {
  return (
    <div className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A880]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-neutral-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E0DBD1] text-xs font-medium text-neutral-700 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Next-Generation Fashion Intelligence</span>
            <span className="text-neutral-300">|</span>
            <DemoBadge label="Zero E-Commerce Links" variant="subtle" size="sm" />
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#1A1918] leading-[1.08]">
            Your AI Stylist. <br />
            <span className="italic font-normal text-[#B3956D]">Your Style.</span> Your Look.
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Upload your photograph to discover complementary color palettes and tailored silhouettes.
            Curate head-to-toe outfits aligned with your occasion and budget in Indian Rupees — powered by intelligent styling science.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1A1918] text-white hover:bg-[#2E2C2A] font-medium text-sm tracking-wide shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer group"
            >
              <span>Get My Style</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-7 py-4 rounded-full border border-neutral-300 hover:bg-white text-neutral-700 font-medium text-sm tracking-wide transition-colors flex items-center justify-center"
            >
              How It Works
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 pt-4 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C5A880]" />
              Private & Ephemeral Photos
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
              Budget-Optimized (₹ INR)
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C5A880]" />
              Pure Styling Suggestions
            </span>
          </div>
        </div>

        {/* Visual Preview Showcase */}
        <div className="mt-14 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative aspect-4/5 rounded-xl overflow-hidden bg-neutral-100 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
                  alt="Modern Minimalist Look"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-medium backdrop-blur-xs">
                    Look 01 — Modern Minimal
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-white/90 text-neutral-900 text-xs font-bold shadow-xs">
                    94% Style Match
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span>Smart Casual • Daily Wear</span>
                  <span className="font-semibold text-neutral-900">₹2,496 Total</span>
                </div>
                <h3 className="font-medium text-neutral-900 text-sm">French Linen Shirt & Straight Trousers</h3>
                <p className="text-xs text-neutral-500 line-clamp-2">
                  Neutral earth tones formulated to enhance warm undertones for effortless poise.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative aspect-4/5 rounded-xl overflow-hidden bg-neutral-100 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
                  alt="Handloom Festive Look"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-medium backdrop-blur-xs">
                    Look 02 — Artisanal Festive
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-white/90 text-neutral-900 text-xs font-bold shadow-xs">
                    96% Style Match
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span>Traditional • Festival</span>
                  <span className="font-semibold text-neutral-900">₹3,297 Total</span>
                </div>
                <h3 className="font-medium text-neutral-900 text-sm">Chanderi Kurti & Palazzo Ensemble</h3>
                <p className="text-xs text-neutral-500 line-clamp-2">
                  Earthy olive and gold zari border creating majestic symmetry for celebratory occasions.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative aspect-4/5 rounded-xl overflow-hidden bg-neutral-100 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
                  alt="Streetwear Contemporary Look"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-medium backdrop-blur-xs">
                    Look 03 — Street Luxe
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-white/90 text-neutral-900 text-xs font-bold shadow-xs">
                    91% Style Match
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span>Streetwear • College</span>
                  <span className="font-semibold text-neutral-900">₹2,397 Total</span>
                </div>
                <h3 className="font-medium text-neutral-900 text-sm">Heavyweight Boxy Tee & Utility Cargos</h3>
                <p className="text-xs text-neutral-500 line-clamp-2">
                  Proportion play featuring drop shoulders paired with wide-leg utility cargo contours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div id="how-it-works" className="mt-20 pt-16 border-t border-[#EBE7E0]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">The Process</span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1A1918] mt-2">
              Four Steps to Your Signature Look
            </h2>
            <p className="text-sm text-neutral-600 mt-3">
              We focus on color science, visual harmony, and outfit coordination rather than pushing retail sales.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#EBE7E0] relative">
              <div className="w-10 h-10 rounded-full bg-[#1A1918] text-white flex items-center justify-center text-sm font-bold mb-4">
                01
              </div>
              <h3 className="font-semibold text-base text-neutral-900 mb-1">Upload Photograph</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Drag and drop your picture. Our AI detects styling cues, silhouette contours, and complexion tones privately.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#EBE7E0] relative">
              <div className="w-10 h-10 rounded-full bg-[#C5A880] text-white flex items-center justify-center text-sm font-bold mb-4">
                02
              </div>
              <h3 className="font-semibold text-base text-neutral-900 mb-1">Set Preferences</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Select your desired aesthetic (Casual, Formal, Traditional, etc.), occasion, fit, and INR budget (₹1,000–₹10,000+).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#EBE7E0] relative">
              <div className="w-10 h-10 rounded-full bg-[#1A1918] text-white flex items-center justify-center text-sm font-bold mb-4">
                03
              </div>
              <h3 className="font-semibold text-base text-neutral-900 mb-1">Color Palette AI</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Receive an editorial 4-tier color palette (Recommended, Neutrals, Accents, Experiment) designed for you.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#EBE7E0] relative">
              <div className="w-10 h-10 rounded-full bg-[#C5A880] text-white flex items-center justify-center text-sm font-bold mb-4">
                04
              </div>
              <h3 className="font-semibold text-base text-neutral-900 mb-1">Explore & Customize</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Receive 3+ complete looks with item breakdowns, customize components live, or chat with the AI Stylist.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#EBE7E0] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-neutral-200 flex items-center justify-center text-[#C5A880] shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-neutral-900">Color Science & Undertone</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Sophisticated 4-tier palette recommendations that harmonize with your undertone without rigid rules.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EBE7E0] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-neutral-200 flex items-center justify-center text-[#C5A880] shrink-0">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-neutral-900">Strict INR Budget Precision</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Every look calculates top, bottom, shoes, and accessory reference prices summing within your budget.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EBE7E0] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-neutral-200 flex items-center justify-center text-[#C5A880] shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-neutral-900">Complete My Look & Swaps</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Select any single demo garment and generate casual, streetwear, and smart looks centered around it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
