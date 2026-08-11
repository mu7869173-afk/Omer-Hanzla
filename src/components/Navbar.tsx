import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, PhoneCall, MessageCircle, ShieldCheck } from 'lucide-react';
import { CategoryType } from '../types';
import { DISPLAY_WHATSAPP_PRIMARY, DISPLAY_WHATSAPP_SECONDARY, PRIMARY_WHATSAPP } from '../data/watches';

interface NavbarProps {
  isDarkTheme: boolean;
  onToggleTheme: (isDark: boolean) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAboutModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDarkTheme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
  onOpenAboutModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showContactPopover, setShowContactPopover] = useState(false);

  const categories: { label: string; value: CategoryType }[] = [
    { label: 'All Watches', value: 'all' },
    { label: "Men's Collection", value: 'men' },
    { label: "Women's Collection", value: 'women' },
    { label: 'Luxury & Gold', value: 'luxury' },
    { label: 'Chronographs', value: 'chronograph' },
    { label: 'Classic', value: 'classic' },
    { label: 'Couple Sets', value: 'couple' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-stone-900/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-amber-500/20 text-white transition-colors duration-300">
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Owners */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              onSelectCategory('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left group cursor-pointer"
          >
            <span className="font-cinzel text-2xl sm:text-3xl font-extrabold tracking-widest uppercase text-white group-hover:text-amber-400 transition-colors">
              UMER & HANZLA
            </span>
            <span className="block text-[10px] font-bold tracking-[0.35em] uppercase text-amber-400/90 mt-0.5">
              HAUTE HORLOGERY • PAKISTAN
            </span>
          </button>
        </div>

        {/* 3D Search Bar */}
        <div className="hidden lg:block">
          <div className="input__container">
            <div className="shadow__input" />
            <input
              type="text"
              placeholder="Search luxury watches..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="input__search"
            />
            <button className="input__button__shadow" aria-label="Search">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop Controls: Helpline, Owners Bio, 3D Toggle Theme, Cart */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Helpline Popover Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowContactPopover(!showContactPopover)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
              <span>Helpline</span>
            </button>

            {showContactPopover && (
              <div className="absolute right-0 mt-2 w-64 bg-zinc-950 border border-amber-500/30 rounded-2xl p-4 shadow-2xl z-50 text-xs space-y-3 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
                  <span className="font-bold text-amber-400 uppercase tracking-wider">Store Support</span>
                  <button onClick={() => setShowContactPopover(false)} className="text-zinc-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-bold">Helpline Number</span>
                  <a href={`tel:${DISPLAY_WHATSAPP_SECONDARY}`} className="font-bold text-white hover:text-amber-300 text-sm">
                    {DISPLAY_WHATSAPP_SECONDARY}
                  </a>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-bold">Direct Order WhatsApp</span>
                  <a
                    href={`https://wa.me/${PRIMARY_WHATSAPP}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-400 hover:text-emerald-300 text-sm flex items-center gap-1 mt-0.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {DISPLAY_WHATSAPP_PRIMARY}
                  </a>
                </div>
                <div className="pt-1 text-[10px] text-amber-300/80 font-medium">
                  • 1-Year Movement Guarantee
                  <br />• Cash on Delivery Across Pakistan
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onOpenAboutModal}
            className="text-xs font-bold px-3 py-1.5 rounded-xl text-amber-300 hover:bg-amber-500/10 border border-amber-500/20 transition-all cursor-pointer tracking-wider uppercase"
          >
            Founders
          </button>

          {/* 3D Theme Switch Toggle Control */}
          <div className="flex items-center gap-2 bg-black/40 px-2.5 py-1.5 rounded-full border border-amber-500/20" title="Toggle Theme (Light / Dark)">
            <label className="toggle-container">
              <input
                type="checkbox"
                className="toggle-input"
                checked={isDarkTheme}
                onChange={(e) => onToggleTheme(e.target.checked)}
              />
              <div className="toggle-handle-wrapper">
                <div className="toggle-handle">
                  <div className="toggle-handle-knob" />
                  <div className="toggle-handle-bar-wrapper">
                    <div className="toggle-handle-bar" />
                  </div>
                </div>
              </div>
              <div className="toggle-base">
                <div className="toggle-base-inside" />
              </div>
            </label>
            <button
              type="button"
              onClick={() => onToggleTheme(!isDarkTheme)}
              className="text-[11px] font-bold tracking-wider uppercase text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
            >
              {isDarkTheme ? 'Dark' : 'Light'}
            </button>
          </div>

          {/* Shopping Bag Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl bg-amber-500/15 text-amber-300 hover:bg-amber-500/30 border border-amber-500/30 transition-all cursor-pointer shadow-md"
            aria-label="View Order Bag"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-zinc-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-lg border border-black animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile menu toggle & Cart */}
        <div className="flex sm:hidden items-center gap-3">
          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30"
            aria-label="View Order Bag"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-zinc-950 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-200 hover:bg-zinc-800 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Category Pills Navigation Bar */}
      <div className="border-t border-amber-500/10 bg-black/60 py-2.5 px-4 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center gap-2 whitespace-nowrap">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                onSelectCategory(cat.value);
                const catalogEl = document.getElementById('watch-catalog-section');
                if (catalogEl) {
                  catalogEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer tracking-wider ${
                selectedCategory === cat.value
                  ? 'bg-amber-500 text-zinc-950 shadow-md scale-105 border border-amber-300'
                  : 'bg-zinc-800/80 text-zinc-300 hover:bg-amber-500/20 hover:text-amber-300 border border-zinc-700/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-amber-500/20 bg-zinc-950 p-4 space-y-4">
          {/* Mobile Search */}
          <div className="w-full">
            <input
              type="text"
              placeholder="Search watches..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-amber-500/30 bg-zinc-900 text-sm text-white placeholder-zinc-500"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-zinc-800">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Switch Theme</span>
            <div className="flex items-center gap-2">
              <label className="toggle-container">
                <input
                  type="checkbox"
                  className="toggle-input"
                  checked={isDarkTheme}
                  onChange={(e) => onToggleTheme(e.target.checked)}
                />
                <div className="toggle-handle-wrapper">
                  <div className="toggle-handle">
                    <div className="toggle-handle-knob" />
                    <div className="toggle-handle-bar-wrapper">
                      <div className="toggle-handle-bar" />
                    </div>
                  </div>
                </div>
                <div className="toggle-base">
                  <div className="toggle-base-inside" />
                </div>
              </label>
              <button
                type="button"
                onClick={() => onToggleTheme(!isDarkTheme)}
                className="text-xs font-semibold text-amber-400"
              >
                {isDarkTheme ? 'Dark' : 'Light'}
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              onOpenAboutModal();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 text-xs font-bold uppercase tracking-wider text-amber-400"
          >
            Meet Founders: Umer & Hanzla
          </button>
        </div>
      )}
    </header>
  );
};
