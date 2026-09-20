import React from 'react';
import { Sparkles, Shield, Heart } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#EBE7E0] bg-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#1A1918] text-white flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#C5A880]" />
              </div>
              <span className="font-editorial text-xl font-bold tracking-tight text-[#1A1918]">
                StyleSense AI
              </span>
              <DemoBadge label="Demo Edition" variant="gold" size="sm" />
            </div>
            <p className="text-xs text-neutral-500 max-w-md">
              Personal AI Fashion Stylist & Outfit Recommendation Platform.
              Empowering confident dressing through visual harmony and smart budget curation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#C5A880]" />
              Ephemeral Photos (Zero Retention)
            </span>
            <span className="text-neutral-300 hidden sm:inline">•</span>
            <span>Local Demo Fashion Catalog</span>
            <span className="text-neutral-300 hidden sm:inline">•</span>
            <span>Transparent Compatibility Scores</span>
          </div>
        </div>

        {/* Disclaimer Card */}
        <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EBE7E0] text-[11px] text-neutral-500 leading-relaxed space-y-1">
          <p className="font-semibold text-neutral-700">Important Styling & Catalog Notice</p>
          <p>
            StyleSense AI is strictly an aesthetic outfit recommendation system and is <strong>not</strong> an e-commerce platform.
            All products displayed are <strong>Demo Products / Style References</strong> with reference prices in ₹ INR.
            No real-world product availability, external store links (such as Amazon, Flipkart, or Myntra), or commercial endorsements are provided.
          </p>
          <p className="italic text-neutral-400">
            "These are style suggestions, not rules. Wear whatever makes you feel confident."
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 pt-4 border-t border-neutral-100 gap-2">
          <span>&copy; {new Date().getFullYear()} StyleSense AI. All rights reserved.</span>
          <span className="flex items-center gap-1 text-[11px]">
            Designed with precision for modern fashion enthusiasts
          </span>
        </div>
      </div>
    </footer>
  );
};
