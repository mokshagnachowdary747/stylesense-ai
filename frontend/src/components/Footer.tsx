import React from 'react';
import { Sparkles, Shield, Heart } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 backdrop-blur-xl mt-20 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.3)]">
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="font-editorial text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-indigo-300">
                StyleSense AI
              </span>
              <DemoBadge label="Cyber Edition" variant="gold" size="sm" />
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Autonomous AI Fashion Matrix & Algorithmic Outfit Synthesizer.
              Empowering confident dressing through biometric harmony and live multi-store comparison.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <Shield className="w-4 h-4 text-cyan-400" />
              Ephemeral Biometrics (Zero Retention)
            </span>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <span>Multi-Store Fashion Catalog</span>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <span>Deterministic Harmonic Scoring</span>
          </div>
        </div>

        {/* Disclaimer Card */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 text-[11px] text-slate-400 leading-relaxed space-y-1 backdrop-blur-md">
          <p className="font-bold text-slate-200 font-mono">Styling & Catalog Telemetry Notice</p>
          <p>
            StyleSense AI is an aesthetic outfit curation platform with live price and stock verification across Flipkart, Myntra, Ajio & Tata CLiQ.
            All real store deep-links route to official e-commerce platforms with live prices in ₹ INR.
          </p>
          <p className="italic text-cyan-400/80">
            "These are algorithmic suggestions, not boundaries. Wear whatever elevates your confidence."
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 pt-4 border-t border-white/5 gap-2 font-mono">
          <span>&copy; {new Date().getFullYear()} StyleSense AI. All rights reserved.</span>
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            Engineered with modern glassmorphism & neural styling algorithms
          </span>
        </div>
      </div>
    </footer>
  );
};
