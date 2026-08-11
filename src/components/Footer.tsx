import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ShieldCheck, Truck, Phone, Clock, Heart } from 'lucide-react';
import { DISPLAY_WHATSAPP_PRIMARY, DISPLAY_WHATSAPP_SECONDARY, PRIMARY_WHATSAPP } from '../data/watches';
import { CategoryType } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryType) => void;
  onOpenAboutModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenAboutModal }) => {
  return (
    <footer className="relative z-10 bg-zinc-950/95 text-zinc-300 pt-16 pb-12 border-t border-amber-500/20 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Guarantees Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-amber-500/20 text-center md:text-left"
        >
          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Free Countrywide Delivery</h4>
              <p className="text-xs text-zinc-400">Cash on Delivery available everywhere in Pakistan</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">1-Year Warranty</h4>
              <p className="text-xs text-zinc-400">100% Movement performance guarantee</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Direct WhatsApp Order</h4>
              <p className="text-xs text-zinc-400">Instant confirmation with Umer & Hanzla</p>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 border-b border-amber-500/20"
        >
          {/* Col 1: Brand & Owners */}
          <div className="space-y-4 md:col-span-1">
            <span className="font-cinzel font-bold text-2xl tracking-widest uppercase text-white block">
              UMER & HANZLA
            </span>
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-amber-400 block -mt-3">
              HAUTE HORLOGERIE
            </span>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Founded & managed by <strong>Umer</strong> and <strong>Hanzla</strong>. Dedicated to curating high-craftsmanship watches for Men & Women with instant WhatsApp ordering.
            </p>
            <button
              onClick={onOpenAboutModal}
              className="text-xs font-bold text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Learn More About Founders →
            </button>
          </div>

          {/* Col 2: Watch Categories */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-sm uppercase font-bold tracking-wider text-white">
              Watch Collections
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <button onClick={() => onSelectCategory('men')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Men's Luxury Watches
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('women')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Women's Elegant Watches
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('luxury')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Gold & Skeleton Collection
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('chronograph')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Sports & Chronographs
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('couple')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Couple Gift Matching Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct WhatsApp Order Contacts */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-sm uppercase font-bold tracking-wider text-white">
              Order & Helpline
            </h4>
            <div className="space-y-2 text-xs text-zinc-400">
              <div className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-zinc-300 font-bold">Primary Order WhatsApp:</span>
                  <a
                    href={`https://wa.me/${PRIMARY_WHATSAPP}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline font-semibold"
                  >
                    {DISPLAY_WHATSAPP_PRIMARY}
                  </a>
                  <p className="text-[10px] text-zinc-500">(Direct msg for order & watch picture inquiries)</p>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-zinc-300 font-bold">Helpline & Support:</span>
                  <a href={`tel:${DISPLAY_WHATSAPP_SECONDARY}`} className="text-amber-400 hover:underline font-semibold">
                    {DISPLAY_WHATSAPP_SECONDARY}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Store Guarantee & Hours */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-sm uppercase font-bold tracking-wider text-white">
              Customer Trust
            </h4>
            <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/20 text-xs space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Clock className="w-4 h-4" />
                <span>24/7 WhatsApp Response</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Click any watch's "Order via WhatsApp" button to send the watch photo and details directly to Umer & Hanzla's official WhatsApp.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 text-center sm:text-left gap-4">
          <p>© {new Date().getFullYear()} Umer & Hanzla Watch Co. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Handcrafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> by Owners Umer & Hanzla
          </p>
        </div>
      </div>
    </footer>
  );
};
