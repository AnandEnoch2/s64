import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Crown,
  Globe,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BLUE_GOLD_WHITE_PALETTE, Language } from '../data/palettes';
import {
  buildMateTopicLessons,
  MATE_DRILL_CATEGORIES,
  MateCategoryId,
  MateDrillStatus,
  MateLessonItem,
  MateTopicItem,
} from '../data/dashboardData';
import { playGameSound, ScrollRevealCard } from './GameMotion';

interface MateDrillsViewProps {
  language: Language;
  onBackHome: () => void;
  onToggleLanguage?: () => void;
}

interface BoardCell {
  glyph: string;
  white: boolean;
}

interface MatePuzzleBoardSetup {
  pieces: Record<string, BoardCell>;
  from: string;
  to: string;
  playerSide: 'White' | 'Black';
}

function createMateBoardSetup(
  preset: MateTopicItem['boardPreset'],
  side: 'White' | 'Black'
): MatePuzzleBoardSetup {
  if (preset === 'smothered') {
    return {
      playerSide: 'White',
      from: '3-6', // g5 White Knight
      to: '1-5', // f7#
      pieces: {
        '0-6': { glyph: '♜', white: false },
        '0-7': { glyph: '♚', white: false },
        '1-6': { glyph: '♟', white: false },
        '1-7': { glyph: '♟', white: false },
        '3-6': { glyph: '♘', white: true },
        '7-6': { glyph: '♔', white: true },
        '6-6': { glyph: '♙', white: true },
        '6-7': { glyph: '♙', white: true },
      },
    };
  }

  if (preset === 'arabian') {
    return {
      playerSide: 'White',
      from: '4-7', // h4 White Rook
      to: '1-7', // h7#
      pieces: {
        '0-7': { glyph: '♚', white: false },
        '2-5': { glyph: '♘', white: true },
        '4-7': { glyph: '♖', white: true },
        '7-6': { glyph: '♔', white: true },
        '6-6': { glyph: '♙', white: true },
        '6-7': { glyph: '♙', white: true },
      },
    };
  }

  if (preset === 'opera') {
    return {
      playerSide: 'White',
      from: '7-3', // d1 White Rook
      to: '0-3', // d8#
      pieces: {
        '0-4': { glyph: '♚', white: false },
        '1-2': { glyph: '♟', white: false },
        '1-5': { glyph: '♟', white: false },
        '3-6': { glyph: '♗', white: true },
        '7-3': { glyph: '♖', white: true },
        '7-2': { glyph: '♔', white: true },
        '6-1': { glyph: '♙', white: true },
        '6-2': { glyph: '♙', white: true },
      },
    };
  }

  if (preset === 'boden') {
    return {
      playerSide: 'White',
      from: '6-4', // e2 White Bishop
      to: '2-0', // a6#
      pieces: {
        '0-2': { glyph: '♚', white: false },
        '0-3': { glyph: '♜', white: false },
        '1-0': { glyph: '♟', white: false },
        '1-3': { glyph: '♟', white: false },
        '4-5': { glyph: '♗', white: true },
        '6-4': { glyph: '♗', white: true },
        '7-6': { glyph: '♔', white: true },
        '6-6': { glyph: '♙', white: true },
      },
    };
  }

  // Default: Back-Rank Mate (supports both White and Black drills)
  if (side === 'Black') {
    return {
      playerSide: 'Black',
      from: '0-3', // d8 Black Rook
      to: '7-3', // d1#
      pieces: {
        '0-3': { glyph: '♜', white: false },
        '0-6': { glyph: '♚', white: false },
        '1-5': { glyph: '♟', white: false },
        '1-6': { glyph: '♟', white: false },
        '1-7': { glyph: '♟', white: false },
        '6-5': { glyph: '♙', white: true },
        '6-6': { glyph: '♙', white: true },
        '6-7': { glyph: '♙', white: true },
        '7-6': { glyph: '♔', white: true },
      },
    };
  }

  return {
    playerSide: 'White',
    from: '7-3', // d1 White Rook
    to: '0-3', // d8#
    pieces: {
      '0-6': { glyph: '♚', white: false },
      '1-5': { glyph: '♟', white: false },
      '1-6': { glyph: '♟', white: false },
      '1-7': { glyph: '♟', white: false },
      '7-3': { glyph: '♖', white: true },
      '7-6': { glyph: '♔', white: true },
      '6-5': { glyph: '♙', white: true },
      '6-6': { glyph: '♙', white: true },
      '6-7': { glyph: '♙', white: true },
    },
  };
}

