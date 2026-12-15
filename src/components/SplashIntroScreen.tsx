import React, { useEffect, useState } from 'react';
import { Coins, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BLUE_GOLD_WHITE_PALETTE, Language } from '../data/palettes';
import { FloatingChessSky } from './GameMotion';

interface SplashIntroScreenProps {
  language: Language;
  onComplete: () => void;
}

interface EmergingItem {
  id: string;
  symbol: string;
  isCoin?: boolean;
  dx: number;
  dy: number;
  delay: number;
  rotate: number;
  color: string;
}

const EMERGING_BURST: EmergingItem[] = [
  { id: 'knight-tl', symbol: '♘', dx: -116, dy: -94, delay: 0.25, rotate: -18, color: '#FFD44D' },
  { id: 'king-tr', symbol: '♔', dx: 112, dy: -98, delay: 0.32, rotate: 14, color: '#FDE68A' },
  { id: 'queen-l', symbol: '♕', dx: -132, dy: 6, delay: 0.4, rotate: -12, color: '#7DD3FC' },
  { id: 'rook-r', symbol: '♖', dx: 132, dy: 12, delay: 0.46, rotate: 16, color: '#FFD44D' },
  { id: 'bishop-bl', symbol: '♗', dx: -102, dy: 102, delay: 0.54, rotate: -20, color: '#38BDF8' },
  { id: 'coin-br', symbol: '★', isCoin: true, dx: 104, dy: 96, delay: 0.58, rotate: 24, color: '#F6B92A' },
  { id: 'coin-top', symbol: '✦', isCoin: true, dx: -14, dy: -130, delay: 0.36, rotate: 18, color: '#FFD44D' },
  { id: 'spark-tr', symbol: '✦', dx: 74, dy: -126, delay: 0.48, rotate: 45, color: '#38BDF8' },
  { id: 'spark-bl', symbol: '★', dx: -68, dy: 120, delay: 0.62, rotate: -35, color: '#FFD44D' },
];

