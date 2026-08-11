import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { SlidersHorizontal, Search, Sparkles } from 'lucide-react';
import { Watch, CategoryType, GenderType } from '../types';
import { WatchCard } from './WatchCard';
import { Button3D } from './Button3D';

interface WatchCatalogProps {
  watches: Watch[];
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  searchQuery: string;
  onSelectWatch: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
}

export const WatchCatalog: React.FC<WatchCatalogProps> = ({
  watches,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSelectWatch,
  onAddToCart,
}) => {
  const [selectedGender, setSelectedGender] = useState<GenderType | 'All'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'reviews'>('featured');

  const filteredWatches = useMemo(() => {
    return watches
      .filter((w) => {
        // Category filter
        if (selectedCategory !== 'all' && w.category !== selectedCategory) {
          return false;
        }

        // Gender filter
        if (selectedGender !== 'All') {
          if (selectedGender === 'Men' && w.gender !== 'Men' && w.gender !== 'Unisex') return false;
          if (selectedGender === 'Women' && w.gender !== 'Women' && w.gender !== 'Unisex') return false;
          if (selectedGender === 'Couple' && w.gender !== 'Couple') return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = w.name.toLowerCase().includes(q);
          const matchesSub = w.subtitle.toLowerCase().includes(q);
          const matchesCat = w.category.toLowerCase().includes(q);
          const matchesGender = w.gender.toLowerCase().includes(q);
          if (!matchesName && !matchesSub && !matchesCat && !matchesGender) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
        return 0; // featured default
      });
  }, [watches, selectedCategory, selectedGender, searchQuery, sortBy]);

  return (
    <section id="watch-catalog-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-amber-500/10 text-amber-500 dark:text-amber-400 border border-amber-500/30 mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Umer & Hanzla Watch Collection
        </div>
        <h2 className="font-cinzel text-3xl sm:text-5xl font-extrabold uppercase tracking-widest text-zinc-900 dark:text-white mb-4">
          Curated Luxury Timepieces
        </h2>
        <p className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base font-medium leading-relaxed">
          Handcrafted masterpiece watches designed for Men & Women. Price available exclusively via WhatsApp with insured Express Cash on Delivery across Pakistan.
        </p>
      </motion.div>

      {/* Filter Controls Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-2xl p-4 border border-amber-500/20 shadow-md mb-10 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        {/* Gender Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-500 mr-1 flex items-center gap-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Collection:
          </span>
          {(['All', 'Men', 'Women', 'Couple'] as const).map((gender) => (
            <button
              key={gender}
              onClick={() => setSelectedGender(gender)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer tracking-wider ${
                selectedGender === gender
                  ? 'bg-amber-500 text-zinc-950 shadow-md font-extrabold'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-amber-500/10 hover:text-amber-400'
              }`}
            >
              {gender === 'All' ? 'All Collections' : `${gender}`}
            </button>
          ))}
        </div>

        {/* Right side: Sort Dropdown & Results Counter */}
        <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
          <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
            Showing <strong className="text-amber-500">{filteredWatches.length}</strong> watches
          </span>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-bold px-3 py-2 rounded-xl border border-amber-500/20 outline-none cursor-pointer"
            >
              <option value="featured">Featured Collection</option>
              <option value="rating">Top Rated (5.0★)</option>
              <option value="reviews">Most Reviewed</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Watches Grid */}
      {filteredWatches.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredWatches.map((watch, index) => (
            <WatchCard
              key={watch.id}
              watch={watch}
              index={index}
              onSelectWatch={onSelectWatch}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-dashed border-amber-500/30 p-8">
          <Search className="w-12 h-12 text-amber-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 mb-1">
            No Watches Found
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mb-4">
            No watches match your search criteria. Try clearing search filters or browse another category.
          </p>
          <Button3D
            variant="amber"
            onClick={() => {
              onSelectCategory('all');
              setSelectedGender('All');
            }}
          >
            Reset Filters
          </Button3D>
        </div>
      )}
    </section>
  );
};


