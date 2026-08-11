import React from 'react';
import { X, MessageCircle } from 'lucide-react';
import { OWNERS, DISPLAY_WHATSAPP_PRIMARY, DISPLAY_WHATSAPP_SECONDARY, PRIMARY_WHATSAPP } from '../data/watches';
import { Button3DLink } from './Button3D';

interface AboutOwnersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutOwnersModal: React.FC<AboutOwnersModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-500/10 text-amber-600 dark:text-amber-400">
            Founded & Curated By Umer & Hanzla
          </span>
          <h2 className="font-anton text-3xl sm:text-4xl uppercase tracking-wide text-zinc-900 dark:text-white mt-2 mb-3">
            Our Story & Commitment
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
            Welcome to <strong>Umer & Hanzla Watch Co.</strong> We founded this haute horlogerie brand to bring authentic, premium luxury timepieces to watch enthusiasts across Pakistan with direct WhatsApp price quotes, direct personal founder service, and an uncompromising 1-Year Movement Warranty.
          </p>
        </div>

        {/* Owners Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {OWNERS.map((owner) => (
            <div
              key={owner.name}
              className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 text-center flex flex-col items-center justify-between"
            >
              <div className="w-20 h-20 rounded-full border-2 border-amber-500 overflow-hidden mb-4 shadow-lg">
                <img
                  src={owner.avatar}
                  alt={owner.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-anton text-xl uppercase tracking-wide text-zinc-900 dark:text-white">
                {owner.name}
              </h3>
              <p className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-2">
                {owner.role}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">
                "{owner.bio}"
              </p>

              <Button3DLink
                variant="emerald"
                href={`https://wa.me/${owner.whatsapp}?text=${encodeURIComponent(`Assalamu Alaikum ${owner.name}! I am reaching out regarding Umer & Hanzla Watch Co.`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-300" />
                <span>Message {owner.name}</span>
              </Button3DLink>
            </div>
          ))}
        </div>

        {/* Contact info bar */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-xs uppercase text-zinc-900 dark:text-white">
              Official Helpline & Support Numbers:
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-300">
              Primary Order WhatsApp: <strong>{DISPLAY_WHATSAPP_PRIMARY}</strong> | Support: <strong>{DISPLAY_WHATSAPP_SECONDARY}</strong>
            </p>
          </div>

          <Button3DLink
            variant="emerald"
            href={`https://wa.me/${PRIMARY_WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-emerald-300" />
            <span>WhatsApp Support</span>
          </Button3DLink>
        </div>
      </div>
    </div>
  );
};
