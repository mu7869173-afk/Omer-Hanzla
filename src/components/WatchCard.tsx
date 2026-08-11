import React from 'react';
import { motion } from 'motion/react';
import { Star, Eye, ShoppingBag, MessageCircle } from 'lucide-react';
import { Watch } from '../types';
import { WatchImage } from './WatchImage';
import { getWhatsAppOrderUrl } from '../data/watches';
import { Button3DLink } from './Button3D';

interface WatchCardProps {
  watch: Watch;
  onSelectWatch: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  index?: number;
}

export const WatchCard: React.FC<WatchCardProps> = ({ watch, onSelectWatch, onAddToCart, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-white dark:bg-zinc-900/90 rounded-3xl border border-amber-500/20 dark:border-amber-500/20 shadow-md hover:shadow-2xl hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Badges */}
      <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5">
        {watch.badge && (
          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gold-metallic text-zinc-950 shadow-md border border-amber-300/40">
            {watch.badge}
          </span>
        )}
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/80 text-amber-300 border border-amber-500/20 backdrop-blur-md">
          {watch.gender}
        </span>
      </div>

      {/* Quick Action Overlay Buttons */}
      <div className="absolute top-3.5 right-3.5 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onSelectWatch(watch)}
          className="p-2.5 rounded-full bg-stone-900/90 text-amber-300 hover:bg-amber-500 hover:text-zinc-950 shadow-lg border border-amber-500/30 transition-all cursor-pointer"
          title="Quick View Details"
        >
          <Eye className="w-4 h-4" />
        </button>

        <button
          onClick={() => onAddToCart(watch)}
          className="p-2.5 rounded-full bg-stone-900/90 text-amber-300 hover:bg-emerald-500 hover:text-white shadow-lg border border-amber-500/30 transition-all cursor-pointer"
          title="Add to Watch Bag"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>

      {/* Image Container with Floating Shadow */}
      <div
        onClick={() => onSelectWatch(watch)}
        className="relative w-full aspect-[0.88/1] p-6 bg-gradient-to-b from-stone-100 via-stone-50 to-amber-50/20 dark:from-zinc-950 dark:via-zinc-900 dark:to-stone-950 flex items-center justify-center overflow-hidden cursor-pointer"
      >
        <WatchImage
          src={watch.image}
          fallbackSrc={watch.fallbackImage}
          alt={watch.name}
          className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center gap-1.5 text-amber-500 text-xs font-semibold mb-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(watch.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-zinc-300 dark:text-zinc-700'
                  }`}
                />
              ))}
            </div>
            <span className="ml-1 text-zinc-500 dark:text-zinc-400 text-[11px] font-bold">
              {watch.rating} ({watch.reviewsCount})
            </span>
          </div>

          <h3
            onClick={() => onSelectWatch(watch)}
            className="font-cinzel font-bold text-base text-zinc-900 dark:text-amber-100 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors line-clamp-1 cursor-pointer"
          >
            {watch.name}
          </h3>

          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5 font-medium">
            {watch.subtitle}
          </p>
        </div>

        {/* Price on WhatsApp Tag */}
        <div className="flex items-center justify-between border-t border-amber-500/10 pt-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              Price on WhatsApp
            </span>
          </div>
          <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Inquire Price
          </span>
        </div>

        {/* Direct 3D WhatsApp Button */}
        <div className="pt-1 flex items-center justify-between gap-2">
          <Button3DLink
            variant="emerald"
            href={getWhatsAppOrderUrl(watch)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
            style={{ minWidth: '100%' }}
          >
            <MessageCircle className="w-4 h-4 text-emerald-300" />
            <span>Ask Price on WhatsApp</span>
          </Button3DLink>
        </div>
      </div>
    </motion.div>
  );
};

