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
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
            <span className="tracking-wide">AI MULTIMODAL VISION ENGINE v2.5</span>
            <span className="text-cyan-700">|</span>
            <DemoBadge label="LIVE CURATION" variant="gold" size="sm" />
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            Your AI Stylist. <br />
            <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-indigo-400 bg-clip-text text-transparent">
              Precision Fit.
            </span> Quantum Look.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Upload your photograph for instant biometric silhouette scanning and undertone detection.
            Curate head-to-toe outfits aligned with your exact proportions and INR budget across India's top fashion destinations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2 transition-all cursor-pointer group"
            >
              <span>Initialize Style Scanner</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-950" />
            </button>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-7 py-4 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-cyan-500/40 text-slate-200 font-medium text-sm tracking-wide transition-all flex items-center justify-center backdrop-blur-md"
            >
              System Architecture
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 pt-4 text-xs text-slate-400 flex-wrap">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Private & Ephemeral In-Memory
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Strict INR Budget Precision
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              AI Proportion & Fit Science
            </span>
          </div>
        </div>

        {/* Visual Preview Showcase */}
        <div className="mt-14 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="bg-[#0D121F]/80 rounded-2xl p-4 border border-white/10 shadow-lg hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all group backdrop-blur-xl">
              <div className="relative aspect-4/5 rounded-xl overflow-hidden bg-slate-950 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
                  alt="Modern Minimalist Look"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/80 border border-white/15 text-slate-200 text-[11px] font-mono backdrop-blur-xs">
                    LOOK // 01 — MINIMAL
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)] backdrop-blur-xs">
                    94% HARMONY
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Smart Casual • Daily Wear</span>
                  <span className="font-mono font-bold text-cyan-300">₹2,496 Total</span>
                </div>
                <h3 className="font-semibold text-white text-sm">French Linen Shirt & Straight Trousers</h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                  Neutral earth tones formulated to enhance warm undertones for effortless poise.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0D121F]/80 rounded-2xl p-4 border border-white/10 shadow-lg hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all group backdrop-blur-xl">
              <div className="relative aspect-4/5 rounded-xl overflow-hidden bg-slate-950 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
                  alt="Handloom Festive Look"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/80 border border-white/15 text-slate-200 text-[11px] font-mono backdrop-blur-xs">
                    LOOK // 02 — FESTIVE
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)] backdrop-blur-xs">
                    96% HARMONY
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Traditional • Festive</span>
                  <span className="font-mono font-bold text-cyan-300">₹3,297 Total</span>
                </div>
                <h3 className="font-semibold text-white text-sm">Chanderi Kurti & Palazzo Ensemble</h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                  Earthy olive and gold zari border creating majestic symmetry for celebratory occasions.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0D121F]/80 rounded-2xl p-4 border border-white/10 shadow-lg hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all group backdrop-blur-xl">
              <div className="relative aspect-4/5 rounded-xl overflow-hidden bg-slate-950 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
                  alt="Streetwear Contemporary Look"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/80 border border-white/15 text-slate-200 text-[11px] font-mono backdrop-blur-xs">
                    LOOK // 03 — STREET
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)] backdrop-blur-xs">
                    91% HARMONY
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Streetwear • College</span>
                  <span className="font-mono font-bold text-cyan-300">₹2,397 Total</span>
                </div>
                <h3 className="font-semibold text-white text-sm">Heavyweight Boxy Tee & Utility Cargos</h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                  Proportion play featuring drop shoulders paired with wide-leg utility cargo contours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div id="how-it-works" className="mt-20 pt-16 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">PIPELINE ARCHITECTURE</span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white mt-2 font-bold">
              Four Steps to Your Signature Look
            </h2>
            <p className="text-sm text-slate-400 mt-3">
              Biometric silhouette geometry, undertone detection, and multi-store catalog harmonization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0D121F]/80 p-6 rounded-2xl border border-white/10 relative backdrop-blur-xl hover:border-cyan-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 flex items-center justify-center text-sm font-mono font-bold mb-4 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                01
              </div>
              <h3 className="font-semibold text-base text-white mb-1">Visual Scanning</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Upload your picture. Our AI detects styling cues, silhouette contours, and complexion tones privately.
              </p>
            </div>

            <div className="bg-[#0D121F]/80 p-6 rounded-2xl border border-white/10 relative backdrop-blur-xl hover:border-cyan-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/40 text-violet-300 flex items-center justify-center text-sm font-mono font-bold mb-4 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                02
              </div>
              <h3 className="font-semibold text-base text-white mb-1">Preference Constraints</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Select your desired aesthetic (Casual, Formal, Traditional, etc.), occasion, fit, and INR budget (₹1,000–₹10,000+).
              </p>
            </div>

            <div className="bg-[#0D121F]/80 p-6 rounded-2xl border border-white/10 relative backdrop-blur-xl hover:border-cyan-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 flex items-center justify-center text-sm font-mono font-bold mb-4 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                03
              </div>
              <h3 className="font-semibold text-base text-white mb-1">Color Palette AI</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Receive an algorithmic 4-tier color palette (Recommended, Neutrals, Accents, Experiment) calibrated for you.
              </p>
            </div>

            <div className="bg-[#0D121F]/80 p-6 rounded-2xl border border-white/10 relative backdrop-blur-xl hover:border-cyan-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/40 text-violet-300 flex items-center justify-center text-sm font-mono font-bold mb-4 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                04
              </div>
              <h3 className="font-semibold text-base text-white mb-1">Explore & Synthesize</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Receive complete looks with item breakdowns, customize components live, or chat with the AI Stylist.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0D121F]/80 p-6 rounded-2xl border border-white/10 flex items-start gap-4 backdrop-blur-xl hover:border-cyan-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Color Science & Undertone</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Sophisticated 4-tier palette recommendations that harmonize with your undertone without rigid rules.
              </p>
            </div>
          </div>

          <div className="bg-[#0D121F]/80 p-6 rounded-2xl border border-white/10 flex items-start gap-4 backdrop-blur-xl hover:border-cyan-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Strict INR Budget Precision</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Every look calculates top, bottom, shoes, and accessory reference prices summing strictly within your budget.
              </p>
            </div>
          </div>

          <div className="bg-[#0D121F]/80 p-6 rounded-2xl border border-white/10 flex items-start gap-4 backdrop-blur-xl hover:border-cyan-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Complete My Look & Swaps</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Select any single garment and generate casual, streetwear, and smart looks centered around it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
