import React, { useState, useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { WatchCatalog } from './components/WatchCatalog';
import { WatchModal } from './components/WatchModal';
import { CartDrawer } from './components/CartDrawer';
import { AboutOwnersModal } from './components/AboutOwnersModal';
import { BackgroundPattern } from './components/BackgroundPattern';
import { Footer } from './components/Footer';
import { WATCHES_CATALOG } from './data/watches';
import { Watch, CategoryType, CartItem } from './types';
import { MessageCircle } from 'lucide-react';
import { PRIMARY_WHATSAPP, DISPLAY_WHATSAPP_PRIMARY } from './data/watches';
import { Button3DLink } from './components/Button3D';

export default function App() {
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedWatchModal, setSelectedWatchModal] = useState<Watch | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('uh_watch_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);

  // Sync theme with HTML class
  useEffect(() => {
    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkTheme]);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('uh_watch_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  const handleAddToCart = (watch: Watch) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.watch.id === watch.id);
      if (existing) {
        return prev.map((item) =>
          item.watch.id === watch.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { watch, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (watchId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.watch.id === watchId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (watchId: string) => {
    setCartItems((prev) => prev.filter((item) => item.watch.id !== watchId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-stone-900 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 font-inter overflow-x-hidden">
      {/* Background Luxury Watch Gear & Watermark Pattern */}
      <BackgroundPattern />

      {/* Navbar */}
      <Navbar
        isDarkTheme={isDarkTheme}
        onToggleTheme={setIsDarkTheme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAboutModal={() => setIsAboutOpen(true)}
      />

      {/* 3D Hero Carousel Section */}
      <HeroSection
        onSelectWatch={(watch) => setSelectedWatchModal(watch)}
        onExploreClick={() => {
          const catalogEl = document.getElementById('watch-catalog-section');
          if (catalogEl) {
            catalogEl.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />

      {/* Category & Products Catalog */}
      <WatchCatalog
        watches={WATCHES_CATALOG}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSelectWatch={(watch) => setSelectedWatchModal(watch)}
        onAddToCart={handleAddToCart}
      />

      {/* Direct Floating WhatsApp Order Button */}
      <div className="fixed bottom-6 right-6 z-40 drop-shadow-2xl">
        <Button3DLink
          variant="emerald"
          href={`https://wa.me/${PRIMARY_WHATSAPP}?text=${encodeURIComponent('Assalamu Alaikum Umer & Hanzla! I would like to inquire about watches from your store.')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Umer & Hanzla on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 text-emerald-300" />
          <span className="hidden sm:inline">WhatsApp ({DISPLAY_WHATSAPP_PRIMARY})</span>
        </Button3DLink>
      </div>

      {/* Footer */}
      <Footer
        onSelectCategory={setSelectedCategory}
        onOpenAboutModal={() => setIsAboutOpen(true)}
      />

      {/* Watch Detail Modal */}
      <WatchModal
        watch={selectedWatchModal}
        onClose={() => setSelectedWatchModal(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Owners Story Modal */}
      <AboutOwnersModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />
    </div>
  );
}
