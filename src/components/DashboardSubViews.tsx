import React, { useState } from 'react';
import {
  ArrowLeft,
  Ban,
  Bot,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ClipboardList,
  Clock,
  Coins,
  Crown,
  Dices,
  Eye,
  Flag,
  GraduationCap,
  Heart,
  Library,
  Lightbulb,
  Puzzle,
  Radio,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BLUE_GOLD_WHITE_PALETTE,
  Language,
  NavSectionId,
} from '../data/palettes';
import {
  FAMOUS_GAMES,
  FamousGameItem,
  FINISHED_TOURNAMENTS,
  FinishedTournamentItem,
  RecentGameItem,
} from '../data/dashboardData';
import { EndgameLabView } from './EndgameLabView';
import { MateDrillsView } from './MateDrillsView';
import { OpeningTrainerView } from './OpeningTrainerView';
import { playGameSound, ScrollRevealCard } from './GameMotion';

interface DashboardSubViewsProps {
  section: Exclude<NavSectionId, 'home'>;
  language: Language;
  onToggleLanguage?: () => void;
  selectedGameForReview: RecentGameItem | FamousGameItem | null;
  onSelectGameForReview: (game: RecentGameItem | FamousGameItem) => void;
  onBackHome: () => void;
  onNavigate: (section: NavSectionId) => void;
  aiWins: number;
  onIncrementAiWin: () => void;
}

// Exact Daily Puzzle 3 / 10 board from uploaded screenshot (1... bxa3, White to play Rh8#)
const DAILY_PUZZLE_3_BOARD: Record<string, { glyph: string; white: boolean }> = {
  '0-5': { glyph: '♖', white: true }, // f8
  '1-2': { glyph: '♟', white: false }, // c7
  '1-7': { glyph: '♚', white: false }, // h7
  '2-2': { glyph: '♜', white: false }, // c6
  '2-3': { glyph: '♟', white: false }, // d6
  '2-6': { glyph: '♟', white: false }, // g6
  '3-0': { glyph: '♟', white: false }, // a5
  '4-3': { glyph: '♗', white: true }, // d4
  '4-4': { glyph: '♙', white: true }, // e4
  '4-6': { glyph: '♛', white: false }, // g4
  '5-0': { glyph: '♟', white: false }, // a3 (after bxa3)
  '5-1': { glyph: '♙', white: true }, // b3
  '5-2': { glyph: '♙', white: true }, // c3
  '6-2': { glyph: '♙', white: true }, // c2
  '6-6': { glyph: '♗', white: true }, // g2
  '7-6': { glyph: '♔', white: true }, // g1
};

