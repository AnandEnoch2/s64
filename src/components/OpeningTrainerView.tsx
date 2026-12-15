import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Coins,
  Crown,
  Globe,
  Play,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BLUE_GOLD_WHITE_PALETTE, Language } from '../data/palettes';
import {
  OPENING_CATALOG,
  OpeningCategoryId,
  OpeningTrainerItem,
} from '../data/dashboardData';
import { playGameSound, ScrollRevealCard } from './GameMotion';

interface OpeningTrainerViewProps {
  language: Language;
  onBackHome: () => void;
  onToggleLanguage?: () => void;
}

type SideFilter = 'all' | 'White' | 'Black';

// Standard starting chess setup + stepped opening showcase preview
const START_POSITION: Record<string, { glyph: string; white: boolean }> = {
  '0-0': { glyph: '♜', white: false },
  '0-1': { glyph: '♞', white: false },
  '0-2': { glyph: '♝', white: false },
  '0-3': { glyph: '♛', white: false },
  '0-4': { glyph: '♚', white: false },
  '0-5': { glyph: '♝', white: false },
  '0-6': { glyph: '♞', white: false },
  '0-7': { glyph: '♜', white: false },
  '1-0': { glyph: '♟', white: false },
  '1-1': { glyph: '♟', white: false },
  '1-2': { glyph: '♟', white: false },
  '1-3': { glyph: '♟', white: false },
  '1-4': { glyph: '♟', white: false },
  '1-5': { glyph: '♟', white: false },
  '1-6': { glyph: '♟', white: false },
  '1-7': { glyph: '♟', white: false },
  '6-0': { glyph: '♙', white: true },
  '6-1': { glyph: '♙', white: true },
  '6-2': { glyph: '♙', white: true },
  '6-3': { glyph: '♙', white: true },
  '6-4': { glyph: '♙', white: true },
  '6-5': { glyph: '♙', white: true },
  '6-6': { glyph: '♙', white: true },
  '6-7': { glyph: '♙', white: true },
  '7-0': { glyph: '♖', white: true },
  '7-1': { glyph: '♘', white: true },
  '7-2': { glyph: '♗', white: true },
  '7-3': { glyph: '♕', white: true },
  '7-4': { glyph: '♔', white: true },
  '7-5': { glyph: '♗', white: true },
  '7-6': { glyph: '♘', white: true },
  '7-7': { glyph: '♖', white: true },
};

function buildPreviewBoard(opening: OpeningTrainerItem, stepped: boolean) {
  const board = { ...START_POSITION };
  if (!stepped) return board;

  if (opening.category === '1.d4') {
    // Play 1. d4 d5 2. c4
    delete board['6-3'];
    board['4-3'] = { glyph: '♙', white: true };
    delete board['1-3'];
    board['3-3'] = { glyph: '♟', white: false };
    delete board['6-2'];
    board['4-2'] = { glyph: '♙', white: true };
  } else if (opening.category === 'Flank') {
    // Play 1. c4 e5 2. Nc3
    delete board['6-2'];
    board['4-2'] = { glyph: '♙', white: true };
    delete board['1-4'];
    board['3-4'] = { glyph: '♟', white: false };
    delete board['7-1'];
    board['5-2'] = { glyph: '♘', white: true };
  } else {
    // Play 1. e4 e5 2. Nf3 Nc6 3. Bc4
    delete board['6-4'];
    board['4-4'] = { glyph: '♙', white: true };
    delete board['1-4'];
    board['3-4'] = { glyph: '♟', white: false };
    delete board['7-6'];
    board['5-5'] = { glyph: '♘', white: true };
    delete board['0-1'];
    board['2-2'] = { glyph: '♞', white: false };
    delete board['7-5'];
    board['4-2'] = { glyph: '♗', white: true };
  }
  return board;
}

