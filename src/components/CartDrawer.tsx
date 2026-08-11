import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { CartItem } from '../types';
import { getCartWhatsAppOrderUrl, DISPLAY_WHATSAPP_PRIMARY } from '../data/watches';
import { WatchImage } from './WatchImage';
import { Button3D, Button3DLink } from './Button3D';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (watchId: string, delta: number) => void;
  onRemoveItem: (watchId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="w-screen max-w-md bg-zinc-950 text-white shadow-2xl border-l border-amber-500/20 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-amber-500/20 flex items-center justify-between bg-stone-900/90">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h2 className="font-cinzel text-lg font-bold uppercase tracking-wider text-white">
                  Your Watch Selection
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-zinc-800 text-amber-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 text-zinc-400 space-y-3">
                  <ShoppingBag className="w-12 h-12 mx-auto text-amber-500/40" />
                  <p className="text-sm font-bold text-amber-200 uppercase tracking-wider">Your bag is currently empty</p>
                  <p className="text-xs text-zinc-400">
                    Browse Umer & Hanzla watches and add items to request a custom bulk quote!
                  </p>
                </div>
              ) : (
                cartItems.map(({ watch, quantity }) => (
                  <div
                    key={watch.id}
                    className="flex items-center gap-4 p-3.5 rounded-2xl bg-zinc-900/90 border border-amber-500/20"
                  >
                    <div className="w-16 h-16 rounded-xl bg-stone-950 p-1 flex items-center justify-center shrink-0 border border-amber-500/10">
                      <WatchImage
                        src={watch.image}
                        fallbackSrc={watch.fallbackImage}
                        alt={watch.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-cinzel font-bold text-xs text-amber-100 truncate">
                        {watch.name}
                      </h4>
                      <p className="text-[11px] font-bold text-emerald-400 mt-0.5">
                        Price on WhatsApp Inquiry
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => onUpdateQuantity(watch.id, -1)}
                          className="p-1 rounded-md bg-zinc-800 text-amber-300 hover:bg-zinc-700"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold px-1.5 text-white">{quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(watch.id, 1)}
                          className="p-1 rounded-md bg-zinc-800 text-amber-300 hover:bg-zinc-700"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(watch.id)}
                      className="p-2 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-amber-500/20 bg-stone-900/90 space-y-4">
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
                  <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    Exclusive Price Quote
                  </p>
                  <p className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                    Send bag list to WhatsApp for instant price quote & COD details
                  </p>
                </div>

                <div className="text-[11px] text-zinc-400 flex items-center justify-between font-medium">
                  <span>Delivery: <strong className="text-amber-400">FREE Across Pakistan</strong></span>
                  <span>Payment: <strong className="text-amber-400">Cash on Delivery</strong></span>
                </div>

                {/* Direct 3D WhatsApp Button for full order */}
                <Button3DLink
                  variant="emerald"
                  href={getCartWhatsAppOrderUrl(cartItems)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                  style={{ minWidth: '100%' }}
                >
                  <MessageCircle className="w-5 h-5 text-emerald-300" />
                  <span>Inquire Total & Order via WhatsApp</span>
                </Button3DLink>

                <button
                  onClick={onClearCart}
                  className="w-full text-center text-xs text-zinc-500 hover:text-rose-400 transition-colors py-1 cursor-pointer font-semibold uppercase tracking-wider"
                >
                  Clear Watch Selection
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