export const DashboardSubViews: React.FC<DashboardSubViewsProps> = ({
  section,
  language,
  onToggleLanguage,
  selectedGameForReview,
  onSelectGameForReview,
  onBackHome,
  onNavigate,
  aiWins,
  onIncrementAiWin,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;

  // Play Chess state
  const [playMode, setPlayMode] = useState<'computer' | 'online'>('computer');
  const [gameType, setGameType] = useState<'rated' | 'casual'>('rated');
  const [selectedOpponent, setSelectedOpponent] = useState<
    'promotion' | 'easier' | 'match' | 'harder'
  >('promotion');
  const [timeControl, setTimeControl] = useState<'3+2' | '5 min' | '10 min' | '15+10'>('10 min');
  const [ratedGamesLeft, setRatedGamesLeft] = useState(10);
  const [matchStatus, setMatchStatus] = useState<string | null>(null);

  // Daily Puzzles (Puzzle 3 / 10) state
  const [dailyBoard, setDailyBoard] = useState(DAILY_PUZZLE_3_BOARD);
  const [dailySelectedSq, setDailySelectedSq] = useState<string | null>(null);
  const [dailyHintActive, setDailyHintActive] = useState(false);
  const [dailySolved, setDailySolved] = useState(false);
  const [dailyHearts, setDailyHearts] = useState(3);
  const [dailyTab, setDailyTab] = useState<'moves' | 'info'>('moves');
  const [dailyMsg, setDailyMsg] = useState<string | null>(null);
  const [dailyMoveIndex, setDailyMoveIndex] = useState(1);

  // Opening trainer line selector
  const [activeOpeningIdx, setActiveOpeningIdx] = useState(0);

  // Tournament tabs & joined/detail state
  const [tournamentTab, setTournamentTab] = useState<'live' | 'upcoming' | 'finished'>('live');
  const [joinedTournament, setJoinedTournament] = useState<string | null>(null);
  const [selectedFinishedTournament, setSelectedFinishedTournament] =
    useState<FinishedTournamentItem | null>(null);

  const renderHeader = (
    title: string,
    subtitle: string,
    IconComponent?: React.ComponentType<{ className?: string }>,
    iconBg: string = c.skySoft,
    iconColor: string = c.blueAccent,
    chessGlyph: string = '♘'
  ) => (
    <div className="space-y-2">
      <motion.button
        type="button"
        whileHover={{ x: -2 }}
        whileTap={{ scale: 0.94 }}
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold kid-btn-press"
        style={{ backgroundColor: c.surface, borderColor: c.border, color: c.blueAccent }}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{language === 'en' ? 'Back to Home' : 'முகப்புக்குத் திரும்பு'}</span>
      </motion.button>

      <div className="flex items-center gap-3">
        {IconComponent && (
          <div
            className="w-11 h-11 rounded-2xl border-2 flex items-center justify-center shrink-0 shadow-xs animate-sigaram-hop"
            style={{ backgroundColor: iconBg, borderColor: c.goldBorder, color: iconColor }}
          >
            <IconComponent className="w-5 h-5" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h1 className="font-display text-xl font-bold leading-tight" style={{ color: c.textPrimary }}>
              {title}
            </h1>
            <span className="text-lg leading-none animate-sigaram-gallop shrink-0" aria-hidden="true">
              {chessGlyph}
            </span>
          </div>
          <p className="text-xs font-medium mt-0.5" style={{ color: c.textSecondary }}>
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );

  if (section === 'play') {
    const opponents = [
      {
        id: 'easier' as const,
        tier: 'Easier',
        name: 'Bishop Striker',
        rating: '~780 rating',
        tint: c.mintSoft,
        border: c.mintBorder,
        ink: c.mintInk,
      },
      {
        id: 'match' as const,
        tier: 'Your match',
        name: 'Rook Defender',
        rating: '~850 rating',
        tint: c.skySoft,
        border: c.skyBorder,
        ink: c.skyInk,
      },
      {
        id: 'harder' as const,
        tier: 'Harder',
        name: 'Board Tactician',
        rating: '~920 rating',
        tint: c.berrySoft,
        border: c.berryBorder,
        ink: c.berryInk,
      },
    ];

    const timeControls = [
      { id: '3+2' as const, label: '3+2', sub: 'Blitz' },
      { id: '5 min' as const, label: '5 min', sub: 'Blitz' },
      { id: '10 min' as const, label: '10 min', sub: 'Rapid' },
      { id: '15+10' as const, label: '15+10', sub: 'Rapid' },
    ];

    const getOpponentLabel = () => {
      if (playMode === 'online') return 'Online Opponent (~821)';
      if (selectedOpponent === 'promotion') return 'Apprentice Bot (~575)';
      const found = opponents.find((o) => o.id === selectedOpponent);
      return `${found?.name} (${found?.rating})`;
    };

    return (
      <div className="space-y-3.5">
        {renderHeader(
          'Play Chess',
          'Choose your game mode and settings',
          Bot,
          c.coralSoft,
          c.coralInk,
          '♞'
        )}

        {/* 1. 3 Colorful Game Mode Cards */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              setPlayMode('computer');
              setMatchStatus(null);
            }}
            className="rounded-2xl border-2 border-b-[4px] p-2.5 flex flex-col items-center text-center gap-1.5 kid-btn-press"
            style={{
              backgroundColor: playMode === 'computer' ? c.heroBoardDark : c.surface,
              borderColor: playMode === 'computer' ? c.primary : c.border,
            }}
          >
            <span
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                playMode === 'computer' ? 'animate-sigaram-hop' : ''
              }`}
              style={{
                backgroundColor: playMode === 'computer' ? c.primary : c.skySoft,
                color: playMode === 'computer' ? c.primaryText : c.blueAccent,
              }}
            >
              <Bot className="w-4 h-4" />
            </span>
            <span
              className="font-display text-xs font-bold leading-tight"
              style={{ color: playMode === 'computer' ? c.goldBright : c.textPrimary }}
            >
              vs Computer
            </span>
            <span
              className="text-[10px] leading-tight"
              style={{ color: playMode === 'computer' ? c.heroSubtext : c.textMuted }}
            >
              Stockfish AI
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPlayMode('online');
              setMatchStatus(null);
            }}
            className="rounded-2xl border-2 border-b-[4px] p-2.5 flex flex-col items-center text-center gap-1.5 kid-btn-press"
            style={{
              backgroundColor: playMode === 'online' ? c.heroBoardDark : c.surface,
              borderColor: playMode === 'online' ? c.primary : c.border,
            }}
          >
            <span
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                playMode === 'online' ? 'animate-sigaram-hop' : ''
              }`}
              style={{
                backgroundColor: playMode === 'online' ? c.primary : c.coralSoft,
                color: playMode === 'online' ? c.primaryText : c.coralInk,
              }}
            >
              <Zap className="w-4 h-4" />
            </span>
            <span
              className="font-display text-xs font-bold leading-tight"
              style={{ color: playMode === 'online' ? c.goldBright : c.textPrimary }}
            >
              Play Online / Friends
            </span>
            <span
              className="text-[10px] leading-tight"
              style={{ color: playMode === 'online' ? c.heroSubtext : c.textMuted }}
            >
              Find Opponent &amp; Challenge
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('tournaments')}
            className="rounded-2xl border-2 border-b-[4px] p-2.5 flex flex-col items-center text-center gap-1.5 kid-btn-press"
            style={{
              backgroundColor: c.surface,
              borderColor: c.border,
            }}
          >
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: c.accentSoft, color: c.goldInk }}
            >
              <Trophy className="w-4 h-4" />
            </span>
            <span
              className="font-display text-xs font-bold leading-tight"
              style={{ color: c.textPrimary }}
            >
              Tournaments
            </span>
            <span className="text-[10px] leading-tight" style={{ color: c.textMuted }}>
              Arenas &amp; Swiss
            </span>
          </button>
        </div>

        {/* 2. Rated / Casual Mode Toggle */}
        <ScrollRevealCard>
          <div
            className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl border-2"
            style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border }}
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setGameType('rated')}
              className="rounded-xl border-2 p-2.5 text-left transition-colors kid-btn-press"
              style={{
                backgroundColor: gameType === 'rated' ? c.accentSoft : 'transparent',
                borderColor: gameType === 'rated' ? c.primary : 'transparent',
              }}
            >
              <div className="flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 shrink-0 animate-sigaram-wobble" style={{ color: c.goldInk }} />
                <span className="font-display text-xs font-bold" style={{ color: c.textPrimary }}>
                  Rated
                </span>
              </div>
              <p className="text-[10px] mt-0.5" style={{ color: c.textSecondary }}>
                Counts for rating &amp; level
              </p>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setGameType('casual')}
              className="rounded-xl border-2 p-2.5 text-left transition-colors kid-btn-press"
              style={{
                backgroundColor: gameType === 'casual' ? c.mintSoft : 'transparent',
                borderColor: gameType === 'casual' ? c.mint : 'transparent',
              }}
            >
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 shrink-0" style={{ color: c.mintInk }} />
                <span className="font-display text-xs font-bold" style={{ color: c.textPrimary }}>
                  Casual
                </span>
              </div>
              <p className="text-[10px] mt-0.5" style={{ color: c.textSecondary }}>
                Practice with hints &amp; undo
              </p>
            </motion.button>
          </div>
        </ScrollRevealCard>

        {/* 3. Rated / Casual Game Rules Card */}
        <div
          className="rounded-2xl border-2 p-3 space-y-1.5"
          style={{ backgroundColor: c.surface, borderColor: c.border }}
        >
          <p className="font-display text-xs font-bold" style={{ color: c.goldInk }}>
            {gameType === 'rated' ? 'Rated game rules' : 'Casual game rules'}
          </p>
          {gameType === 'rated' ? (
            <>
              <div
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold"
                style={{ color: c.textPrimary }}
              >
                <span className="inline-flex items-center gap-1">
                  <Ban className="w-3 h-3" style={{ color: c.error }} /> No hints
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Ban className="w-3 h-3" style={{ color: c.error }} /> No undo
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Dices className="w-3 h-3" style={{ color: c.blueAccent }} /> Random colour
                </span>
              </div>
              <p className="text-[11px] leading-snug" style={{ color: c.textSecondary }}>
                Leaving the game before it ends counts as a loss. The computer considers draw
                offers after move 30.
              </p>
              <p className="text-[11px] font-bold font-mono-tabular" style={{ color: c.mintInk }}>
                {ratedGamesLeft} of 10 rated games left today
              </p>
            </>
          ) : (
            <p className="text-[11px] leading-snug" style={{ color: c.textSecondary }}>
              Hints enabled · Undo allowed · Choose your colour. Practice freely without
              affecting your rating or daily limit.
            </p>
          )}
        </div>

        {playMode === 'computer' && (
          <>
            {/* 4. Level 1 Promotion Match Card */}
            <ScrollRevealCard>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  playGameSound('tap');
                  setSelectedOpponent('promotion');
                }}
                className="w-full rounded-3xl border-2 p-3.5 text-left kid-btn-press shadow-xs"
                style={{
                  background:
                    selectedOpponent === 'promotion'
                      ? `linear-gradient(135deg, ${c.heroBg} 0%, #1D4ED8 100%)`
                      : c.surface,
                  borderColor:
                    selectedOpponent === 'promotion' ? c.goldBright : c.border,
                }}
              >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-2xl border-2 flex flex-col items-center justify-center shrink-0 font-mono-tabular"
                    style={{
                      backgroundColor:
                        selectedOpponent === 'promotion'
                          ? 'rgba(255,255,255,0.14)'
                          : c.accentSoft,
                      borderColor: c.goldBright,
                      color:
                        selectedOpponent === 'promotion'
                          ? c.goldBright
                          : c.goldInk,
                    }}
                  >
                    <span className="text-[8px] font-bold leading-none">LVL</span>
                    <span className="text-xs font-extrabold leading-tight">L1</span>
                  </div>
                  <div className="min-w-0">
                    <p
                      className="font-display text-sm font-bold leading-snug"
                      style={{
                        color:
                          selectedOpponent === 'promotion'
                            ? '#FFFFFF'
                            : c.textPrimary,
                      }}
                    >
                      Level 1 Promotion Match{' '}
                      <span
                        className="text-[10px] font-extrabold ml-1"
                        style={{
                          color:
                            selectedOpponent === 'promotion'
                              ? c.goldBright
                              : c.goldInk,
                        }}
                      >
                        · LEVEL-UP GAME
                      </span>
                    </p>
                    <p
                      className="text-[11px] mt-0.5 leading-snug"
                      style={{
                        color:
                          selectedOpponent === 'promotion'
                            ? c.heroSubtext
                            : c.textSecondary,
                      }}
                    >
                      Beat this computer to move up a level ({aiWins}/3 wins so far)
                    </p>
                    <p
                      className="text-[10px] mt-1 font-mono-tabular"
                      style={{
                        color:
                          selectedOpponent === 'promotion'
                            ? 'rgba(255,255,255,0.78)'
                            : c.textMuted,
                      }}
                    >
                      vs computer {aiWins > 0 ? aiWins - 1 : 0} · online wins 1/1
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span
                    className="inline-block px-2 py-1 rounded-xl border text-[10px] font-mono-tabular font-bold"
                    style={{
                      borderColor: c.goldBright,
                      color:
                        selectedOpponent === 'promotion'
                          ? c.goldBright
                          : c.goldInk,
                    }}
                  >
                    ~575 rating
                  </span>
                  <p
                    className="text-[10px] mt-1 font-semibold"
                    style={{
                      color:
                        selectedOpponent === 'promotion'
                          ? c.heroSubtext
                          : c.textMuted,
                    }}
                  >
                    Apprentice Bot
                  </p>
                </div>
              </div>
              </motion.button>
            </ScrollRevealCard>

            {/* 5. Or A Rated Match Near Your Rating */}
            <ScrollRevealCard delay={0.05}>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold tracking-wide">
                  <span style={{ color: c.textMuted }}>
                    OR A RATED MATCH NEAR YOUR RATING
                  </span>
                  <span className="font-mono-tabular inline-flex items-center gap-1" style={{ color: c.goldInk }}>
                    <Coins className="w-3 h-3 animate-sigaram-coin" style={{ color: c.primary }} />
                    <span>Your rating 821</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {opponents.map((op) => {
                    const active = selectedOpponent === op.id;
                    return (
                      <motion.button
                        key={op.id}
                        type="button"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => {
                          playGameSound('tap');
                          setSelectedOpponent(op.id);
                        }}
                        className="rounded-2xl border-2 border-b-[4px] p-2.5 text-left kid-btn-press"
                        style={{
                          backgroundColor: active ? c.heroBoardDark : op.tint,
                          borderColor: active ? c.primary : op.border,
                        }}
                      >
                        <p
                          className="font-display text-xs font-bold truncate"
                          style={{ color: active ? '#FFFFFF' : c.textPrimary }}
                        >
                          {op.tier}
                        </p>
                        <p
                          className="text-[10px] truncate mt-0.5"
                          style={{ color: active ? c.heroSubtext : c.textSecondary }}
                        >
                          {op.name}
                        </p>
                        <p
                          className="font-mono-tabular text-[10px] font-extrabold mt-1.5"
                          style={{ color: active ? c.goldBright : op.ink }}
                        >
                          {op.rating}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>

                <p className="text-[10px]" style={{ color: c.textMuted }}>
                  Wins count toward your next level against your level&apos;s computer or a
                  stronger one.
                </p>
              </div>
            </ScrollRevealCard>
          </>
        )}

        {playMode === 'online' && (
          <div
            className="rounded-3xl border-2 p-4 space-y-2"
            style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder }}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 animate-sigaram-wobble" style={{ color: c.blueAccent }} />
              <p className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
                Online Matchmaking &amp; School Friends
              </p>
            </div>
            <p className="text-xs leading-snug" style={{ color: c.textSecondary }}>
              Pairs you with an active Sigaram64 player near your 821 rating across Tamil
              Nadu schools.
            </p>
          </div>
        )}

        {/* 6. Time Control */}
        <div className="space-y-1.5">
          <p className="text-[10px] font-extrabold tracking-wider" style={{ color: c.textMuted }}>
            TIME CONTROL
          </p>
          <div className="grid grid-cols-4 gap-2">
            {timeControls.map((tc) => {
              const active = timeControl === tc.id;
              return (
                <button
                  key={tc.id}
                  type="button"
                  onClick={() => setTimeControl(tc.id)}
                  className="min-h-[50px] rounded-2xl border-2 border-b-[4px] px-2 py-1.5 flex flex-col items-center justify-center kid-btn-press"
                  style={{
                    backgroundColor: active ? c.heroBoardDark : c.surface,
                    borderColor: active ? c.primary : c.border,
                  }}
                >
                  <span
                    className="font-mono-tabular text-xs font-extrabold leading-tight"
                    style={{ color: active ? c.goldBright : c.textPrimary }}
                  >
                    {tc.label}
                  </span>
                  <span
                    className="text-[10px] leading-tight mt-0.5"
                    style={{ color: active ? c.heroSubtext : c.textMuted }}
                  >
                    {tc.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 7. Primary Start Rated / Casual Game CTA */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            playGameSound('coin');
            if (gameType === 'rated') {
              setRatedGamesLeft((n) => Math.max(0, n - 1));
            }
            setMatchStatus(`${getOpponentLabel()} · ${timeControl}`);
          }}
          className="relative overflow-hidden w-full min-h-[52px] rounded-2xl border-b-[4px] font-display font-bold text-base flex items-center justify-center gap-2 kid-btn-press shadow-sm"
          style={{
            backgroundColor: c.primary,
            borderColor: c.primaryBorder,
            color: c.primaryText,
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-sigaram-shimmer"
          />
          <Trophy className="w-4 h-4 animate-sigaram-wobble" />
          <span>
            {gameType === 'rated' ? 'Start Rated Game →' : 'Start Casual Game →'}
          </span>
        </motion.button>

        <AnimatePresence>
          {matchStatus && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-3xl p-4 space-y-2.5 border-2"
              style={{ backgroundColor: c.heroBg, borderColor: c.goldBright, color: '#FFFFFF' }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold inline-flex items-center gap-1.5" style={{ color: c.goldBright }}>
                  <Coins className="w-3.5 h-3.5 animate-sigaram-coin" />
                  <span>{gameType === 'rated' ? 'Rated' : 'Casual'} · {matchStatus}</span>
                </span>
                <span className="font-mono-tabular text-xs text-white/85">1. e4 ...</span>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playGameSound('win');
                  onIncrementAiWin();
                }}
                disabled={aiWins >= 3}
                className="w-full min-h-[44px] rounded-2xl border-b-[4px] font-display font-bold text-xs disabled:opacity-60 kid-btn-press"
                style={{
                  backgroundColor: c.primary,
                  borderColor: c.primaryBorder,
                  color: c.primaryText,
                }}
              >
                {aiWins >= 3
                  ? 'Level 1 Promotion Wins Complete (3/3)'
                  : `Record Win (+1 AI Win · ${aiWins}/3)`}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (section === 'puzzles') {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

    const handleDailySquareTap = (row: number, col: number) => {
      if (dailySolved) return;
      const key = `${row}-${col}`;
      const cell = dailyBoard[key];

      if (!dailySelectedSq) {
        if (cell?.white) {
          setDailySelectedSq(key);
          setDailyMsg(null);
          playGameSound('tap');
        }
        return;
      }

      if (dailySelectedSq === key) {
        setDailySelectedSq(null);
        return;
      }

      // Winning checkmate move: White Rook f8 (0-5) -> h8 (0-7)
      if (dailySelectedSq === '0-5' && key === '0-7') {
        const next = { ...dailyBoard };
        next['0-7'] = next['0-5'];
        delete next['0-5'];
        setDailyBoard(next);
        setDailySelectedSq(null);
        setDailyHintActive(false);
        setDailySolved(true);
        setDailyMoveIndex(2);
        setDailyMsg('Checkmate! 2. Rh8# — Awesome job! Puzzle 3 / 10 solved!');
        playGameSound('win');
        return;
      }

      if (cell?.white) {
        setDailySelectedSq(key);
        setDailyMsg(null);
        playGameSound('tap');
      } else {
        setDailySelectedSq(null);
        setDailyHearts((h) => Math.max(1, h - 1));
        setDailyMsg('Almost! Look for a forcing Rook check supported by the d4 Bishop.');
      }
    };

    const handleShowSolution = () => {
      const next = { ...DAILY_PUZZLE_3_BOARD };
      next['0-7'] = next['0-5'];
      delete next['0-5'];
      setDailyBoard(next);
      setDailySelectedSq(null);
      setDailyHintActive(false);
      setDailySolved(true);
      setDailyMoveIndex(2);
      setDailyMsg('Solution played: 2. Rh8# (Checkmate protected by Bd4).');
      playGameSound('win');
    };

    const handleResetDaily = () => {
      setDailyBoard(DAILY_PUZZLE_3_BOARD);
      setDailySelectedSq(null);
      setDailyHintActive(false);
      setDailySolved(false);
      setDailyHearts(3);
      setDailyMoveIndex(1);
      setDailyMsg(null);
    };

    const steps = [
      { num: 1, status: 'fail' as const, label: 'FAIL' },
      { num: 2, status: 'fail' as const, label: 'FAIL' },
      { num: 3, status: dailySolved ? ('done' as const) : ('now' as const), label: dailySolved ? 'DONE' : 'NOW' },
      { num: 4, status: 'todo' as const, label: '#4' },
      { num: 5, status: 'todo' as const, label: '#5' },
      { num: 6, status: 'todo' as const, label: '#6' },
      { num: 7, status: 'todo' as const, label: '#7' },
      { num: 8, status: 'todo' as const, label: '#8' },
    ];

    return (
      <div className="space-y-3">
        {/* Top Row: Back + Puzzle 3 / 10 */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to Home"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-2xl border-2 kid-btn-press"
              style={{ backgroundColor: c.surface, borderColor: c.border, color: c.blueAccent }}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-xs animate-sigaram-float"
                style={{ backgroundColor: c.mintSoft, color: c.mintInk }}
              >
                <Puzzle className="w-4 h-4" />
              </div>
              <span className="font-display text-base font-bold" style={{ color: c.textPrimary }}>
                Puzzle 3 / 10
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetDaily}
            aria-label="Reset puzzle"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-2xl border-2 kid-btn-press"
            style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder, color: c.blueAccent }}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* 8x8 Chessboard Card + Player Bar */}
        <div
          className="rounded-3xl border-2 p-2.5 space-y-2.5 shadow-sm"
          style={{ backgroundColor: c.surface, borderColor: c.border }}
        >
          <div
            className="grid grid-cols-8 aspect-square w-full rounded-2xl overflow-hidden border-2"
            style={{ borderColor: c.goldBorder }}
          >
            {Array.from({ length: 64 }, (_, idx) => {
              const row = Math.floor(idx / 8);
              const col = idx % 8;
              const key = `${row}-${col}`;
              const isDark = (row + col) % 2 === 1;
              const cell = dailyBoard[key];
              const isSelected = dailySelectedSq === key;
              const isLastMoveSquare = key === '4-1' || key === '5-0'; // b4 -> a3 (bxa3)
              const isHintSquare = dailyHintActive && (key === '0-5' || key === '0-7');

              let bg = isDark ? '#2852AD' : '#F3F7FF';
              if (isLastMoveSquare) bg = isDark ? '#9A772A' : '#F2D682';
              if (isHintSquare) bg = '#FFD44D';
              if (isSelected) bg = c.primary;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleDailySquareTap(row, col)}
                  aria-label={`${files[col]}${ranks[row]}`}
                  className="relative flex items-center justify-center text-xl sm:text-2xl leading-none select-none transition-colors active:scale-95"
                  style={{
                    backgroundColor: bg,
                    color: cell?.white
                      ? isDark && !isLastMoveSquare && !isHintSquare && !isSelected
                        ? '#FFFFFF'
                        : '#102454'
                      : isDark && !isLastMoveSquare && !isHintSquare && !isSelected
                      ? '#FFD44D'
                      : '#102454',
                  }}
                >
                  {col === 0 && (
                    <span
                      className="absolute top-0.5 left-0.5 text-[8px] font-mono-tabular font-bold opacity-75"
                      style={{ color: isDark ? '#FFFFFF' : '#102454' }}
                    >
                      {ranks[row]}
                    </span>
                  )}
                  {row === 7 && (
                    <span
                      className="absolute bottom-0.5 right-0.5 text-[8px] font-mono-tabular font-bold opacity-75"
                      style={{ color: isDark ? '#FFFFFF' : '#102454' }}
                    >
                      {files[col]}
                    </span>
                  )}
                  {cell?.glyph && (
                    <motion.span
                      key={`${key}-${cell.glyph}`}
                      initial={{ scale: 0.78 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                    >
                      {cell.glyph}
                    </motion.span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Player Bar: J john */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-xl font-display text-xs font-bold flex items-center justify-center border"
                style={{ backgroundColor: c.primary, borderColor: c.primaryBorder, color: c.primaryText }}
              >
                J
              </div>
              <span className="font-display text-xs font-bold" style={{ color: c.textPrimary }}>
                john
              </span>
            </div>
            <span className="text-[11px] font-bold" style={{ color: c.blueAccent }}>
              White to move
            </span>
          </div>
        </div>

        {/* Checkmate Celebration Banner */}
        <AnimatePresence>
          {dailySolved && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="rounded-2xl border-2 px-3.5 py-2.5 flex items-center justify-between gap-2"
              style={{ backgroundColor: c.mintSoft, borderColor: c.mint }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-sigaram-twinkle shrink-0" style={{ color: c.mintInk }} />
                <span className="font-display text-xs font-bold" style={{ color: c.mintInk }}>
                  Brilliant Checkmate! 2. Rh8# (+15 XP)
                </span>
              </div>
              <Coins className="w-4 h-4 shrink-0 animate-sigaram-coin" style={{ color: c.primary }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Turn Status, Stepper, Hint/Solution, Moves/Info & Playback Card */}
        <ScrollRevealCard>
          <div
            className="rounded-3xl border-2 overflow-hidden shadow-xs"
            style={{ backgroundColor: c.surface, borderColor: c.border }}
          >
          {/* Your turn + Hearts + 3/10 */}
          <div
            className="p-3.5 flex items-center justify-between gap-2 border-b-2"
            style={{ borderColor: c.surfaceSubtle }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: dailySolved ? c.mintSoft : c.skySoft,
                  color: dailySolved ? c.mintInk : c.blueAccent,
                }}
              >
                <Target className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
                  {dailySolved ? 'Puzzle Solved!' : 'Your turn'}
                </p>
                <p className="text-[11px] truncate" style={{ color: c.textSecondary }}>
                  Find the best move for ♔ White
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3].map((idx) => (
                  <Heart
                    key={idx}
                    className="w-3.5 h-3.5 transition-transform"
                    style={{
                      color: idx <= dailyHearts ? '#EF4444' : c.border,
                      fill: idx <= dailyHearts ? '#EF4444' : 'transparent',
                    }}
                  />
                ))}
                <span
                  className="font-mono-tabular text-[11px] font-bold ml-1"
                  style={{ color: c.textPrimary }}
                >
                  {dailyHearts}/3
                </span>
              </div>
              <span
                className="font-mono-tabular text-[11px] font-extrabold px-2 py-0.5 rounded-xl"
                style={{ backgroundColor: c.skySoft, color: c.blueAccent }}
              >
                3/10
              </span>
            </div>
          </div>

          {/* 1-8 Colorful Stepper Bar */}
          <div
            className="px-3 py-2.5 border-b-2 overflow-x-auto no-scrollbar"
            style={{ backgroundColor: c.canvas, borderColor: c.surfaceSubtle }}
          >
            <div className="flex items-center justify-between gap-2 min-w-[300px]">
              {steps.map((step) => {
                const isFail = step.status === 'fail';
                const isNow = step.status === 'now';
                const isDone = step.status === 'done';
                return (
                  <div key={step.num} className="flex flex-col items-center gap-1">
                    <motion.div
                      animate={isNow ? { scale: [1, 1.08, 1] } : {}}
                      transition={isNow ? { repeat: Infinity, duration: 2 } : {}}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-mono-tabular font-extrabold border-2"
                      style={{
                        backgroundColor: isFail
                          ? c.errorBg
                          : isNow
                          ? c.primary
                          : isDone
                          ? c.mintSoft
                          : c.surface,
                        borderColor: isFail
                          ? c.error
                          : isNow
                          ? c.goldInk
                          : isDone
                          ? c.mint
                          : c.border,
                        color: isFail
                          ? c.error
                          : isNow
                          ? c.primaryText
                          : isDone
                          ? c.mintInk
                          : c.textMuted,
                      }}
                    >
                      {isFail ? '×' : isDone ? '✓' : step.num}
                    </motion.div>
                    <span
                      className="text-[9px] font-extrabold font-mono-tabular"
                      style={{
                        color: isFail
                          ? c.error
                          : isNow
                          ? c.goldInk
                          : isDone
                          ? c.mintInk
                          : c.textMuted,
                      }}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hint & View Solution Buttons */}
          <div className="grid grid-cols-2 border-b-2" style={{ borderColor: c.surfaceSubtle }}>
            <button
              type="button"
              onClick={() => {
                setDailyHintActive((prev) => !prev);
                setDailyMsg('Hint: Check the f8 Rook and d4 Bishop battery aimed at h8.');
              }}
              className="min-h-[44px] flex items-center justify-center gap-1.5 text-xs font-bold border-r-2 kid-btn-press"
              style={{ backgroundColor: c.accentSoft, borderColor: c.surfaceSubtle, color: c.goldInk }}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Hint</span>
            </button>
            <button
              type="button"
              onClick={handleShowSolution}
              className="min-h-[44px] flex items-center justify-center gap-1.5 text-xs font-bold kid-btn-press"
              style={{ backgroundColor: c.skySoft, color: c.blueAccent }}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Solution</span>
            </button>
          </div>

          {/* Moves | Info Tabs */}
          <div className="grid grid-cols-2 border-b-2" style={{ borderColor: c.surfaceSubtle }}>
            <button
              type="button"
              onClick={() => setDailyTab('moves')}
              className="relative min-h-[40px] font-display text-xs font-bold transition-colors"
              style={{
                color: dailyTab === 'moves' ? c.blueAccent : c.textMuted,
              }}
            >
              Moves
              {dailyTab === 'moves' && (
                <motion.span
                  layoutId="puzzle-tab-underline"
                  className="absolute bottom-0 inset-x-4 h-[3px] rounded-full"
                  style={{ backgroundColor: c.primary }}
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => setDailyTab('info')}
              className="relative min-h-[40px] font-display text-xs font-bold transition-colors"
              style={{
                color: dailyTab === 'info' ? c.blueAccent : c.textMuted,
              }}
            >
              Info
              {dailyTab === 'info' && (
                <motion.span
                  layoutId="puzzle-tab-underline"
                  className="absolute bottom-0 inset-x-4 h-[3px] rounded-full"
                  style={{ backgroundColor: c.primary }}
                />
              )}
            </button>
          </div>

          {/* Moves / Info Content */}
          <div className="p-3 min-h-[76px]">
            {dailyTab === 'moves' ? (
              <div className="space-y-1.5 font-mono-tabular text-xs">
                <div
                  className="grid grid-cols-3 items-center px-2.5 py-1.5 rounded-xl"
                  style={{ backgroundColor: c.surfaceSubtle }}
                >
                  <span style={{ color: c.textMuted }}>1.</span>
                  <span style={{ color: c.textMuted }}>...</span>
                  <span className="font-bold" style={{ color: c.textPrimary }}>
                    ♟ bxa3
                  </span>
                </div>
                {dailySolved && dailyMoveIndex === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="grid grid-cols-3 items-center px-2.5 py-1.5 rounded-xl"
                    style={{ backgroundColor: c.accentSoft }}
                  >
                    <span style={{ color: c.textMuted }}>2.</span>
                    <span className="font-bold" style={{ color: c.blueAccent }}>
                      ♖ Rh8#
                    </span>
                    <span className="font-bold" style={{ color: c.goldInk }}>Mate</span>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="space-y-1 text-xs">
                <p className="font-bold" style={{ color: c.textPrimary }}>
                  Mate in 1 · Bishop &amp; Rook Battery
                </p>
                <p style={{ color: c.textSecondary }}>
                  Puzzle #3 of 10 · Rating 1180 · Find the forcing checkmate move for White.
                </p>
              </div>
            )}

            {dailyMsg && !dailySolved && (
              <p
                className="mt-2.5 text-[11px] font-bold"
                style={{ color: c.blueAccent }}
              >
                {dailyMsg}
              </p>
            )}
          </div>

          {/* Playback Controls Row */}
          <div
            className="grid grid-cols-4 border-t-2"
            style={{ backgroundColor: c.canvas, borderColor: c.surfaceSubtle }}
          >
            <button
              type="button"
              onClick={handleResetDaily}
              aria-label="First move"
              className="min-h-[44px] flex items-center justify-center kid-btn-press"
              style={{ color: c.blueAccent }}
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (dailySolved) {
                  setDailyBoard(DAILY_PUZZLE_3_BOARD);
                  setDailyMoveIndex(1);
                }
              }}
              aria-label="Previous move"
              className="min-h-[44px] flex items-center justify-center kid-btn-press"
              style={{ color: c.blueAccent }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (dailySolved) {
                  handleShowSolution();
                }
              }}
              aria-label="Next move"
              className="min-h-[44px] flex items-center justify-center kid-btn-press"
              style={{ color: c.blueAccent }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleShowSolution}
              aria-label="Last move"
              className="min-h-[44px] flex items-center justify-center kid-btn-press"
              style={{ color: c.blueAccent }}
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        </ScrollRevealCard>
      </div>
    );
  }

  if (section === 'endgame-lab') {
    return (
      <EndgameLabView
        language={language}
        onBackHome={onBackHome}
        onToggleLanguage={onToggleLanguage}
      />
    );
  }

  if (section === 'mate-drills') {
    return (
      <MateDrillsView
        language={language}
        onBackHome={onBackHome}
        onToggleLanguage={onToggleLanguage}
      />
    );
  }

  if (section === 'tournaments') {
    const upcomingEvents = [
      { id: 'coimbatore', name: 'Coimbatore District Rapid', time: 'Today · 6:00 PM IST', format: '10+0 Swiss · 5 Rounds', tint: c.skySoft, border: c.skyBorder },
      { id: 'tn-arena', name: 'Tamil Nadu Schools Weekly Arena', time: 'Sat · 4:30 PM IST', format: '5+3 Arena · 60 mins', tint: c.accentSoft, border: c.goldBorder },
      { id: 'state-u15', name: 'Sigaram U-15 Rated Qualifier', time: 'Sun · 10:00 AM IST', format: '15+10 Classical', tint: c.berrySoft, border: c.berryBorder },
    ];

    return (
      <div className="space-y-3.5">
        {renderHeader(
          'Tournaments',
          'Arena and Swiss events for your school and everyone',
          Trophy,
          c.accentSoft,
          c.goldInk,
          '♕'
        )}

        {/* Top 3 Mode Cards (vs Computer redirects to Play section) */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              setPlayMode('computer');
              setMatchStatus(null);
              onNavigate('play');
            }}
            className="rounded-2xl border-2 border-b-[4px] p-2.5 flex flex-col items-center text-center gap-1.5 kid-btn-press"
            style={{
              backgroundColor: c.surface,
              borderColor: c.border,
            }}
          >
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: c.skySoft, color: c.blueAccent }}
            >
              <Bot className="w-4 h-4" />
            </span>
            <span className="font-display text-xs font-bold leading-tight" style={{ color: c.textPrimary }}>
              vs Computer
            </span>
            <span className="text-[10px] leading-tight" style={{ color: c.textMuted }}>
              Stockfish AI
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPlayMode('online');
              setMatchStatus(null);
              onNavigate('play');
            }}
            className="rounded-2xl border-2 border-b-[4px] p-2.5 flex flex-col items-center text-center gap-1.5 kid-btn-press"
            style={{
              backgroundColor: c.surface,
              borderColor: c.border,
            }}
          >
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: c.coralSoft, color: c.coralInk }}
            >
              <Zap className="w-4 h-4" />
            </span>
            <span className="font-display text-xs font-bold leading-tight" style={{ color: c.textPrimary }}>
              Play Online / Friends
            </span>
            <span className="text-[10px] leading-tight" style={{ color: c.textMuted }}>
              Find Opponent &amp; Challenge
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTournamentTab('live')}
            className="rounded-2xl border-2 border-b-[4px] p-2.5 flex flex-col items-center text-center gap-1.5 kid-btn-press"
            style={{
              backgroundColor: c.heroBoardDark,
              borderColor: c.primary,
            }}
          >
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center animate-sigaram-hop"
              style={{ backgroundColor: c.primary, color: c.primaryText }}
            >
              <Trophy className="w-4 h-4" />
            </span>
            <span className="font-display text-xs font-bold leading-tight" style={{ color: c.goldBright }}>
              Tournaments
            </span>
            <span className="text-[10px] leading-tight" style={{ color: c.heroSubtext }}>
              Arenas &amp; Swiss
            </span>
          </button>
        </div>

        {/* Live / Upcoming / Finished Segmented Tabs */}
        <div
          className="inline-flex items-center gap-1 p-1.5 rounded-2xl border-2"
          style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border }}
        >
          {(
            [
              { id: 'live' as const, label: 'Live', icon: Radio },
              { id: 'upcoming' as const, label: 'Upcoming', icon: Calendar },
              { id: 'finished' as const, label: 'Finished', icon: Flag },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = tournamentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTournamentTab(tab.id)}
                className="relative min-h-[38px] px-3.5 rounded-xl font-display text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                style={{
                  color: active ? c.primaryText : c.textSecondary,
                }}
              >
                {active && (
                  <motion.span
                    layoutId="tournament-tab-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: c.primary }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tournament Tab Content */}
        {tournamentTab === 'live' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border-2 px-5 py-10 text-center flex flex-col items-center justify-center gap-2"
            style={{ backgroundColor: c.surface, borderColor: c.border }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-1 animate-sigaram-float"
              style={{ backgroundColor: c.accentSoft, color: c.goldInk }}
            >
              <Trophy className="w-6 h-6" />
            </div>
            <h2 className="font-display text-base font-bold" style={{ color: c.textPrimary }}>
              No live tournaments right now
            </h2>
            <p className="text-xs leading-relaxed max-w-[260px]" style={{ color: c.textSecondary }}>
              Check back soon or ask your school administrator to schedule one.
            </p>
          </motion.div>
        )}

        {tournamentTab === 'upcoming' && (
          <div className="space-y-2.5">
            {upcomingEvents.map((ev, evIdx) => {
              const joined = joinedTournament === ev.id;
              return (
                <ScrollRevealCard key={ev.id} delay={evIdx * 0.05}>
                  <motion.div
                    whileHover={{ y: -2, scale: 1.01 }}
                    className="rounded-3xl border-2 p-3.5 space-y-2.5"
                    style={{ backgroundColor: c.surface, borderColor: ev.border }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
                          {ev.name}
                        </h2>
                        <p className="text-xs mt-0.5 font-medium" style={{ color: c.textSecondary }}>
                          {ev.time} · {ev.format}
                        </p>
                      </div>
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 animate-sigaram-wobble"
                        style={{ backgroundColor: ev.tint, color: c.goldInk }}
                      >
                        <Trophy className="w-4 h-4" />
                      </span>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        playGameSound(joined ? 'tap' : 'win');
                        setJoinedTournament(joined ? null : ev.id);
                      }}
                      className="w-full min-h-[44px] rounded-2xl border-b-[4px] font-display text-xs font-bold kid-btn-press"
                      style={{
                        backgroundColor: joined ? c.mintSoft : c.primary,
                        borderColor: joined ? c.mint : c.primaryBorder,
                        color: joined ? c.mintInk : c.primaryText,
                      }}
                    >
                      {joined ? 'Registered — Starts Soon!' : 'Join Event'}
                    </motion.button>
                  </motion.div>
                </ScrollRevealCard>
              );
            })}
          </div>
        )}

        {tournamentTab === 'finished' && (
          <div className="space-y-3">
            {selectedFinishedTournament && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl border-2 p-4 space-y-3 shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${c.heroBg} 0%, #1D4ED8 100%)`,
                  borderColor: c.goldBright,
                  color: '#FFFFFF',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold" style={{ color: c.goldBright }}>
                      Finished · Open to all
                    </p>
                    <h2 className="font-display text-base font-bold text-white mt-0.5">
                      {selectedFinishedTournament.title}
                    </h2>
                    <p className="text-xs text-white/80">{selectedFinishedTournament.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFinishedTournament(null)}
                    aria-label="Close tournament details"
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-white/85 hover:bg-white/15 kid-btn-press"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div
                  className="grid grid-cols-3 gap-2 pt-2 border-t text-center"
                  style={{ borderColor: 'rgba(255,255,255,0.16)' }}
                >
                  <div>
                    <p className="text-[10px] text-white/75">CONTROL</p>
                    <p className="font-mono-tabular text-xs font-bold text-white mt-0.5">
                      {selectedFinishedTournament.control}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/75">
                      {selectedFinishedTournament.formatLabel}
                    </p>
                    <p className="font-mono-tabular text-xs font-bold text-white mt-0.5">
                      {selectedFinishedTournament.formatValue}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/75">PLAYERS</p>
                    <p
                      className="font-mono-tabular text-xs font-bold mt-0.5"
                      style={{ color: c.goldBright }}
                    >
                      {selectedFinishedTournament.players}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span style={{ color: c.goldBright }}>
                    ⚡ Berserk Enabled
                  </span>
                  <span className="text-white/90 font-semibold">
                    {selectedFinishedTournament.winner
                      ? `1st Place: ${selectedFinishedTournament.winner}`
                      : 'No games played'}
                  </span>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 gap-2.5">
              {FINISHED_TOURNAMENTS.map((ft, ftIdx) => {
                const isSelected = selectedFinishedTournament?.id === ft.id;
                return (
                  <ScrollRevealCard key={ft.id} delay={Math.min(ftIdx * 0.05, 0.2)}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="rounded-3xl border-2 p-3.5 space-y-3"
                      style={{
                        backgroundColor: c.surface,
                        borderColor: isSelected ? c.primary : c.border,
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-bold" style={{ color: c.blueAccent }}>
                            Finished <span aria-hidden="true">·</span> Open to all
                          </p>
                          <h3
                            className="font-display text-sm font-bold mt-0.5"
                            style={{ color: c.textPrimary }}
                          >
                            {ft.title}
                          </h3>
                          <p className="text-[11px]" style={{ color: c.textSecondary }}>
                            {ft.subtitle}
                          </p>
                        </div>
                        <span
                          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                          style={{ backgroundColor: c.accentSoft, color: c.goldInk }}
                        >
                          <Trophy className="w-4 h-4 animate-sigaram-wobble" />
                        </span>
                      </div>

                      <div
                        className="grid grid-cols-3 gap-2 rounded-2xl border p-2.5 text-center"
                        style={{ backgroundColor: c.canvas, borderColor: c.border }}
                      >
                        <div>
                          <div className="inline-flex items-center gap-1 font-mono-tabular text-xs font-bold" style={{ color: c.textPrimary }}>
                            <Clock className="w-3 h-3" style={{ color: c.skyInk }} />
                            <span>{ft.control}</span>
                          </div>
                          <p className="text-[9px] font-bold tracking-wider mt-0.5" style={{ color: c.textMuted }}>
                            CONTROL
                          </p>
                        </div>

                        <div>
                          <div className="inline-flex items-center gap-1 font-mono-tabular text-xs font-bold" style={{ color: c.textPrimary }}>
                            <Zap className="w-3 h-3" style={{ color: c.coralInk }} />
                            <span>{ft.formatValue}</span>
                          </div>
                          <p className="text-[9px] font-bold tracking-wider mt-0.5" style={{ color: c.textMuted }}>
                            {ft.formatLabel}
                          </p>
                        </div>

                        <div>
                          <div className="inline-flex items-center gap-1 font-mono-tabular text-xs font-bold" style={{ color: c.textPrimary }}>
                            <Users className="w-3 h-3" style={{ color: c.berryInk }} />
                            <span>{ft.players}</span>
                          </div>
                          <p className="text-[9px] font-bold tracking-wider mt-0.5" style={{ color: c.textMuted }}>
                            PLAYERS
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {ft.berserk && (
                          <p className="text-[11px] font-bold flex items-center gap-1" style={{ color: c.goldInk }}>
                            <Zap className="w-3 h-3" />
                            <span>Berserk Enabled</span>
                          </p>
                        )}

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => {
                            playGameSound('tap');
                            setSelectedFinishedTournament(ft);
                          }}
                          className="w-full min-h-[42px] rounded-2xl border-2 border-b-[4px] font-display text-xs font-bold kid-btn-press"
                          style={{
                            backgroundColor: isSelected ? c.primary : c.skySoft,
                            borderColor: isSelected ? c.primaryBorder : c.skyBorder,
                            color: isSelected ? c.primaryText : c.blueAccent,
                          }}
                        >
                          View Details
                        </motion.button>
                      </div>
                    </motion.div>
                  </ScrollRevealCard>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (section === 'opening-trainer') {
    return (
      <OpeningTrainerView
        language={language}
        onBackHome={onBackHome}
        onToggleLanguage={onToggleLanguage}
      />
    );
  }

  if (section === 'learn') {
    const openings = [
      {
        name: 'Italian Game · Giuoco Piano',
        moves: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5',
        goal: 'Control d4 and castle kingside early.',
        tint: c.skySoft,
        border: c.skyBorder,
        iconBg: c.sky,
      },
      {
        name: 'Ruy Lopez · Morphy Defense',
        moves: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6',
        goal: 'Pressure the e5 pawn and fight for the center.',
        tint: c.accentSoft,
        border: c.goldBorder,
        iconBg: c.primary,
      },
      {
        name: 'Opera Game Counter · Philidor',
        moves: '1. e4 e5 2. Nf3 d6 3. d4 Bg4',
        goal: 'Develop rapidly when Black pins the knight.',
        tint: c.berrySoft,
        border: c.berryBorder,
        iconBg: c.berry,
      },
    ];
    return (
      <div className="space-y-4">
        {renderHeader(
          'Learn & Guided Lessons',
          'Master the first moves and core plans',
          GraduationCap,
          c.berrySoft,
          c.berryInk,
          '♗'
        )}
        <div className="space-y-2.5">
          {openings.map((op, i) => {
            const active = activeOpeningIdx === i;
            return (
              <ScrollRevealCard key={op.name} delay={i * 0.05}>
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    playGameSound('tap');
                    setActiveOpeningIdx(i);
                  }}
                  className="w-full text-left rounded-3xl border-2 border-b-[4px] p-4 space-y-1.5 kid-btn-press"
                  style={{
                    backgroundColor: active ? op.tint : c.surface,
                    borderColor: active ? op.border : c.border,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
                      {op.name}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? 'animate-sigaram-hop' : ''
                      }`}
                      style={{
                        backgroundColor: op.iconBg,
                        color: '#081331',
                      }}
                    >
                      <Crown className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="font-mono-tabular text-xs font-bold" style={{ color: c.blueAccent }}>
                    {op.moves}
                  </p>
                  <p className="text-xs" style={{ color: c.textSecondary }}>
                    {op.goal}
                  </p>
                </motion.button>
              </ScrollRevealCard>
            );
          })}
        </div>
      </div>
    );
  }

  if (section === 'games-library') {
    return (
      <div className="space-y-4">
        {renderHeader(
          'Games Library · Famous Games',
          'Tap any classic game to inspect its PGN',
          Library,
          c.skySoft,
          c.skyInk,
          '♖'
        )}
        <div className="space-y-2.5">
          {FAMOUS_GAMES.map((fg, fgIdx) => (
            <ScrollRevealCard key={fg.id} delay={fgIdx * 0.05}>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  playGameSound('nav');
                  onSelectGameForReview(fg);
                  onNavigate('pgn-viewer');
                }}
                className="w-full text-left rounded-3xl border-2 border-b-[4px] p-4 flex items-center justify-between gap-3 kid-btn-press"
                style={{ backgroundColor: c.surface, borderColor: c.border }}
              >
                <div>
                  <p className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
                    {fg.players}
                  </p>
                  <p className="text-xs mt-0.5 font-semibold inline-flex items-center gap-1" style={{ color: c.goldInk }}>
                    <Coins className="w-3 h-3 animate-sigaram-coin" style={{ color: c.primary }} />
                    <span>{fg.event} · {fg.year}</span>
                  </p>
                </div>
                <span
                  className="px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0"
                  style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder, color: c.blueAccent }}
                >
                  Open PGN
                </span>
              </motion.button>
            </ScrollRevealCard>
          ))}
        </div>
      </div>
    );
  }

  // PGN Viewer / Game Review
  const activeReview = selectedGameForReview ?? FAMOUS_GAMES[2];
  const isFamous = 'players' in activeReview;

  return (
    <div className="space-y-4">
      {renderHeader(
        'PGN Viewer & Game Review',
        isFamous ? `${activeReview.players} · ${activeReview.event}` : `${activeReview.opponent} · ${activeReview.date}`,
        ClipboardList,
        c.berrySoft,
        c.berryInk,
        '♔'
      )}
      <ScrollRevealCard>
        <div
          className="rounded-3xl border-2 p-4 space-y-3 shadow-xs"
          style={{ backgroundColor: c.surface, borderColor: c.border }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4 animate-sigaram-wobble" style={{ color: c.blueAccent }} />
              <span className="font-display text-xs font-bold" style={{ color: c.textPrimary }}>
                {activeReview.opening}
              </span>
            </div>
            {!isFamous && (
              <span className="text-xs font-extrabold inline-flex items-center gap-1" style={{ color: c.goldInk }}>
                <Coins className="w-3 h-3 animate-sigaram-coin" style={{ color: c.primary }} />
                <span>
                  {activeReview.result}
                  {activeReview.accuracy ? ` · ${activeReview.accuracy}` : ''}
                </span>
              </span>
            )}
          </div>

          <div
            className="rounded-2xl p-3 font-mono-tabular text-xs leading-relaxed border-2"
            style={{
              backgroundColor: c.canvas,
              borderColor: c.border,
              color: c.textPrimary,
            }}
          >
            {activeReview.pgn}
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              playGameSound('coin');
              onNavigate('opening-trainer');
            }}
            className="w-full min-h-[48px] rounded-2xl border-b-[4px] font-display font-bold text-xs kid-btn-press"
            style={{
              backgroundColor: c.primary,
              borderColor: c.primaryBorder,
              color: c.primaryText,
            }}
          >
            Practice This Opening in Opening Trainer →
          </motion.button>
        </div>
      </ScrollRevealCard>
    </div>
  );
};