export const OpeningTrainerView: React.FC<OpeningTrainerViewProps> = ({
  language,
  onBackHome,
  onToggleLanguage,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<OpeningCategoryId>('1.e4');
  const [sideFilter, setSideFilter] = useState<SideFilter>('all');
  const [statusMap, setStatusMap] = useState<Record<string, 'LEARNING' | 'NEW' | 'MASTERED'>>({});
  const [selectedOpening, setSelectedOpening] = useState<OpeningTrainerItem | null>(null);
  const [stepPlayed, setStepPlayed] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const startHereItems = useMemo(
    () =>
      OPENING_CATALOG.filter((item) => {
        if (!item.startHere) return false;
        if (!normalizedQuery) return true;
        return (
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.eco.toLowerCase().includes(normalizedQuery)
        );
      }),
    [normalizedQuery]
  );

  const filteredCatalog = useMemo(
    () =>
      OPENING_CATALOG.filter((item) => {
        if (normalizedQuery) {
          const matchesText =
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.eco.toLowerCase().includes(normalizedQuery);
          if (!matchesText) return false;
        } else if (item.category !== activeCategory) {
          return false;
        }
        if (sideFilter !== 'all' && item.side !== sideFilter) return false;
        return true;
      }),
    [activeCategory, normalizedQuery, sideFilter]
  );

  const getStatus = (item: OpeningTrainerItem) => statusMap[item.id] ?? item.status;

  const renderOpeningCard = (item: OpeningTrainerItem, idx = 0) => {
    const status = getStatus(item);
    const isFeatured = Boolean(item.featured);
    return (
      <ScrollRevealCard key={item.id} delay={Math.min(idx * 0.04, 0.2)}>
        <motion.button
          type="button"
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            playGameSound('tap');
            setSelectedOpening(item);
            setStepPlayed(false);
          }}
          className="w-full rounded-2xl border-2 p-3 text-left flex flex-col justify-between gap-2 kid-btn-press shadow-xs"
          style={{
            backgroundColor: isFeatured ? c.accentSoft : c.surface,
            borderColor: isFeatured ? c.primary : c.border,
          }}
        >
          <div className="flex items-start justify-between gap-2 w-full">
            <h3
              className="font-display text-[13px] font-bold leading-snug"
              style={{ color: c.textPrimary }}
            >
              {item.title}
            </h3>
            <span
              className="font-mono-tabular text-[11px] font-bold shrink-0 inline-flex items-center gap-1"
              style={{ color: isFeatured ? c.goldInk : c.textMuted }}
            >
              {isFeatured && <Coins className="w-3 h-3 animate-sigaram-coin" style={{ color: c.primary }} />}
              <span>{item.eco}</span>
            </span>
          </div>

          <p
            className="text-[11px] font-medium font-mono-tabular"
            style={{ color: c.textSecondary }}
          >
            You play {item.side} · {item.moves} moves
          </p>

          <div className="flex items-center justify-between gap-2 w-full">
            <span
              className="inline-block px-2 py-0.5 rounded-lg text-[10px] font-extrabold tracking-wide"
              style={{
                backgroundColor:
                  status === 'MASTERED'
                    ? c.mintSoft
                    : status === 'LEARNING'
                    ? c.skySoft
                    : c.surfaceSubtle,
                color:
                  status === 'MASTERED'
                    ? c.mintInk
                    : status === 'LEARNING'
                    ? c.blueAccent
                    : c.textMuted,
              }}
            >
              {status}
            </span>
            <span className="text-sm leading-none animate-sigaram-wobble" aria-hidden="true">
              {item.side === 'White' ? '♘' : '♞'}
            </span>
          </div>
        </motion.button>
      </ScrollRevealCard>
    );
  };

  const categories: OpeningCategoryId[] = ['1.e4', '1.d4', 'Flank', 'Other'];

  const previewBoard = selectedOpening ? buildPreviewBoard(selectedOpening, stepPlayed) : null;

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
            style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder, color: c.blueAccent }}
          >
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-display text-xl font-bold leading-tight" style={{ color: c.textPrimary }}>
                {language === 'en' ? 'Opening Trainer' : 'தொடக்கப் பயிற்சியாளர்'}
              </h1>
              <span className="text-lg leading-none animate-sigaram-gallop shrink-0" aria-hidden="true">
                ♘
              </span>
            </div>
            <p className="text-xs font-medium leading-snug mt-0.5" style={{ color: c.textSecondary }}>
              {language === 'en'
                ? 'Watch an opening move by move, practise it from memory, then play on against our engine.'
                : 'ஒவ்வொரு தொடக்க நகர்வையும் படிப்படியாகக் கற்றுப் பயிற்சி செய்யுங்கள்.'}
            </p>
          </div>
        </div>
      </div>

      {/* Search Bar: Search openings (name or ECO)... */}
      <div className="relative flex items-center">
        <Search className="w-4 h-4 absolute left-3.5 pointer-events-none" style={{ color: c.textMuted }} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search openings (name or ECO)..."
          aria-label="Search openings by name or ECO"
          className="w-full min-h-[46px] pl-10 pr-10 rounded-2xl border-2 text-xs font-medium focus:outline-none"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            color: c.textPrimary,
          }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear opening search"
            className="absolute right-2 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-xl"
            style={{ color: c.textMuted }}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ★ START HERE Section */}
      {startHereItems.length > 0 && (
        <section className="space-y-2">
          <div className="flex items-center gap-1.5 px-0.5">
            <Star className="w-3.5 h-3.5 fill-current animate-sigaram-twinkle" style={{ color: c.primary }} />
            <h2 className="text-[11px] font-extrabold tracking-wider" style={{ color: c.blueAccent }}>
              START HERE
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {startHereItems.map((item, idx) => renderOpeningCard(item, idx))}
          </div>

          <p className="text-[11px] font-medium px-0.5" style={{ color: c.textMuted }}>
            · 1 due for review
          </p>
        </section>
      )}

      {/* 1.e4 | 1.d4 | Flank | Other Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b-2 pb-1"
        style={{ borderColor: c.border }}
      >
        {categories.map((cat) => {
          const active = !normalizedQuery && activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory(cat);
              }}
              className="relative min-h-[38px] px-3.5 py-1.5 font-display text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
              style={{
                color: active ? c.blueAccent : c.textSecondary,
              }}
            >
              <span>{cat}</span>
              {active && (
                <motion.span
                  layoutId="opening-cat-underline"
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className="absolute bottom-0 inset-x-1 h-[3px] rounded-full"
                  style={{ backgroundColor: c.primary }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Side Filters: All | I play White | I play Black */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setSideFilter('all')}
          className="min-h-[38px] px-3.5 rounded-2xl border-2 text-xs font-bold kid-btn-press"
          style={{
            backgroundColor: sideFilter === 'all' ? c.primary : c.surface,
            borderColor: sideFilter === 'all' ? c.primaryBorder : c.border,
            color: sideFilter === 'all' ? c.primaryText : c.textPrimary,
          }}
        >
          All
        </button>

        <button
          type="button"
          onClick={() => setSideFilter('White')}
          className="min-h-[38px] px-3 rounded-2xl border-2 text-xs font-bold inline-flex items-center gap-1.5 kid-btn-press"
          style={{
            backgroundColor: sideFilter === 'White' ? c.skySoft : c.surface,
            borderColor: sideFilter === 'White' ? c.blueAccent : c.border,
            color: sideFilter === 'White' ? c.blueAccent : c.textPrimary,
          }}
        >
          <Crown className="w-3.5 h-3.5" style={{ color: c.goldInk }} />
          <span>I play White</span>
        </button>

        <button
          type="button"
          onClick={() => setSideFilter('Black')}
          className="min-h-[38px] px-3 rounded-2xl border-2 text-xs font-bold inline-flex items-center gap-1.5 kid-btn-press"
          style={{
            backgroundColor: sideFilter === 'Black' ? c.heroBoardDark : c.surface,
            borderColor: sideFilter === 'Black' ? c.goldBright : c.border,
            color: '#FFFFFF',
          }}
        >
          <Crown className="w-3.5 h-3.5" style={{ color: sideFilter === 'Black' ? c.goldBright : c.textMuted }} />
          <span>I play Black</span>
        </button>
      </div>

      {/* Full Opening Cards List */}
      <div className="grid grid-cols-1 gap-2">
        {filteredCatalog.length === 0 ? (
          <div
            className="rounded-3xl border-2 p-6 text-center space-y-1"
            style={{ backgroundColor: c.surface, borderColor: c.border }}
          >
            <p className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
              No openings match your filter
            </p>
            <p className="text-xs" style={{ color: c.textSecondary }}>
              Try clearing your search or switching to All.
            </p>
          </div>
        ) : (
          filteredCatalog.map((item, idx) => renderOpeningCard(item, idx))
        )}
      </div>

      {/* Interactive Opening Practice Bottom Sheet */}
      <AnimatePresence>
        {selectedOpening && previewBoard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#040B20]/70 backdrop-blur-[3px]"
            onClick={() => setSelectedOpening(null)}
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
                    ECO {selectedOpening.eco} · You play {selectedOpening.side} · {selectedOpening.moves} moves
                  </p>
                  <h2 className="font-display text-base font-bold mt-0.5" style={{ color: c.blueAccent }}>
                    {selectedOpening.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOpening(null)}
                  aria-label="Close opening trainer modal"
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-2xl border kid-btn-press"
                  style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border, color: c.blueAccent }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 8x8 Opening Preview Chessboard */}
              <div
                className="grid grid-cols-8 aspect-square w-full max-w-[250px] mx-auto rounded-2xl overflow-hidden border-2 shadow-sm"
                style={{ borderColor: c.goldBorder }}
              >
                {Array.from({ length: 64 }, (_, idx) => {
                  const row = Math.floor(idx / 8);
                  const col = idx % 8;
                  const key = `${row}-${col}`;
                  const isDark = (row + col) % 2 === 1;
                  const cell = previewBoard[key];

                  return (
                    <div
                      key={key}
                      className="flex items-center justify-center text-lg leading-none select-none"
                      style={{
                        backgroundColor: isDark ? '#2852AD' : '#F3F7FF',
                        color: cell?.white
                          ? isDark
                            ? '#FFFFFF'
                            : '#102454'
                          : isDark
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
                    </div>
                  );
                })}
              </div>

              {/* Opening Line & Plan */}
              <div
                className="rounded-2xl border-2 p-3 space-y-1.5 text-xs"
                style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder }}
              >
                <p className="font-mono-tabular font-bold" style={{ color: c.blueAccent }}>
                  {selectedOpening.line}
                </p>
                <p className="flex items-start gap-1.5" style={{ color: c.textSecondary }}>
                  <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: c.goldInk }} />
                  <span>{selectedOpening.plan}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    playGameSound('coin');
                    setStepPlayed((prev) => !prev);
                  }}
                  className="min-h-[44px] rounded-2xl border-2 border-b-[4px] font-display text-xs font-bold flex items-center justify-center gap-1.5 kid-btn-press"
                  style={{
                    backgroundColor: c.surfaceSubtle,
                    borderColor: c.border,
                    color: c.blueAccent,
                  }}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{stepPlayed ? 'Reset Position' : 'Watch Opening'}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    playGameSound('win');
                    setStatusMap((prev) => ({
                      ...prev,
                      [selectedOpening.id]: 'MASTERED',
                    }));
                    setSelectedOpening(null);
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