export const MateDrillsView: React.FC<MateDrillsViewProps> = ({
  language,
  onBackHome,
  onToggleLanguage,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;

  const [activeCategory, setActiveCategory] = useState<MateCategoryId>('mate-in-1');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    'back-rank-mate': true,
  });
  const [visibleLimits, setVisibleLimits] = useState<Record<string, number>>({
    'back-rank-mate': 20,
  });
  const [statusOverrides, setStatusOverrides] = useState<Record<string, MateDrillStatus>>({});

  // Practice Bottom Sheet state
  const [activeDrill, setActiveDrill] = useState<{
    topic: MateTopicItem;
    lesson: MateLessonItem;
  } | null>(null);
  const [boardSetup, setBoardSetup] = useState<MatePuzzleBoardSetup | null>(null);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [matePlayed, setMatePlayed] = useState(false);

  const currentCategory =
    MATE_DRILL_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    MATE_DRILL_CATEGORIES[0];

  const getDrillStatus = (lesson: MateLessonItem): MateDrillStatus =>
    statusOverrides[lesson.id] ?? lesson.status;

  const getTopicMasteredCount = (topic: MateTopicItem) =>
    Object.entries(statusOverrides).filter(
      ([id, st]) => id.startsWith(`${topic.id === 'back-rank-mate' ? 'back-rank-' : `${topic.id}-`}`) && st === 'MASTERED'
    ).length;

  const sectionMasteredCount = currentCategory.topics.reduce(
    (sum, topic) => sum + getTopicMasteredCount(topic),
    0
  );

  const firstTopic = MATE_DRILL_CATEGORIES[0].topics[0];
  const nextLesson = buildMateTopicLessons(firstTopic, 1)[0];

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
    setVisibleLimits((prev) => ({ ...prev, [topicId]: prev[topicId] ?? 20 }));
  };

  const openDrillPractice = (topic: MateTopicItem, lesson: MateLessonItem) => {
    const setup = createMateBoardSetup(topic.boardPreset, lesson.side);
    setActiveDrill({ topic, lesson });
    setBoardSetup(setup);
    setSelectedSquare(null);
    setMatePlayed(false);
    setStatusOverrides((prev) => {
      if (prev[lesson.id] || lesson.status === 'PRACTISED' || lesson.status === 'MASTERED') {
        return prev;
      }
      return { ...prev, [lesson.id]: 'WATCHED' };
    });
  };

  const playWinningMate = () => {
    if (!boardSetup || !activeDrill || matePlayed) return;
    const nextPieces = { ...boardSetup.pieces };
    const movingPiece = nextPieces[boardSetup.from];
    if (!movingPiece) return;
    nextPieces[boardSetup.to] = movingPiece;
    delete nextPieces[boardSetup.from];
    setBoardSetup({ ...boardSetup, pieces: nextPieces });
    setSelectedSquare(null);
    setMatePlayed(true);
    playGameSound('win');
    setStatusOverrides((prev) => ({
      ...prev,
      [activeDrill.lesson.id]:
        prev[activeDrill.lesson.id] === 'MASTERED' ? 'MASTERED' : 'PRACTISED',
    }));
  };

  const resetPracticeBoard = () => {
    if (!activeDrill) return;
    setBoardSetup(createMateBoardSetup(activeDrill.topic.boardPreset, activeDrill.lesson.side));
    setSelectedSquare(null);
    setMatePlayed(false);
    playGameSound('tap');
  };

  const handleBoardSquareTap = (row: number, col: number) => {
    if (!boardSetup || matePlayed) return;
    const key = `${row}-${col}`;
    const cell = boardSetup.pieces[key];
    const isPlayerWhite = boardSetup.playerSide === 'White';

    if (!selectedSquare) {
      if (cell && cell.white === isPlayerWhite) {
        setSelectedSquare(key);
        playGameSound('tap');
      }
      return;
    }

    if (selectedSquare === key) {
      setSelectedSquare(null);
      return;
    }

    if (selectedSquare === boardSetup.from && key === boardSetup.to) {
      playWinningMate();
      return;
    }

    if (cell && cell.white === isPlayerWhite) {
      setSelectedSquare(key);
      playGameSound('tap');
    } else {
      setSelectedSquare(null);
    }
  };

  const statusBadgeStyle = (status: MateDrillStatus) => {
    if (status === 'MASTERED') {
      return { bg: c.mintSoft, fg: c.mintInk };
    }
    if (status === 'PRACTISED') {
      return { bg: c.accentSoft, fg: c.goldInk };
    }
    if (status === 'WATCHED') {
      return { bg: c.skySoft, fg: c.blueAccent };
    }
    return { bg: c.surfaceSubtle, fg: c.textMuted };
  };

  return (
    <div className="space-y-3.5">
      {/* Header Row matching Screenshot 1 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold kid-btn-press"
            style={{ backgroundColor: c.surface, borderColor: c.border, color: c.blueAccent }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Back to Home' : 'முகப்புக்குத் திரும்பு'}</span>
          </button>

          {onToggleLanguage && (
            <button
              type="button"
              onClick={onToggleLanguage}
              className="min-h-[34px] px-2.5 rounded-xl border-2 text-xs font-bold inline-flex items-center gap-1 kid-btn-press"
              style={{
                backgroundColor: c.primary,
                borderColor: c.primaryBorder,
                color: c.primaryText,
              }}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'தமிழ்' : 'EN'}</span>
            </button>
          )}
        </div>

        <div className="flex items-start gap-3">
          <div
            className="w-11 h-11 rounded-2xl border-2 flex items-center justify-center shrink-0 shadow-xs animate-sigaram-hop"
            style={{ backgroundColor: c.accentSoft, borderColor: c.goldBright, color: c.goldInk }}
          >
            <Crown className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-display text-xl font-bold leading-tight" style={{ color: c.textPrimary }}>
                {language === 'en' ? 'Mate Drills' : 'இறுதி முற்றுகை பயிற்சி'}
              </h1>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xl border text-[10px] font-mono-tabular font-extrabold shrink-0"
                style={{ backgroundColor: c.accentSoft, borderColor: c.goldBorder, color: c.goldInk }}
              >
                <Coins className="w-3 h-3 animate-sigaram-coin" style={{ color: c.primary }} />
                <span>+20 XP</span>
              </span>
            </div>
            <p className="text-xs font-medium leading-snug mt-0.5" style={{ color: c.textSecondary }}>
              {language === 'en'
                ? 'Find the checkmate! Learn every mating pattern — watch the mate explained, then find it yourself.'
                : 'முற்றுகையைக் கண்டறியுங்கள்! ஒவ்வொரு முறையையும் பார்த்துப் பயிற்சி செய்யுங்கள்.'}
            </p>
          </div>
        </div>
      </div>

      {/* CONTINUE · YOUR NEXT LESSON Gold Card */}
      <ScrollRevealCard>
        <motion.button
          type="button"
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => openDrillPractice(firstTopic, nextLesson)}
          className="relative overflow-hidden w-full rounded-3xl border-2 border-b-[4px] p-3.5 text-left kid-btn-press shadow-xs"
          style={{
            backgroundColor: c.primary,
            borderColor: c.primaryBorder,
            color: c.primaryText,
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-sigaram-shimmer"
          />
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-extrabold tracking-wider flex items-center gap-1 opacity-85">
              <Play className="w-3 h-3 fill-current" />
              <span>CONTINUE · YOUR NEXT LESSON</span>
            </p>
            <span className="text-base leading-none animate-sigaram-gallop" aria-hidden="true">
              ♔
            </span>
          </div>
          <p className="font-display text-base font-bold mt-1 leading-snug">
            {nextLesson.title}
          </p>
          <p className="text-xs font-semibold opacity-85 mt-0.5">
            {firstTopic.title}
          </p>
        </motion.button>
      </ScrollRevealCard>

      {/* Caption */}
      <p className="text-[11px] font-medium px-0.5" style={{ color: c.textSecondary }}>
        Start with your next lesson below — every lesson you master is counted here.
      </p>

      {/* Mate in 1 | Mate in 2 | Mate in 3 | Mate in 4 | Mate in 5 | Mate in 6+ Tabs */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b-2"
        style={{ borderColor: c.border }}
      >
        {MATE_DRILL_CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                const topic = cat.topics[0];
                if (topic) {
                  setExpandedTopics((prev) => ({ ...prev, [topic.id]: true }));
                  setVisibleLimits((prev) => ({ ...prev, [topic.id]: prev[topic.id] ?? 20 }));
                }
              }}
              className="relative min-h-[40px] px-3 py-2 text-xs font-display font-bold whitespace-nowrap shrink-0 transition-colors"
              style={{
                color: active ? c.blueAccent : c.textSecondary,
              }}
            >
              <span>{cat.label}</span>
              {active && (
                <motion.span
                  layoutId="mate-cat-underline"
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className="absolute bottom-0 inset-x-1 h-[3px] rounded-full"
                  style={{ backgroundColor: c.primary }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Section Counter Header */}
      <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide px-0.5">
        <span style={{ color: c.blueAccent }}>
          {currentCategory.number}. {currentCategory.sectionTitle}
        </span>
        <span style={{ color: c.textMuted }}>·</span>
        <span className="font-mono-tabular" style={{ color: c.textMuted }}>
          {sectionMasteredCount} mastered in this section
        </span>
      </div>

      {/* Pattern Accordions (All 20 Mate in 1 patterns in exact screenshot order + Mate 2..6+) */}
      <div className="space-y-3">
        {currentCategory.topics.map((topic, tIdx) => {
          const isOpen = Boolean(expandedTopics[topic.id]);
          const limit = visibleLimits[topic.id] ?? 20;
          const lessons = isOpen ? buildMateTopicLessons(topic, limit) : [];
          const topicMastered = getTopicMasteredCount(topic);
          const remaining = Math.max(0, topic.totalLessons - limit);

          return (
            <ScrollRevealCard key={topic.id} delay={Math.min(tIdx * 0.035, 0.2)}>
              <div
                className="rounded-3xl border-2 overflow-hidden shadow-xs"
                style={{ backgroundColor: c.surface, borderColor: c.border }}
              >
                <button
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full p-3.5 text-left flex items-center justify-between gap-3 transition-colors hover:bg-white/5"
                >
                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <h2 className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
                      {topic.title}
                    </h2>
                    <div className="flex items-center gap-1.5 text-[11px] mt-0.5">
                      <span className="inline-flex items-center gap-0.5" style={{ color: c.primary }}>
                        {Array.from({ length: topic.stars }, (_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current animate-sigaram-twinkle" />
                        ))}
                      </span>
                      <span style={{ color: c.textMuted }}>·</span>
                      <span className="font-mono-tabular font-semibold" style={{ color: c.textSecondary }}>
                        {topic.totalLessons.toLocaleString()} lessons
                      </span>
                      <span style={{ color: c.textMuted }}>·</span>
                      <span className="font-mono-tabular font-bold" style={{ color: c.goldInk }}>
                        {topicMastered} mastered
                      </span>
                    </div>
                  </div>

                  {/* Subtle progress track */}
                  <div
                    className="w-full h-1 rounded-full overflow-hidden"
                    style={{ backgroundColor: c.surfaceSubtle }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${topicMastered > 0 ? Math.min(100, Math.max(8, Math.round((topicMastered / topic.totalLessons) * 100))) : 2}%`,
                        backgroundColor: topicMastered > 0 ? c.mint : c.border,
                      }}
                    />
                  </div>
                </div>

                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: c.surfaceSubtle, color: c.blueAccent }}
                >
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden border-t-2 px-3 pb-3 pt-2.5 space-y-2"
                    style={{ backgroundColor: c.canvas, borderColor: c.surfaceSubtle }}
                  >
                    {lessons.map((lesson) => {
                      const status = getDrillStatus(lesson);
                      const badge = statusBadgeStyle(status);
                      const highlighted =
                        lesson.id === 'back-rank-1' ||
                        lesson.id === 'back-rank-4' ||
                        lesson.id === 'back-rank-18';

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => openDrillPractice(topic, lesson)}
                          className="w-full rounded-2xl border-2 px-3 py-2.5 flex items-center justify-between gap-2 text-left kid-btn-press"
                          style={{
                            backgroundColor: c.surface,
                            borderColor: highlighted ? c.primary : c.border,
                          }}
                        >
                          <div className="min-w-0">
                            <p
                              className="font-display text-xs font-bold truncate"
                              style={{ color: c.textPrimary }}
                            >
                              {lesson.title}
                            </p>
                            <div className="flex items-center gap-1.5 text-[11px] mt-0.5 font-mono-tabular">
                              <span style={{ color: c.textSecondary }}>
                                You play {lesson.side} · {lesson.outcome} · {lesson.moves} moves ·
                              </span>
                              <span className="inline-flex items-center gap-0.5" style={{ color: c.primary }}>
                                {Array.from({ length: lesson.stars }, (_, i) => (
                                  <Star key={i} className="w-2.5 h-2.5 fill-current" />
                                ))}
                              </span>
                            </div>
                          </div>

                          <span
                            className="px-2.5 py-1 rounded-xl text-[10px] font-extrabold tracking-wide shrink-0"
                            style={{ backgroundColor: badge.bg, color: badge.fg }}
                          >
                            {status}
                          </span>
                        </button>
                      );
                    })}

                    {remaining > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleLimits((prev) => ({
                            ...prev,
                            [topic.id]: (prev[topic.id] ?? 20) + 20,
                          }))
                        }
                        className="w-full min-h-[40px] rounded-2xl font-display text-xs font-bold flex items-center justify-center kid-btn-press"
                        style={{ color: c.goldInk }}
                      >
                        Show {Math.min(20, remaining)} more
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </ScrollRevealCard>
          );
        })}
      </div>

      {/* Interactive Mate Practice Bottom Sheet */}
      <AnimatePresence>
        {activeDrill && boardSetup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#040B20]/70 backdrop-blur-[3px]"
            onClick={() => setActiveDrill(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[392px] rounded-t-[28px] border-t-2 px-4 pt-3 pb-6 space-y-3 max-h-[88vh] overflow-y-auto"
              style={{
                backgroundColor: c.surface,
                borderColor: c.goldBright,
                color: c.textPrimary,
              }}
            >
              <div
                className="w-12 h-1.5 rounded-full mx-auto opacity-50"
                style={{ backgroundColor: c.blueAccent }}
              />

              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-extrabold font-mono-tabular" style={{ color: c.goldInk }}>
                    You play {activeDrill.lesson.side} · {activeDrill.lesson.outcome} · {activeDrill.lesson.moves} moves
                  </p>
                  <h2 className="font-display text-base font-bold mt-0.5" style={{ color: c.blueAccent }}>
                    {activeDrill.lesson.title}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={resetPracticeBoard}
                    aria-label="Reset drill board"
                    className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-2xl border kid-btn-press"
                    style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder, color: c.blueAccent }}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDrill(null)}
                    aria-label="Close mate drill"
                    className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-2xl border kid-btn-press"
                    style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border, color: c.blueAccent }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 8x8 Interactive Checkmate Board */}
              <div
                className="grid grid-cols-8 aspect-square w-full max-w-[260px] mx-auto rounded-2xl overflow-hidden border-2 shadow-sm"
                style={{ borderColor: c.goldBorder }}
              >
                {Array.from({ length: 64 }, (_, idx) => {
                  const row = Math.floor(idx / 8);
                  const col = idx % 8;
                  const key = `${row}-${col}`;
                  const isDark = (row + col) % 2 === 1;
                  const cell = boardSetup.pieces[key];
                  const isSelected = selectedSquare === key;
                  const isTargetHint =
                    !matePlayed && selectedSquare === boardSetup.from && key === boardSetup.to;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleBoardSquareTap(row, col)}
                      aria-label={`Mate square ${row}-${col}`}
                      className="relative flex items-center justify-center text-lg leading-none select-none"
                      style={{
                        backgroundColor: isSelected
                          ? c.primary
                          : isDark
                          ? '#2852AD'
                          : '#F3F7FF',
                        color: cell?.white
                          ? isDark && !isSelected
                            ? '#FFFFFF'
                            : '#102454'
                          : isDark && !isSelected
                          ? '#FFD44D'
                          : '#102454',
                      }}
                    >
                      {cell?.glyph && (
                        <motion.span
                          key={`${key}-${cell.glyph}`}
                          initial={{ scale: 0.72, y: -4 }}
                          animate={{ scale: 1, y: 0 }}
                          transition={{ type: 'spring', stiffness: 440, damping: 20 }}
                        >
                          {cell.glyph}
                        </motion.span>
                      )}
                      {isTargetHint && (
                        <motion.span
                          animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.9, 0.4, 0.9] }}
                          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                          className="w-3.5 h-3.5 rounded-full pointer-events-none"
                          style={{ backgroundColor: c.goldBright }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                className="rounded-2xl border-2 p-3 space-y-1 text-xs"
                style={{
                  backgroundColor: matePlayed ? c.mintSoft : c.skySoft,
                  borderColor: matePlayed ? c.mint : c.skyBorder,
                }}
              >
                <p
                  className="font-bold flex items-center gap-1.5"
                  style={{ color: matePlayed ? c.mintInk : c.blueAccent }}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {matePlayed
                      ? `Checkmate! ${activeDrill.lesson.goalMove}`
                      : `Find Checkmate · Solution: ${activeDrill.lesson.goalMove}`}
                  </span>
                </p>
                <p style={{ color: c.textSecondary }}>{activeDrill.lesson.tip}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={playWinningMate}
                  className="min-h-[44px] rounded-2xl border-2 border-b-[4px] font-display text-xs font-bold flex items-center justify-center gap-1.5 kid-btn-press"
                  style={{
                    backgroundColor: c.surfaceSubtle,
                    borderColor: c.border,
                    color: c.blueAccent,
                  }}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{matePlayed ? 'Mate Played!' : 'Watch Mate'}</span>
                </button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    playGameSound('win');
                    setStatusOverrides((prev) => ({
                      ...prev,
                      [activeDrill.lesson.id]: 'MASTERED',
                    }));
                    setActiveDrill(null);
                  }}
                  className="min-h-[44px] rounded-2xl border-b-[4px] font-display text-xs font-bold flex items-center justify-center gap-1.5 kid-btn-press"
                  style={{
                    backgroundColor: c.primary,
                    borderColor: c.primaryBorder,
                    color: c.primaryText,
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark Mastered</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
