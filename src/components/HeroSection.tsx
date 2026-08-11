import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { HERO_WATCHES, getWhatsAppOrderUrl, DISPLAY_WHATSAPP_PRIMARY } from '../data/watches';
import { Watch } from '../types';
import { Button3DLink } from './Button3D';

interface HeroSectionProps {
  onSelectWatch: (watch: Watch) => void;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectWatch, onExploreClick }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  const activeWatch = HERO_WATCHES[activeIndex];

  // Window resize handler for responsiveness
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Preload all 4 hero images on mount
  useEffect(() => {
    HERO_WATCHES.forEach((watch) => {
      const img = new Image();
      img.src = watch.image;
    });
  }, []);

  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => {
      if (direction === 'next') {
        return (prev + 1) % HERO_WATCHES.length;
      } else {
        return (prev + HERO_WATCHES.length - 1) % HERO_WATCHES.length;
      }
    });

    setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  };

  // Grain SVG Data URI
  const grainSvg = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='noise'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23noise)' opacity='0.08'/></svg>`;

  return (
    <div
      style={{
        backgroundColor: activeWatch.heroBgColor || '#1A181B',
        transition: 'background-color 650ms cubic-bezier(0.4, 0, 0.2, 1)',
        fontFamily: "'Inter', sans-serif",
      }}
      className="relative w-full overflow-hidden select-none text-white"
    >
      <div className="relative w-full h-screen overflow-hidden">
        {/* 1. SVG Grain Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-50 opacity-40"
          style={{
            backgroundImage: `url("${grainSvg}")`,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        {/* 2. Giant Ghost Text */}
        <div
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none z-[2]"
          style={{ top: '16%' }}
        >
          <span
            className="font-anton font-black uppercase text-white tracking-tight leading-none opacity-20 text-center"
            style={{
              fontSize: 'clamp(80px, 22vw, 320px)',
              letterSpacing: '-0.02em',
            }}
          >
            UMER & HANZLA
          </span>
        </div>

        {/* 3. Top Header / Brand Tagline */}
        <div className="absolute top-6 left-4 sm:left-8 z-[60] flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
            UMER & HANZLA WATCH CO.
          </span>
        </div>

        {/* Top Right Quick WhatsApp Header Info */}
        <div className="absolute top-6 right-4 sm:right-8 z-[60] hidden md:flex items-center gap-4 text-xs font-medium text-white/80 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/15">
          <span className="flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            Direct WhatsApp: <strong className="text-white">{DISPLAY_WHATSAPP_PRIMARY}</strong>
          </span>
        </div>

        {/* 4. Carousel 3D Watches */}
        <div className="absolute inset-0 z-[3]">
          {HERO_WATCHES.map((item, index) => {
            // Determine role relative to activeIndex
            const center = activeIndex;
            const left = (activeIndex + HERO_WATCHES.length - 1) % HERO_WATCHES.length;
            const right = (activeIndex + 1) % HERO_WATCHES.length;
            const back = (activeIndex + 2) % HERO_WATCHES.length;

            let roleStyle: React.CSSProperties = {};

            if (index === center) {
              roleStyle = {
                transform: `translateX(-50%) scale(${isMobile ? 1.2 : 1.6})`,
                filter: 'blur(0px)',
                opacity: 1,
                zIndex: 20,
                left: '50%',
                height: isMobile ? '58%' : '88%',
                bottom: isMobile ? '24%' : '2%',
              };
            } else if (index === left) {
              roleStyle = {
                transform: 'translateX(-50%) scale(1)',
                filter: 'blur(2px)',
                opacity: 0.8,
                zIndex: 10,
                left: isMobile ? '20%' : '30%',
                height: isMobile ? '18%' : '30%',
                bottom: isMobile ? '32%' : '14%',
              };
            } else if (index === right) {
              roleStyle = {
                transform: 'translateX(-50%) scale(1)',
                filter: 'blur(2px)',
                opacity: 0.8,
                zIndex: 10,
                left: isMobile ? '80%' : '70%',
                height: isMobile ? '18%' : '30%',
                bottom: isMobile ? '32%' : '14%',
              };
            } else {
              // back item
              roleStyle = {
                transform: 'translateX(-50%) scale(0.9)',
                filter: 'blur(4px)',
                opacity: 0.5,
                zIndex: 5,
                left: '50%',
                height: isMobile ? '14%' : '24%',
                bottom: isMobile ? '32%' : '14%',
              };
            }

            return (
              <div
                key={item.id}
                onClick={() => onSelectWatch(item)}
                className="absolute cursor-pointer transition-all duration-[650ms] cubic-bezier(0.4,0,0.2,1) aspect-[0.6/1]"
                style={{
                  ...roleStyle,
                  willChange: 'transform, filter, opacity, left',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className="w-full h-full object-contain object-bottom drop-shadow-2xl transition-transform hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src !== item.fallbackImage) {
                      target.src = item.fallbackImage;
                    }
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 5. Bottom-Left Details + Nav Buttons */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-16 sm:left-12 md:left-20 z-[60] max-w-sm sm:max-w-md bg-black/20 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/10"
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-2">
            <Sparkles className="w-3 h-3" />
            {activeWatch.badge || 'Featured Collection'}
          </div>

          <p className="font-cinzel font-bold uppercase tracking-wider mb-2 text-xl sm:text-2xl text-white drop-shadow-md">
            {activeWatch.name}
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-xs uppercase tracking-wider mb-3">
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            Price Available via WhatsApp
          </div>

          <p className="hidden sm:block text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4 line-clamp-2 font-medium">
            {activeWatch.description}
          </p>

          <div className="flex items-center gap-3">
            {/* Arrow Nav Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('prev')}
                disabled={isAnimating}
                aria-label="Previous Watch"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white/80 flex items-center justify-center text-white transition-all hover:scale-108 hover:bg-white/15 active:scale-95 disabled:opacity-50"
              >
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.25} />
              </button>

              <button
                onClick={() => navigate('next')}
                disabled={isAnimating}
                aria-label="Next Watch"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white/80 flex items-center justify-center text-white transition-all hover:scale-108 hover:bg-white/15 active:scale-95 disabled:opacity-50"
              >
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.25} />
              </button>
            </div>

            {/* Direct 3D WhatsApp Button for active item */}
            <Button3DLink
              variant="emerald"
              href={getWhatsAppOrderUrl(activeWatch)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span>Order via WhatsApp</span>
            </Button3DLink>
          </div>
        </div>

        {/* 6. Bottom-Right "DISCOVER COLLECTION" Link */}
        <div className="absolute bottom-6 right-4 sm:bottom-16 sm:right-10 z-[60]">
          <button
            onClick={onExploreClick}
            className="flex items-center gap-2 font-anton text-white opacity-90 hover:opacity-100 transition-opacity uppercase group cursor-pointer"
            style={{
              fontSize: 'clamp(20px, 3.5vw, 48px)',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            <span>DISCOVER ALL WATCHES</span>
            <ArrowRight className="w-6 h-6 sm:w-10 sm:h-10 transition-transform group-hover:translate-x-2" strokeWidth={2.25} />
          </button>
        </div>
      </div>
    </div>
  );
};
