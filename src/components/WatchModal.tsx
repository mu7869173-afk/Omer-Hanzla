import React, { useState } from 'react';
import { X, Star, MessageCircle, ShieldCheck, Truck, RefreshCw, ShoppingBag, Check } from 'lucide-react';
import { Watch } from '../types';
import { WatchImage } from './WatchImage';
import { getWhatsAppOrderUrl, DISPLAY_WHATSAPP_PRIMARY } from '../data/watches';
import { Button3D, Button3DLink } from './Button3D';

interface WatchModalProps {
  watch: Watch | null;
  onClose: () => void;
  onAddToCart: (watch: Watch) => void;
}

export const WatchModal: React.FC<WatchModalProps> = ({ watch, onClose, onAddToCart }) => {
  const [added, setAdded] = useState(false);

  if (!watch) return null;

  const handleAdd = () => {
    onAddToCart(watch);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Watch Image & Gallery */}
          <div className="p-8 bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900 flex flex-col items-center justify-center relative min-h-[350px]">
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500 text-zinc-950 shadow-sm">
              {watch.gender} • {watch.category.toUpperCase()}
            </span>

            <WatchImage
              src={watch.image}
              fallbackSrc={watch.fallbackImage}
              alt={watch.name}
              className="w-full max-h-[380px] object-contain drop-shadow-2xl transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Right Column: Details & Order CTA */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 mb-1">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(watch.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-zinc-300 dark:text-zinc-700'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-zinc-500 dark:text-zinc-400">
                  {watch.rating} ({watch.reviewsCount} customer reviews)
                </span>
              </div>

              <h2 className="font-anton text-2xl sm:text-3xl uppercase tracking-wide text-zinc-900 dark:text-white mb-1">
                {watch.name}
              </h2>

              <p className="text-xs font-medium text-amber-600 dark:text-amber-400 mb-3">
                {watch.subtitle}
              </p>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 mb-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400 block">
                      Umer & Hanzla Exclusive Quote
                    </span>
                    <span className="text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-0.5">
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      Price Available via WhatsApp Inquiry
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    In Stock • COD
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                {watch.description}
              </p>

              {/* Specifications Table */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 bg-zinc-50 dark:bg-zinc-950/50 mb-6 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white mb-2">
                  Watch Specifications:
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-zinc-400 block">Case Diameter:</span>
                    <strong className="text-zinc-800 dark:text-zinc-200">{watch.specifications.caseDiameter}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block">Movement:</span>
                    <strong className="text-zinc-800 dark:text-zinc-200">{watch.specifications.movement}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block">Water Resistance:</span>
                    <strong className="text-zinc-800 dark:text-zinc-200">{watch.specifications.waterResistance}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block">Strap Material:</span>
                    <strong className="text-zinc-800 dark:text-zinc-200">{watch.specifications.strapMaterial}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block">Dial Color:</span>
                    <strong className="text-zinc-800 dark:text-zinc-200">{watch.specifications.dialColor}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block">Warranty:</span>
                    <strong className="text-zinc-800 dark:text-zinc-200">{watch.specifications.warranty}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              {/* Direct 3D WhatsApp Button */}
              <Button3DLink
                variant="emerald"
                href={getWhatsAppOrderUrl(watch)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
                style={{ minWidth: '100%' }}
              >
                <MessageCircle className="w-5 h-5 text-emerald-300" />
                <span>Direct Order on WhatsApp ({DISPLAY_WHATSAPP_PRIMARY})</span>
              </Button3DLink>

              <Button3D
                variant="amber"
                onClick={handleAdd}
                className="w-full"
                style={{ minWidth: '100%' }}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Added to Selection Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Selection Bag</span>
                  </>
                )}
              </Button3D>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-zinc-500 dark:text-zinc-400 text-center">
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-amber-500" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>1-Year Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <RefreshCw className="w-4 h-4 text-amber-500" />
                  <span>Easy Exchange</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
