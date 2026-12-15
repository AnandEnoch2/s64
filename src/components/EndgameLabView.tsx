import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Crown,
  Globe,
  Handshake,
  Play,
  RotateCw,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BLUE_GOLD_WHITE_PALETTE, Language } from '../data/palettes';
import {
  ENDGAME_CATEGORIES,
  EndgameCategoryId,
  EndgameLessonItem,
} from '../data/dashboardData';
import { playGameSound, ScrollRevealCard } from './GameMotion';

interface EndgameLabViewProps {
  language: Language;
  onBackHome: () => void;
  onToggleLanguage?: () => void;
}

type OutcomeFilter = 'all' | 'Win' | 'Draw';

// Clean K+Q vs K endgame practice board
const KQ_PRACTICE_BOARD: Record<string, { glyph: string; white: boolean }> = {
  '1-6': { glyph: '♚', white: false }, // g7
  '3-4': { glyph: '♕', white: true }, // e5
  '4-5': { glyph: '♔', white: true }, // f4
};

export const EndgameLabView: React.FC<EndgameLabViewProps> = ({
  language,
  onBackHome,
  onToggleLanguage,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;

  const [activeCategory, setActiveCategory] = useState<EndgameCategoryId>('basic-checkmates');
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>('all');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    'kq-mate': true,
  });
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});
  const [watchedIds, setWatchedIds] = useState<Record<string, boolean>>({
    'kq-1': true,
    'kq-2': true,
  });

  // Interactive Lesson Practice Sheet state
  const [activeLesson, setActiveLesson] = useState<EndgameLessonItem | null>(null);
  const [practiceBoard, setPracticeBoard] = useState(KQ_PRACTICE_BOARD);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [stepPlayed, setStepPlayed] = useState(false);

  const currentCategory =
    ENDGAME_CATEGORIES.find((cat) => cat.id === activeCategory) ?? ENDGAME_CATEGORIES[0];

  const sectionMasteredCount = currentCategory.topics.reduce(
    (sum, topic) =>
      sum + topic.lessons.filter((lesson) => masteredIds[lesson.id]).length,
    0
  );

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const openLessonPractice = (lesson: EndgameLessonItem) => {
    setActiveLesson(lesson);
    setPracticeBoard(KQ_PRACTICE_BOARD);
    setSelectedSquare(null);
    setStepPlayed(false);
    setWatchedIds((prev) => ({ ...prev, [lesson.id]: true }));
  };

  const playDemoMove = () => {
    setPracticeBoard({
      '1-6': { glyph: '♚', white: false },
      '2-5': { glyph: '♕', white: true }, // Qf6! shrinks the box
      '4-5': { glyph: '♔', white: true },
    });
    setStepPlayed(true);
    playGameSound('win');
  };

  const handlePracticeSquareTap = (row: number, col: number) => {
    const key = `${row}-${col}`;
    const cell = practiceBoard[key];
    if (!selectedSquare) {
      if (cell?.white) {
        setSelectedSquare(key);
        playGameSound('tap');
      }
      return;
    }
    if (selectedSquare === key) {
      setSelectedSquare(null);
      return;
    }
    if (selectedSquare === '3-4' && key === '2-5') {
      playDemoMove();
      setSelectedSquare(null);
      return;
    }
    if (cell?.white) {
      setSelectedSquare(key);
      playGameSound('tap');
    } else {
      setSelectedSquare(null);
    }
  };

  const nextLesson =
    ENDGAME_CATEGORIES[0].topics[0].lessons.find((l) => !masteredIds[l.id]) ??
    ENDGAME_CATEGORIES[0].topics[0].lessons[0];

  const getLessonStatus = (lesson: EndgameLessonItem) => {
    if (masteredIds[lesson.id]) return 'MASTERED';
    if (watchedIds[lesson.id] || lesson.status === 'WATCHED') return 'WATCHED';
    return 'NEW';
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
                {language === 'en' ? 'Endgame Lab' : 'இறுதி ஆட்டப் பயிற்சி'}
              </h1>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xl border text-[10px] font-mono-tabular font-extrabold shrink-0"
                style={{ backgroundColor: c.accentSoft, borderColor: c.goldBorder, color: c.goldInk }}
              >
                <Coins className="w-3 h-3 animate-sigaram-coin" style={{ color: c.primary }} />
                <span>+15 XP</span>
              </span>
            </div>
            <p className="text-xs font-medium leading-snug mt-0.5" style={{ color: c.textSecondary }}>
              {language === 'en'
                ? 'Learn the endgames every player must know — watch each move explained, then play it yourself.'
                : 'ஒவ்வொரு வீரரும் அறிய வேண்டிய இறுதி ஆட்ட நகர்வுகளைக் கற்றுப் பயிற்சி செய்யுங்கள்.'}
            </p>
          </div>
        </div>
      </div>

      {/* Continue · Your Next Lesson & Daily Review Cards */}
      <ScrollRevealCard>
        <div className="grid grid-cols-1 gap-2.5">
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openLessonPractice(nextLesson)}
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
                ♕
              </span>
            </div>
            <p className="font-display text-base font-bold mt-1 leading-snug">
              {nextLesson.title}
            </p>
            <p className="text-xs font-semibold opacity-85 mt-0.5">
              Checkmate with King and Queen
            </p>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openLessonPractice(ENDGAME_CATEGORIES[0].topics[0].lessons[2])}
            className="w-full rounded-3xl border-2 border-b-[4px] p-3.5 text-left kid-btn-press shadow-xs"
            style={{
              background: `linear-gradient(135deg, ${c.heroBg} 0%, ${c.heroBoardDark} 100%)`,
              borderColor: c.goldBright,
              color: '#FFFFFF',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <p
                className="text-[10px] font-extrabold tracking-wider flex items-center gap-1"
                style={{ color: c.goldBright }}
              >
                <RotateCw className="w-3 h-3 animate-sigaram-pop-spin" />
                <span>DAILY REVIEW · 1</span>
              </p>
              <Coins className="w-4 h-4 animate-sigaram-coin" style={{ color: c.goldBright }} />
            </div>
            <p className="font-display text-sm font-bold text-white mt-1">
              Mixed lessons from different topics
            </p>
          </motion.button>
        </div>
      </ScrollRevealCard>

      {/* Guidance Caption */}
      <p className="text-[11px] font-medium px-0.5" style={{ color: c.textSecondary }}>
        Start with your next lesson below — every lesson you master is counted here.
      </p>

      {/* 6 Endgame Category Tabs (Horizontal Scroll) */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b-2"
        style={{ borderColor: c.border }}
      >
        {ENDGAME_CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                // Auto-expand first topic when switching category
                const firstTopic = cat.topics[0];
                if (firstTopic) {
                  setExpandedTopics((prev) => ({ ...prev, [firstTopic.id]: true }));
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
                  layoutId="endgame-cat-underline"
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className="absolute bottom-0 inset-x-1 h-[3px] rounded-full"
                  style={{ backgroundColor: c.primary }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Outcome Filter Buttons: All | Win | Draw */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOutcomeFilter('all')}
          className="min-h-[38px] px-3.5 rounded-2xl border-2 text-xs font-bold inline-flex items-center gap-1.5 kid-btn-press"
          style={{
            backgroundColor: outcomeFilter === 'all' ? c.primary : c.surface,
            borderColor: outcomeFilter === 'all' ? c.primaryBorder : c.border,
            color: outcomeFilter === 'all' ? c.primaryText : c.textPrimary,
          }}
        >
          <span>All</span>
        </button>

        <button
          type="button"
          onClick={() => setOutcomeFilter('Win')}
          className="min-h-[38px] px-3.5 rounded-2xl border-2 text-xs font-bold inline-flex items-center gap-1.5 kid-btn-press"
          style={{
            backgroundColor: outcomeFilter === 'Win' ? c.mintSoft : c.surface,
            borderColor: outcomeFilter === 'Win' ? c.mint : c.border,
            color: outcomeFilter === 'Win' ? c.mintInk : c.textPrimary,
          }}
        >
          <Trophy className="w-3.5 h-3.5" style={{ color: c.goldInk }} />
          <span>Win</span>
        </button>

        <button
          type="button"
          onClick={() => setOutcomeFilter('Draw')}
          className="min-h-[38px] px-3.5 rounded-2xl border-2 text-xs font-bold inline-flex items-center gap-1.5 kid-btn-press"
          style={{
            backgroundColor: outcomeFilter === 'Draw' ? c.skySoft : c.surface,
            borderColor: outcomeFilter === 'Draw' ? c.blueAccent : c.border,
            color: outcomeFilter === 'Draw' ? c.blueAccent : c.textPrimary,
          }}
        >
          <Handshake className="w-3.5 h-3.5" style={{ color: c.coralInk }} />
          <span>Draw</span>
        </button>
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

      {/* Topic Accordions */}
      <div className="space-y-3">
        {currentCategory.topics.map((topic, tIdx) => {
          const isOpen = Boolean(expandedTopics[topic.id]);
          const filteredLessons =
            outcomeFilter === 'all'
              ? topic.lessons
              : topic.lessons.filter((l) => l.outcome === outcomeFilter);

          const topicMastered = topic.lessons.filter((l) => masteredIds[l.id]).length;
          const pct = Math.round((topicMastered / topic.totalLessons) * 100);

          return (
            <ScrollRevealCard key={topic.id} delay={Math.min(tIdx * 0.05, 0.25)}>
              <div
                className="rounded-3xl border-2 overflow-hidden shadow-xs"
                style={{ backgroundColor: c.surface, borderColor: c.border }}
              >
                {/* Accordion Header */}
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
                        {topic.totalLessons} lessons
                      </span>
                      <span style={{ color: c.textMuted }}>·</span>
                      <span className="font-mono-tabular font-bold" style={{ color: c.goldInk }}>
                        {topicMastered}/{topic.totalLessons} mastered
                      </span>
                    </div>
                  </div>

                  {/* Topic Progress Bar */}
                  <div
                    className="w-full h-1.5 rounded-full overflow-hidden"
                    style={{ backgroundColor: c.surfaceSubtle }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(pct, 3)}%`,
                        backgroundColor: pct > 0 ? c.mint : c.border,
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

              {/* Expanded Lessons List */}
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
                    {filteredLessons.length === 0 ? (
                      <p className="text-xs py-3 text-center" style={{ color: c.textMuted }}>
                        No {outcomeFilter.toLowerCase()} lessons in this topic. Switch filter to All.
                      </p>
                    ) : (
                      filteredLessons.map((lesson, idx) => {
                        const status = getLessonStatus(lesson);
                        const isNext = lesson.id === nextLesson.id;
                        return (
                          <motion.button
                            key={lesson.id}
                            type="button"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.03 }}
                            onClick={() => openLessonPractice(lesson)}
                            className="w-full rounded-2xl border-2 px-3 py-2.5 flex items-center justify-between gap-2 text-left kid-btn-press"
                            style={{
                              backgroundColor: c.surface,
                              borderColor: isNext ? c.primary : c.border,
                            }}
                          >
                            <div className="min-w-0">
                              <p
                                className="font-display text-xs font-bold truncate"
                                style={{ color: c.textPrimary }}
                              >
                                {lesson.title}
                              </p>
                              <p
                                className="text-[11px] mt-0.5 font-mono-tabular"
                                style={{ color: c.textSecondary }}
                              >
                                You play {lesson.side} · {lesson.outcome} · {lesson.moves} moves
                              </p>
                            </div>

                            <span
                              className="px-2.5 py-1 rounded-xl text-[10px] font-extrabold tracking-wide shrink-0"
                              style={{
                                backgroundColor:
                                  status === 'MASTERED'
                                    ? c.mintSoft
                                    : status === 'WATCHED'
                                    ? c.skySoft
                                    : c.accentSoft,
                                color:
                                  status === 'MASTERED'
                                    ? c.mintInk
                                    : status === 'WATCHED'
                                    ? c.blueAccent
                                    : c.goldInk,
                              }}
                            >
                              {status}
                            </span>
                          </motion.button>
                        );
                      })
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </ScrollRevealCard>
          );
        })}
      </div>

      {/* Interactive Lesson Practice Bottom Sheet */}
      <AnimatePresence>
        {activeLesson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#040B20]/70 backdrop-blur-[3px]"
            onClick={() => setActiveLesson(null)}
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
                  <p className="text-[10px] font-extrabold uppercase tracking-wider" style={{ color: c.goldInk }}>
                    You play {activeLesson.side} · {activeLesson.outcome} · {activeLesson.moves} moves
                  </p>
                  <h2 className="font-display text-base font-bold mt-0.5" style={{ color: c.blueAccent }}>
                    {activeLesson.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLesson(null)}
                  aria-label="Close lesson"
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-2xl border kid-btn-press"
                  style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border, color: c.blueAccent }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive Mini Practice Board */}
              <div
                className="grid grid-cols-8 aspect-square w-full max-w-[260px] mx-auto rounded-2xl overflow-hidden border-2 shadow-sm"
                style={{ borderColor: c.goldBorder }}
              >
                {Array.from({ length: 64 }, (_, idx) => {
                  const row = Math.floor(idx / 8);
                  const col = idx % 8;
                  const key = `${row}-${col}`;
                  const isDark = (row + col) % 2 === 1;
                  const cell = practiceBoard[key];
                  const isSelected = selectedSquare === key;
                  const isTarget = !stepPlayed && selectedSquare === '3-4' && key === '2-5';

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handlePracticeSquareTap(row, col)}
                      aria-label={`Endgame square ${row}-${col}`}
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
                      {isTarget && (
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
                style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder }}
              >
                <p className="font-bold flex items-center gap-1.5" style={{ color: c.blueAccent }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Coach Tip · Key Line: {activeLesson.goalMove}</span>
                </p>
                <p style={{ color: c.textSecondary }}>{activeLesson.tip}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={playDemoMove}
                  className="min-h-[44px] rounded-2xl border-2 border-b-[4px] font-display text-xs font-bold flex items-center justify-center gap-1.5 kid-btn-press"
                  style={{
                    backgroundColor: c.surfaceSubtle,
                    borderColor: c.border,
                    color: c.blueAccent,
                  }}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{stepPlayed ? 'Move Explained!' : 'Watch Move'}</span>
                </button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    playGameSound('win');
                    setMasteredIds((prev) => ({ ...prev, [activeLesson.id]: true }));
                    setActiveLesson(null);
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
