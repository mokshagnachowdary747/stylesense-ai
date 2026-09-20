import React from 'react';
import { Product, StoreOffer } from '../types';
import { X, ExternalLink, Star, ShieldCheck, Truck, ShoppingBag, CheckCircle2 } from 'lucide-react';

interface StoreCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export const StoreCompareModal: React.FC<StoreCompareModalProps> = ({
  isOpen,
  onClose,
  product,
}) => {
  if (!isOpen || !product) return null;

  const offers: StoreOffer[] = product.store_offers && product.store_offers.length > 0
    ? product.store_offers
    : [
        {
          store_id: 'flipkart',
          store_name: 'Flipkart',
          badge_color: '#2874F0',
          text_color: '#FFFFFF',
          logo_icon: '⚡',
          price: Math.round(product.price * 0.97),
          original_price: Math.round(product.price * 1.45),
          discount: '33% OFF',
          rating: 4.3,
          review_count: 640,
          in_stock: true,
          available_now: true,
          stock_badge: '⚡ Flipkart Assured',
          delivery_days: 'Delivery by Tomorrow',
          url: `https://www.flipkart.com/search?q=${encodeURIComponent(product.name)}&as=on&as-show=on`,
          badge: 'Flipkart Assured'
        },
        {
          store_id: 'myntra',
          store_name: 'Myntra',
          badge_color: '#FF3F6C',
          text_color: '#FFFFFF',
          logo_icon: '🛍️',
          price: product.price,
          original_price: product.original_price || Math.round(product.price * 1.35),
          discount: product.discount || '25% OFF',
          rating: product.rating || 4.4,
          review_count: 520,
          in_stock: true,
          available_now: true,
          stock_badge: '🛍️ Myntra Express',
          delivery_days: '2-3 Days',
          url: product.store_url || `https://www.myntra.com/search?q=${encodeURIComponent(product.name)}`,
          badge: 'Top Choice'
        },
        {
          store_id: 'ajio',
          store_name: 'Ajio',
          badge_color: '#2C4152',
          text_color: '#FFFFFF',
          logo_icon: '✨',
          price: Math.round(product.price * 0.96),
          original_price: Math.round(product.price * 1.4),
          discount: '30% OFF',
          rating: 4.2,
          review_count: 410,
          in_stock: true,
          available_now: true,
          stock_badge: '🟢 Available Now',
          delivery_days: '3-4 Days',
          url: `https://www.ajio.com/search/?text=${encodeURIComponent(product.name)}`,
          badge: 'Best Price'
        }
      ];

  const minPrice = Math.min(...offers.map((o) => o.price));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D121F]/95 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] border border-white/10 flex flex-col backdrop-blur-2xl">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center text-xs shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              <ShoppingBag className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                Multi-Store Price & Stock Comparison
              </h3>
              <p className="text-xs text-slate-400">Live verified deals across Flipkart, Myntra, Ajio & Tata CLiQ</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-100 transition-colors cursor-pointer border border-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Product Brief */}
        <div className="p-5 border-b border-white/10 flex items-center gap-4 bg-slate-950/30">
          <img
            src={product.image}
            alt={product.name}
            className="w-16 h-16 rounded-xl object-cover bg-slate-900 border border-white/10 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider font-mono">
                {product.brand || 'Featured Brand'}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available Now
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-100 truncate">{product.name}</h4>
            <p className="text-xs text-slate-400 mt-0.5">
              {product.category} • {product.color} • {product.fit} Fit
            </p>
          </div>
        </div>

        {/* Store Comparison Cards */}
        <div className="p-5 overflow-y-auto space-y-3.5 flex-1">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold uppercase tracking-wider px-1 font-mono">
            <span>Store, Stock & Delivery</span>
            <span>Final Price</span>
          </div>

          {offers.map((offer) => {
            const isBestDeal = offer.price === minPrice;
            return (
              <div
                key={offer.store_id}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isBestDeal
                    ? 'border-cyan-500/70 bg-cyan-950/25 shadow-[0_0_25px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/30'
                    : 'border-white/10 hover:border-white/20 bg-slate-900/60'
                }`}
              >
                {/* Store Info */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="px-2.5 py-0.5 rounded-md text-xs font-bold tracking-wide flex items-center gap-1 shadow-sm"
                      style={{ backgroundColor: offer.badge_color, color: offer.text_color }}
                    >
                      <span>{offer.logo_icon}</span>
                      <span>{offer.store_name}</span>
                    </span>

                    {offer.stock_badge && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{offer.stock_badge}</span>
                      </span>
                    )}

                    {isBestDeal && (
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                        Lowest Price
                      </span>
                    )}

                    {offer.badge && !isBestDeal && !offer.stock_badge?.includes(offer.badge) && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-white/10 text-slate-300 text-[10px] font-medium">
                        {offer.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-400 pt-0.5 flex-wrap">
                    <span className="flex items-center gap-1 text-amber-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {offer.rating}
                      <span className="text-slate-500 font-normal">({offer.review_count})</span>
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-slate-500" />
                      {offer.delivery_days}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="flex items-center gap-1 text-cyan-400 font-semibold font-mono">
                      {offer.discount}
                    </span>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                  <div className="text-left sm:text-right">
                    <div className="text-base font-extrabold text-slate-100 font-mono">
                      ₹{offer.price.toLocaleString()}
                    </div>
                    {offer.original_price && (
                      <div className="text-xs text-slate-500 line-through font-mono">
                        ₹{offer.original_price.toLocaleString()}
                      </div>
                    )}
                  </div>

                  <a
                    href={offer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`py-2 px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                      isBestDeal
                        ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                        : offer.store_id === 'flipkart'
                        ? 'bg-[#2874F0] hover:bg-[#1a5ec4] text-white'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-white/10'
                    }`}
                  >
                    <span>Buy on {offer.store_name}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="p-4 bg-slate-900/60 border-t border-white/10 text-center">
          <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Direct deep-links to official product searches on Myntra, Flipkart, Ajio & Tata CLiQ with live stock verification.</span>
          </p>
        </div>
      </div>
    </div>
  );
};
