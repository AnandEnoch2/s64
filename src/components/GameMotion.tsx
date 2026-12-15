import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { BLUE_GOLD_WHITE_PALETTE } from '../data/palettes';

type SoundKind = 'tap' | 'nav' | 'win' | 'coin';

let sharedAudioCtx: AudioContext | null = null;
let globalSoundEnabled = true;

export function setGlobalGameSoundEnabled(enabled: boolean) {
  globalSoundEnabled = enabled;
}

export function playGameSound(kind: SoundKind = 'tap') {
  if (!globalSoundEnabled || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    const playTone = (freq: number, start: number, duration: number, gainPeak: number, type: OscillatorType = 'triangle') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    if (kind === 'win') {
      playTone(523.25, now, 0.12, 0.06, 'triangle');
      playTone(659.25, now + 0.09, 0.12, 0.06, 'triangle');
      playTone(783.99, now + 0.18, 0.22, 0.07, 'sine');
    } else if (kind === 'coin') {
      playTone(880, now, 0.08, 0.045, 'sine');
      playTone(1174.66, now + 0.06, 0.14, 0.045, 'sine');
    } else if (kind === 'nav') {
      playTone(587.33, now, 0.08, 0.035, 'triangle');
    } else {
      playTone(660, now, 0.055, 0.025, 'sine');
    }
  } catch {
    // Ignore blocked audio contexts silently
  }
}

interface TapBurst {
  id: number;
  x: number;
  y: number;
  glyph: string;
}

const BURST_GLYPHS = ['★', '✦', '♘', '♔', '⚡', '♕'];

/**
 * Global non-blocking burst feedback layer: every button or interactive tap
 * launches a crisp mini chess/star spark from the exact pointer position.
 */
export const TapReactionLayer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReduced = useReducedMotion();
  const [bursts, setBursts] = useState<TapBurst[]>([]);
  const nextIdRef = useRef(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const node = containerRef.current;
    if (!node) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, [role="button"]');
      if (!interactive) return;

      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = nextIdRef.current++;
      const glyph = BURST_GLYPHS[id % BURST_GLYPHS.length];

      playGameSound('tap');
      setBursts((prev) => [...prev.slice(-6), { id, x, y, glyph }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 520);
    };

    node.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => node.removeEventListener('pointerdown', handlePointerDown);
  }, [prefersReduced]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {children}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
        <AnimatePresence>
          {bursts.map((b) => {
            const containerRect = containerRef.current?.getBoundingClientRect();
            const absX = (containerRect?.left ?? 0) + b.x;
            const absY = (containerRect?.top ?? 0) + b.y;
            return (
              <div
                key={b.id}
                className="absolute"
                style={{ left: absX, top: absY }}
              >
                {/* Expanding golden halo ring */}
                <motion.span
                  initial={{ scale: 0.3, opacity: 0.85 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2"
                  style={{ borderColor: BLUE_GOLD_WHITE_PALETTE.goldBright }}
                />
                {/* Jumping golden chess/star emblem */}
                <motion.span
                  initial={{ x: -6, y: -4, scale: 0.6, opacity: 1 }}
                  animate={{ x: 6, y: -32, scale: 1.25, opacity: 0, rotate: 16 }}
                  transition={{ duration: 0.48, ease: 'easeOut' }}
                  className="absolute text-sm font-bold drop-shadow"
                  style={{ color: BLUE_GOLD_WHITE_PALETTE.goldBright }}
                >
                  {b.glyph}
                </motion.span>
                {/* Sky-blue sparkle particle */}
                <motion.span
                  initial={{ x: 0, y: 0, scale: 0.7, opacity: 0.95 }}
                  animate={{ x: -18, y: -22, scale: 0.2, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ backgroundColor: BLUE_GOLD_WHITE_PALETTE.sky }}
                />
                {/* Coral mini spark particle */}
                <motion.span
                  initial={{ x: 0, y: 0, scale: 0.7, opacity: 0.95 }}
                  animate={{ x: 18, y: -18, scale: 0.2, opacity: 0 }}
                  transition={{ duration: 0.42, ease: 'easeOut' }}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: BLUE_GOLD_WHITE_PALETTE.coral }}
                />
              </div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

/**
 * Smooth Instagram/gaming-style scroll reveal for sections & cards.
 * Uses compositor-only transforms and viewport amount:'some' so items never stay stuck hidden.
 */
export const ScrollRevealCard: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        delay,
        type: 'spring',
        stiffness: 320,
        damping: 25,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Razor-thin glowing scroll indicator linked to the scrollable <main> container.
 */
export const ScrollProgressBar: React.FC<{
  containerRef: React.RefObject<HTMLElement | null>;
}> = ({ containerRef }) => {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative h-[3px] w-full overflow-hidden bg-white/10 shrink-0" aria-hidden="true">
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          background: `linear-gradient(90deg, ${BLUE_GOLD_WHITE_PALETTE.sky}, ${BLUE_GOLD_WHITE_PALETTE.goldBright}, ${BLUE_GOLD_WHITE_PALETTE.coral})`,
        }}
        className="h-full w-full"
      />
    </div>
  );
};

/**
 * Subtle floating chess pieces & stars drifting in the dark blue backdrop.
 */
export const FloatingChessSky: React.FC = () => {
  const pieces = [
    { glyph: '♘', top: '12%', left: '6%', size: 'text-xl', color: '#7DD3FC', delay: '0s' },
    { glyph: '♔', top: '28%', right: '7%', size: 'text-lg', color: '#FFD44D', delay: '1.1s' },
    { glyph: '♖', top: '52%', left: '5%', size: 'text-base', color: '#A78BFA', delay: '2.2s' },
    { glyph: '♗', top: '70%', right: '8%', size: 'text-xl', color: '#34D399', delay: '0.7s' },
    { glyph: '♕', top: '86%', left: '10%', size: 'text-base', color: '#FDBA74', delay: '1.8s' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          className={`absolute ${p.size} select-none animate-sigaram-drift`}
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            color: p.color,
            animationDelay: p.delay,
          }}
        >
          {p.glyph}
        </span>
      ))}
    </div>
  );
};