export const SplashIntroScreen: React.FC<SplashIntroScreenProps> = ({
  language,
  onComplete,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2450;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2650);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center justify-between w-full h-full overflow-hidden px-6 py-8 select-none"
      style={{
        background: `radial-gradient(circle at 50% 42%, rgba(246, 185, 42, 0.16) 0%, rgba(18, 43, 110, 0.42) 38%, #040B20 88%)`,
        color: '#FFFFFF',
      }}
    >
      <FloatingChessSky />

      {/* Subtle animated checkerboard horizon grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(45deg, rgba(255,212,77,0.3) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,212,77,0.3) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(56,189,248,0.28) 75%), linear-gradient(-45deg, transparent 75%, rgba(56,189,248,0.28) 75%)',
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 0 18px, 18px -18px, -18px 0',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
        }}
      />

      {/* Top Tagline */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.45 }}
        className="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] uppercase"
        style={{ color: c.goldBright }}
      >
        <Sparkles className="w-3.5 h-3.5 animate-sigaram-twinkle" />
        <span>64 SQUARES ARENA</span>
        <Sparkles className="w-3.5 h-3.5 animate-sigaram-twinkle" />
      </motion.div>

      {/* Centerpiece: Enhanced Round Icon + Emerging Chess & Coin Burst + Galloping Motion */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center w-56 h-56">
          {/* Expanding Golden Shockwave Ring #1 */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.45, opacity: 0.85 }}
            animate={{ scale: [0.65, 1.55], opacity: [0.75, 0] }}
            transition={{ duration: 1.55, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-36 h-36 rounded-full border-2 pointer-events-none"
            style={{ borderColor: c.goldBright }}
          />

          {/* Expanding Sky-Blue Shockwave Ring #2 */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.55, opacity: 0.7 }}
            animate={{ scale: [0.72, 1.75], opacity: [0.6, 0] }}
            transition={{ duration: 1.8, delay: 0.45, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-36 h-36 rounded-full border pointer-events-none"
            style={{ borderColor: c.sky }}
          />

          {/* Orbiting Dashed Gold Ring */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            className="absolute w-40 h-40 rounded-full border-2 border-dashed opacity-70 pointer-events-none"
            style={{ borderColor: c.goldBright }}
          />

          {/* Emerging Chess Pieces, Coins & Sparks Launching Out from Icon Center */}
          {EMERGING_BURST.map((item) => (
            <motion.div
              key={item.id}
              aria-hidden="true"
              initial={{ x: 0, y: 0, scale: 0.15, opacity: 0, rotate: 0 }}
              animate={{
                x: [0, item.dx * 0.75, item.dx],
                y: [0, item.dy * 0.82 - 10, item.dy],
                scale: [0.2, 1.22, 0.96],
                opacity: [0, 1, 0.92],
                rotate: [0, item.rotate * 0.6, item.rotate],
              }}
              transition={{
                duration: 1.25,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute pointer-events-none flex items-center justify-center"
              style={{
                color: item.color,
                textShadow: '0 4px 14px rgba(246, 185, 42, 0.55)',
              }}
            >
              {item.isCoin ? (
                <span className="w-7 h-7 rounded-full flex items-center justify-center bg-[#0F204D]/90 border border-[#FFD44D]/70 shadow-md animate-sigaram-coin">
                  <Coins className="w-4 h-4" style={{ color: c.goldBright }} />
                </span>
              ) : (
                <span className="text-2xl font-bold leading-none animate-sigaram-float">
                  {item.symbol}
                </span>
              )}
            </motion.div>
          ))}

          {/* Enhanced Circular Sigaram 64 App Icon with Galloping Stride Motion */}
          <motion.div
            initial={{ scale: 0.2, rotate: -14, opacity: 0 }}
            animate={{
              scale: [0.2, 1.12, 1, 1.05, 0.98, 1.03, 1],
              y: [20, -10, 0, -9, 0, -5, 0],
              rotate: [-14, 4, 0, -4, 3, -2, 0],
              opacity: 1,
            }}
            transition={{
              duration: 1.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-32 h-32 rounded-full p-1"
            style={{
              background: `linear-gradient(135deg, ${c.goldBright} 0%, ${c.primary} 55%, ${c.sky} 100%)`,
              boxShadow:
                '0 0 42px rgba(246, 185, 42, 0.45), 0 18px 34px -8px rgba(2, 6, 23, 0.85)',
            }}
          >
            <img
              src="/sigaram-icon-round.png"
              alt="Sigaram 64 Crest"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover"
            />
          </motion.div>
        </div>

        {/* Brand Wordmark Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.42, type: 'spring', stiffness: 280, damping: 22 }}
          className="text-center mt-1 space-y-1.5"
        >
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white">
            SIGARAM <span style={{ color: c.goldBright }}>64</span>
          </h1>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/85">
            {language === 'ta' ? 'சிகரம் 64 · AI சதுரங்க உலகம்' : 'MASTER THE 64 SQUARES'}
          </p>
        </motion.div>
      </div>

      {/* Bottom Galloping Knight Progress Track */}
      <div className="relative z-10 w-full max-w-[270px] space-y-3">
        <div className="relative pt-6">
          {/* Running Knight Character Galloping Across Progress Bar */}
          <motion.div
            aria-hidden="true"
            className="absolute top-0 -translate-x-1/2 flex items-center gap-0.5 pointer-events-none"
            style={{ left: `${Math.max(8, Math.min(94, progress))}%` }}
          >
            <span
              className="text-xl leading-none animate-sigaram-gallop drop-shadow"
              style={{ color: c.goldBright }}
            >
              ♘
            </span>
          </motion.div>

          {/* Glowing Gold Track */}
          <div
            className="w-full h-2.5 rounded-full overflow-hidden border p-0.5"
            style={{
              backgroundColor: 'rgba(15, 32, 77, 0.85)',
              borderColor: 'rgba(255, 212, 77, 0.45)',
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-75"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${c.sky} 0%, ${c.primary} 50%, ${c.goldBright} 100%)`,
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono-tabular font-bold">
          <span className="text-white/80">
            {language === 'ta' ? 'ஆப் தயாராகிறது...' : 'Launching Chess Arena...'}
          </span>
          <span style={{ color: c.goldBright }}>{progress}%</span>
        </div>

        <div className="flex justify-center pt-0.5">
          <button
            type="button"
            onClick={onComplete}
            className="text-[11px] font-bold tracking-wide text-white/65 hover:text-white px-3 py-1 rounded-xl transition-colors"
          >
            {language === 'ta' ? 'தொடரவும் →' : 'Enter Now →'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
