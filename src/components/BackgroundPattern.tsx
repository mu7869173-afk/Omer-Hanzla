import React from 'react';
import { motion } from 'motion/react';

export const BackgroundPattern: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Radial Gold Ambient Lighting Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/15 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-amber-600/10 dark:bg-amber-500/10 rounded-full blur-[140px]" />
      <div className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] bg-amber-500/10 dark:bg-amber-500/10 rounded-full blur-[160px]" />

      {/* Rotating Watch Gear Mechanism 1 (Top Right) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-24 -right-24 opacity-[0.06] dark:opacity-[0.12] text-amber-500"
      >
        <svg width="450" height="450" viewBox="0 0 200 200" fill="currentColor">
          <path d="M100 20 a 80 80 0 1 0 0.1 0 M100 35 a 65 65 0 1 1 -0.1 0" fillRule="evenodd" />
          <circle cx="100" cy="100" r="25" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <rect
              key={deg}
              x="94"
              y="10"
              width="12"
              height="20"
              rx="3"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((deg) => (
            <line
              key={deg}
              x1="100"
              y1="35"
              x2="100"
              y2="75"
              stroke="currentColor"
              strokeWidth="4"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* Counter-rotating Watch Gear Mechanism 2 (Bottom Left) */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
        className="absolute top-2/3 -left-28 opacity-[0.05] dark:opacity-[0.1] text-amber-400"
      >
        <svg width="400" height="400" viewBox="0 0 200 200" fill="currentColor">
          <path d="M100 30 a 70 70 0 1 0 0.1 0 M100 45 a 55 55 0 1 1 -0.1 0" fillRule="evenodd" />
          <circle cx="100" cy="100" r="20" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={deg}
              x="92"
              y="15"
              width="16"
              height="25"
              rx="4"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* Repeating Diagonal Brand Watermark */}
      <div className="absolute inset-0 flex flex-col justify-around opacity-[0.03] dark:opacity-[0.06] font-cinzel font-black uppercase text-amber-500 tracking-[0.3em] rotate-[-12deg] scale-125">
        <div className="whitespace-nowrap text-3xl sm:text-5xl">
          UMER & HANZLA • HAUTE HORLOGERIE • UMER & HANZLA • HAUTE HORLOGERIE • UMER & HANZLA
        </div>
        <div className="whitespace-nowrap text-3xl sm:text-5xl ml-32">
          LUXURY TIMEPIECES • PAKISTAN OFFICIAL STORE • LUXURY TIMEPIECES • PAKISTAN
        </div>
        <div className="whitespace-nowrap text-3xl sm:text-5xl -ml-20">
          UMER & HANZLA • HAUTE HORLOGERIE • UMER & HANZLA • HAUTE HORLOGERIE • UMER & HANZLA
        </div>
        <div className="whitespace-nowrap text-3xl sm:text-5xl ml-48">
          LUXURY TIMEPIECES • PAKISTAN OFFICIAL STORE • LUXURY TIMEPIECES • PAKISTAN
        </div>
        <div className="whitespace-nowrap text-3xl sm:text-5xl -ml-10">
          UMER & HANZLA • HAUTE HORLOGERIE • UMER & HANZLA • HAUTE HORLOGERIE • UMER & HANZLA
        </div>
      </div>
    </div>
  );
};
