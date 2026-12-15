import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Crown, Sparkles, Star } from 'lucide-react';
import { BLUE_GOLD_WHITE_PALETTE } from '../data/palettes';

interface SigaramCrestProps {
  primaryColor?: string;
  accentColor?: string;
  className?: string;
}

/**
 * Compact knight-on-mountain emblem matching Sigaram64's brand mark.
 */
export const SigaramCrest: React.FC<SigaramCrestProps> = ({
  primaryColor = BLUE_GOLD_WHITE_PALETTE.goldBright,
  accentColor = BLUE_GOLD_WHITE_PALETTE.heroBg,
  className = 'w-10 h-10',
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 50L25 14L36 30L43 22L56 50H8Z"
        stroke={primaryColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M23 48L25.5 36.5L21 33.5L23.5 26.5L29 21L33 17L35.5 20.5L40 23L37.5 26.5L39.5 31L36 34.5L39 48H23Z"
        fill={primaryColor}
      />
      <circle cx="30" cy="24.5" r="1.4" fill={accentColor} />
      <path
        d="M14 48H50"
        stroke={primaryColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface SigaramOfficialLogoProps {
  className?: string;
  animateFloat?: boolean;
}

/**
 * Renders the official Sigaram 64 logo asset directly as a blendable <img>
 * (no isolating wrapper) so mix-blend-screen + contrast/brightness completely
 * melts the dark backdrop into any Royal Blue surface.
 */
export const SigaramOfficialLogo: React.FC<SigaramOfficialLogoProps> = ({
  className = 'h-14 w-full',
  animateFloat = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex items-center justify-center gap-2.5">
        <SigaramCrest className="w-10 h-10 shrink-0" />
        <div className="leading-none">
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            SIGARAM <span style={{ color: BLUE_GOLD_WHITE_PALETTE.goldBright }}>64</span>
          </span>
          <span className="block text-[9px] tracking-[0.14em] text-white/80 mt-1">
            MASTER THE 64 SQUARES
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src="/assets/aistudio/image_69a47ce7.png"
      alt="SIGARAM 64 — Master the 64 Squares"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${className} object-contain mix-blend-screen brightness-[1.15] contrast-[1.5] select-none ${
        animateFloat ? 'animate-sigaram-float' : ''
      }`}
    />
  );
};

interface MiniChessBannerProps {
  platformTitle: string;
}

/**
 * Full-bleed animated Royal Blue & Metallic Gold chessboard hero banner
 * featuring the seamless Sigaram 64 official logo, dual parallel blue/gold bands,
 * and subtle floating chess motifs.
 */
export const MiniChessBanner: React.FC<MiniChessBannerProps> = ({ platformTitle }) => {
  const c = BLUE_GOLD_WHITE_PALETTE;
  const squares = Array.from({ length: 32 }, (_, idx) => {
    const row = Math.floor(idx / 8);
    const col = idx % 8;
    const isDark = (row + col) % 2 === 1;
    return { idx, row, col, isDark };
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="relative overflow-hidden rounded-[26px] px-4 py-4 border-2 shadow-lg"
      style={{
        background: `linear-gradient(145deg, #091B49 0%, ${c.heroBg} 48%, #1A43A8 100%)`,
        borderColor: c.goldBright,
        boxShadow: '0 14px 30px -10px rgba(18, 46, 114, 0.45), 0 0 0 1px rgba(255, 212, 77, 0.28) inset',
      }}
    >
      {/* Top & bottom parallel Metallic Gold / Royal Blue accent ribbons */}
      <div
        className="absolute top-0 inset-x-0 h-[3px] pointer-events-none"
        style={{
          background: `linear-gradient(90deg, ${c.blueAccent}, ${c.goldBright}, ${c.primary}, ${c.blueAccent})`,
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-[3px] pointer-events-none"
        style={{
          background: `linear-gradient(90deg, ${c.goldBright}, ${c.blueAccent}, ${c.goldBright})`,
        }}
        aria-hidden="true"
      />

      {/* Animated Royal Blue 8x4 chessboard pattern (direct child, no isolating wrapper) */}
      <div
        className="absolute inset-0 grid grid-cols-8 grid-rows-4 pointer-events-none"
        aria-hidden="true"
      >
        {squares.map((sq) => (
          <motion.div
            key={sq.idx}
            animate={
              sq.isDark
                ? { opacity: [0.22, 0.46, 0.22] }
                : { opacity: [0.03, 0.14, 0.03] }
            }
            transition={{
              duration: 3.6,
              repeat: Infinity,
              delay: (sq.col + sq.row) * 0.14,
              ease: 'easeInOut',
            }}
            style={{
              backgroundColor: sq.isDark ? '#07143A' : '#93C5FD',
            }}
          />
        ))}
      </div>

      {/* Subtle pulsing golden aura behind center logo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-24 rounded-full blur-2xl animate-sigaram-glow"
        style={{ background: 'radial-gradient(circle, rgba(255, 212, 77, 0.34) 0%, rgba(29, 78, 216, 0) 72%)' }}
        aria-hidden="true"
      />

      {/* Diagonal golden shimmer sweep */}
      <div
        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFD44D]/15 to-transparent animate-sigaram-shimmer"
        aria-hidden="true"
      />

      {/* Floating subtle gold chess piece silhouettes in corners */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-2.5 text-lg select-none opacity-25 animate-sigaram-float-slow"
        style={{ color: c.goldBright }}
      >
        ♘
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-2 text-lg select-none opacity-25 animate-sigaram-float"
        style={{ color: c.goldBright }}
      >
        ♔
      </span>

      {/* Top row: minimal clean academy header without boxy pill clutter */}
      <div
        className="relative flex items-center justify-between px-0.5 mb-1 pointer-events-none"
        aria-hidden="true"
      >
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-white/90">
          <Sparkles className="w-3.5 h-3.5 animate-sigaram-twinkle" style={{ color: c.goldBright }} />
          <span>64 Squares Academy</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-bold" style={{ color: c.goldBright }}>
          <Crown className="w-3.5 h-3.5 animate-sigaram-wobble" />
          <Star className="w-3 h-3 fill-current animate-sigaram-twinkle" />
        </span>
      </div>

      {/* Direct child <img> so mix-blend-screen blends directly onto the Royal Blue chessboard */}
      <SigaramOfficialLogo animateFloat className="relative w-full h-[74px] sm:h-[80px] my-0.5" />

      {/* Bottom centered platform subtitle flanked by gold rules */}
      <div className="relative flex items-center justify-center gap-2 mt-1.5">
        <span
          className="h-[1px] w-6 rounded-full"
          style={{ background: `linear-gradient(90deg, transparent, ${c.goldBright})` }}
          aria-hidden="true"
        />
        <p className="text-[11px] font-bold tracking-wide text-white/95 text-center">
          {platformTitle}
        </p>
        <span
          className="h-[1px] w-6 rounded-full"
          style={{ background: `linear-gradient(90deg, ${c.goldBright}, transparent)` }}
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
};
