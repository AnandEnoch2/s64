import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Coins,
  Crown,
  Flame,
  Gamepad2,
  Globe,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  Puzzle,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Swords,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  X,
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
  RATING_HISTORY_POINTS,
  RECENT_GAMES,
  RecentGameItem,
  TODAY_GOALS,
  TRAIN_MODULES,
} from '../data/dashboardData';
import { SigaramCrest, SigaramOfficialLogo } from './SigaramLogo';
import { MobileMenuDrawer } from './MobileMenuDrawer';
import { DashboardSubViews } from './DashboardSubViews';
import { SigaramAiFab } from './SigaramAiFab';
import {
  FloatingChessSky,
  playGameSound,
  ScrollProgressBar,
  ScrollRevealCard,
  setGlobalGameSoundEnabled,
} from './GameMotion';

interface MobileDashboardProps {
  userName: string;
  userEmail: string;
  language: Language;
  onToggleLanguage: () => void;
  onSignOut: () => void;
}

export const MobileDashboard: React.FC<MobileDashboardProps> = ({
  userName,
  userEmail,
  language,
  onToggleLanguage,
  onSignOut,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;
  const mainRef = useRef<HTMLElement>(null);

  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showUpdateBanner, setShowUpdateBanner] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showAllGames, setShowAllGames] = useState(false);
  const [aiWins, setAiWins] = useState(1);
  const [selectedReviewGame, setSelectedReviewGame] = useState<
    RecentGameItem | FamousGameItem | null
  >(null);
  const [infoSheet, setInfoSheet] = useState<'none' | 'whats-new' | 'notifications' | 'account'>(
    'none'
  );

  useEffect(() => {
    setGlobalGameSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  const navigateToSection = (next: NavSectionId) => {
    if (next !== activeSection) {
      playGameSound('nav');
    }
    setActiveSection(next);
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build SVG path for Rating History chart (Sep 10 -> Oct 27)
  const chartWidth = 280;
  const chartHeight = 76;
  const minRating = 760;
  const maxRating = 1520;
  const svgPoints = RATING_HISTORY_POINTS.map((pt, i) => {
    const x = (i / (RATING_HISTORY_POINTS.length - 1)) * (chartWidth - 16) + 8;
    const y =
      chartHeight -
      10 -
      ((pt.rating - minRating) / (maxRating - minRating)) * (chartHeight - 20);
    return { x, y, ...pt };
  });
  const polylinePoints = svgPoints.map((p) => `${p.x},${p.y}`).join(' ');

  const sectionLabels: Record<NavSectionId, string> = {
    home: language === 'en' ? 'HOME' : 'முகப்பு',
    play: language === 'en' ? 'PLAY' : 'விளையாடு',
    tournaments: language === 'en' ? 'TOURNAMENTS' : 'போட்டிகள்',
    puzzles: language === 'en' ? 'PUZZLES' : 'புதிர்கள்',
    learn: language === 'en' ? 'LEARN' : 'கற்கவும்',
    'games-library': language === 'en' ? 'GAMES LIBRARY' : 'ஆட்ட நூலகம்',
    'endgame-lab': language === 'en' ? 'ENDGAME LAB' : 'இறுதி ஆட்டம்',
    'opening-trainer': language === 'en' ? 'OPENING TRAINER' : 'தொடக்கப் பயிற்சி',
    'mate-drills': language === 'en' ? 'MATE DRILLS' : 'செக்மேட் பயிற்சி',
    'pgn-viewer': language === 'en' ? 'PGN VIEWER' : 'PGN பார்வையாளர்',
  };

  const getTrainTheme = (id: NavSectionId) => {
    switch (id) {
      case 'endgame-lab':
        return {
          icon: Crown,
          anim: 'animate-sigaram-float',
          bg: c.accentSoft,
          border: c.goldBorder,
          iconBg: c.primary,
          iconColor: c.primaryText,
        };
      case 'opening-trainer':
        return {
          icon: BookOpen,
          anim: 'animate-sigaram-wobble',
          bg: c.skySoft,
          border: c.skyBorder,
          iconBg: c.sky,
          iconColor: '#081331',
        };
      case 'mate-drills':
        return {
          icon: Shield,
          anim: 'animate-sigaram-hop',
          bg: c.coralSoft,
          border: c.coralBorder,
          iconBg: c.coral,
          iconColor: '#081331',
        };
      default:
        return {
          icon: Trophy,
          anim: 'animate-sigaram-twinkle',
          bg: c.berrySoft,
          border: c.berryBorder,
          iconBg: c.berry,
          iconColor: '#081331',
        };
    }
  };

  const goalPalettes = [
    { bar: c.mint, soft: c.mintSoft, border: c.mintBorder, ink: c.mintInk, icon: Target },
    { bar: c.sky, soft: c.skySoft, border: c.skyBorder, ink: c.skyInk, icon: Swords },
    { bar: c.coral, soft: c.coralSoft, border: c.coralBorder, ink: c.coralInk, icon: Star },
  ];

  const visibleRecentGames = showAllGames ? RECENT_GAMES : RECENT_GAMES.slice(0, 4);

  const gatesCompleted = aiWins >= 3 ? 3 : 2;
  const levelProgressPct = aiWins >= 3 ? 100 : 78;

  return (
    <div
      className="relative flex flex-col w-full h-full overflow-hidden"
      style={{
        backgroundColor: c.canvas,
        color: c.textPrimary,
      }}
    >
      <FloatingChessSky />

      {/* Top App Bar (54px) */}
      <header
        className="sticky top-0 z-20 flex items-center justify-between px-2.5 h-[54px] shrink-0 border-b-2"
        style={{
          background: `linear-gradient(90deg, ${c.heroBg} 0%, #1B429E 100%)`,
          borderColor: c.goldBright,
        }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9, rotate: -6 }}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl text-white hover:bg-white/15 kid-btn-press"
          >
            <Menu className="w-5 h-5" />
          </motion.button>
          <img
            src="/sigaram-icon-round.png"
            alt="Sigaram 64"
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-full object-cover border shrink-0 animate-sigaram-hop"
            style={{ borderColor: c.goldBright }}
          />
          <span
            className="font-display text-sm font-extrabold tracking-wider whitespace-nowrap truncate"
            style={{ color: c.goldBright }}
          >
            {sectionLabels[activeSection]}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* Playful Lvl 1 & 3d streak pill */}
          <motion.div
            whileTap={{ scale: 0.94 }}
            className="flex items-center gap-1 px-2 py-1 rounded-xl text-[11px] font-bold font-mono-tabular border"
            style={{
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderColor: 'rgba(255,212,77,0.4)',
              color: '#FFFFFF',
            }}
          >
            <Coins className="w-3 h-3 animate-sigaram-coin" style={{ color: c.goldBright }} />
            <span>Lvl 1</span>
            <span aria-hidden="true">·</span>
            <Flame className="w-3 h-3 animate-sigaram-hop" style={{ color: '#FB923C' }} />
            <span style={{ color: c.goldBright }}>3d</span>
          </motion.div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-white/90 hover:bg-white/15 kid-btn-press"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => setInfoSheet('notifications')}
            aria-label="Notifications"
            className="relative min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-white/90 hover:bg-white/15 kid-btn-press"
          >
            <Bell className="w-4 h-4 animate-sigaram-wobble" />
            <span
              className="absolute top-1 right-1 w-4 h-4 rounded-full text-[9px] font-extrabold flex items-center justify-center border"
              style={{
                backgroundColor: c.coral,
                borderColor: '#FFFFFF',
                color: '#FFFFFF',
              }}
            >
              3
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setInfoSheet('account')}
            aria-label="Student profile"
            className="min-w-[36px] min-h-[36px] w-9 h-9 rounded-2xl font-display text-sm font-bold flex items-center justify-center ml-0.5 border-2 kid-btn-press shadow-xs"
            style={{
              backgroundColor: c.primary,
              color: c.primaryText,
              borderColor: '#FFFFFF',
            }}
          >
            {userName.charAt(0).toUpperCase()}
          </motion.button>
        </div>
      </header>

      <ScrollProgressBar containerRef={mainRef} />

      {/* Scrollable Dashboard Content */}
      <main ref={mainRef} className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-3.5 pt-3.5 pb-32 space-y-4">
        <AnimatePresence mode="wait">
          {activeSection !== 'home' ? (
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 330, damping: 26 }}
            >
              <DashboardSubViews
                section={activeSection}
                language={language}
                onToggleLanguage={onToggleLanguage}
                selectedGameForReview={selectedReviewGame}
                onSelectGameForReview={setSelectedReviewGame}
                onBackHome={() => navigateToSection('home')}
                onNavigate={navigateToSection}
                aiWins={aiWins}
                onIncrementAiWin={() => {
                  playGameSound('win');
                  setAiWins((w) => Math.min(3, w + 1));
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="space-y-4"
            >
              {/* 1. Cheerful Dismissible Update Banner */}
              <AnimatePresence>
                {showUpdateBanner && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="rounded-3xl border-2 p-3.5 flex flex-col gap-2.5 shadow-xs"
                    style={{
                      backgroundColor: c.surface,
                      borderColor: c.skyBorder,
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 animate-sigaram-hop border"
                          style={{ backgroundColor: c.berrySoft, borderColor: c.berryBorder, color: c.berryInk }}
                        >
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold leading-snug" style={{ color: c.textPrimary }}>
                            <span style={{ color: c.berryInk }}>NEW UPDATE</span> · Mantri, Live
                            Classes, Tools &amp; more!
                          </p>
                          <p className="text-[11px] mt-0.5 leading-snug" style={{ color: c.textSecondary }}>
                            Take a quick tour of every feature, with a simple tip for each one.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowUpdateBanner(false)}
                        aria-label="Dismiss update banner"
                        className="min-w-[34px] min-h-[34px] -mr-1 -mt-1 flex items-center justify-center rounded-xl kid-btn-press"
                        style={{ color: c.textMuted }}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setInfoSheet('whats-new')}
                      className="w-full min-h-[42px] rounded-2xl border-b-[4px] font-display font-bold text-xs flex items-center justify-center kid-btn-press"
                      style={{
                        backgroundColor: c.primary,
                        borderColor: c.primaryBorder,
                        color: c.primaryText,
                      }}
                    >
                      See What&apos;s New
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 2. Vibrant Hero Chess Journey Card with Seamless Sigaram 64 Brand Strip */}
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04, type: 'spring', stiffness: 300, damping: 24 }}
                className="relative overflow-hidden rounded-3xl border-2 shadow-md"
                style={{
                  background: `linear-gradient(155deg, #0D1E54 0%, ${c.heroBg} 55%, #1D45AC 100%)`,
                  borderColor: c.goldBright,
                  color: '#FFFFFF',
                }}
              >
                {/* Animated golden shimmer across Hero Banner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-sigaram-shimmer"
                />
                <Star
                  aria-hidden="true"
                  className="pointer-events-none absolute top-24 right-4 w-3.5 h-3.5 fill-current animate-sigaram-twinkle opacity-75"
                  style={{ color: c.goldBright }}
                />

                {/* Seamless Full-Width Official Sigaram 64 Logo Strip */}
                <div
                  className="px-3.5 pt-3 pb-2.5 border-b"
                  style={{ borderColor: 'rgba(255, 212, 77, 0.25)' }}
                >
                  <SigaramOfficialLogo animateFloat className="w-full h-13" />
                </div>

                {/* Top School Header */}
                <div
                  className="px-4 py-3 flex items-center justify-between gap-2 border-b"
                  style={{ borderColor: 'rgba(255,255,255,0.16)' }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 border-2 shadow-xs animate-sigaram-wobble"
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderColor: c.goldBright,
                      }}
                    >
                      <SigaramCrest
                        primaryColor={c.heroBg}
                        accentColor={c.primary}
                        className="w-5 h-5"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold tracking-wide text-white truncate">
                        TEST SCHOOL ONLY FOR DEVTEAM
                      </p>
                      <p className="text-[10px] font-semibold" style={{ color: c.goldBright }}>
                        Coimbatore
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleLanguage}
                    className="min-h-[36px] px-2.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 shrink-0 kid-btn-press"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.14)',
                      borderColor: 'rgba(255, 212, 77, 0.55)',
                      color: '#FFFFFF',
                    }}
                  >
                    <Globe className="w-3 h-3" style={{ color: c.goldBright }} />
                    <span>{language === 'en' ? 'தமிழ்' : 'EN'}</span>
                  </button>
                </div>

                {/* Greeting & Journey Title */}
                <div className="p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-white/90 font-medium">
                        <span>
                          {language === 'en'
                            ? `Good afternoon, ${userName}!`
                            : `வணக்கம், ${userName}!`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setInfoSheet('whats-new')}
                          className="font-bold underline underline-offset-2"
                          style={{ color: c.goldBright }}
                        >
                          What&apos;s New
                        </button>
                      </div>
                      <h1 className="font-display text-2xl font-bold tracking-tight text-white mt-0.5">
                        {language === 'en' ? 'Your Chess Journey' : 'உங்கள் சதுரங்கப் பயணம்'}
                      </h1>
                    </div>
                  </div>

                  {/* Colorful 3 Journey KPI Tiles */}
                  <div className="grid grid-cols-3 gap-2">
                    <motion.div
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-2xl p-2.5 border cursor-pointer"
                      style={{
                        backgroundColor: 'rgba(249, 115, 22, 0.22)',
                        borderColor: 'rgba(253, 186, 116, 0.5)',
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        <Flame className="w-4 h-4 shrink-0 animate-sigaram-hop" style={{ color: '#FDBA74' }} />
                        <span className="font-mono-tabular text-base font-extrabold text-white">
                          3
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-white/85 mt-1">DAY STREAK</p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-2xl p-2.5 border cursor-pointer"
                      style={{
                        backgroundColor: 'rgba(255, 212, 77, 0.2)',
                        borderColor: 'rgba(255, 212, 77, 0.55)',
                      }}
                    >
                      <div className="flex items-center gap-1">
                        <Coins className="w-3.5 h-3.5 shrink-0 animate-sigaram-coin" style={{ color: c.goldBright }} />
                        <span className="font-mono-tabular text-sm font-extrabold text-white truncate">
                          600<span className="text-[10px] font-normal text-white/80">/600</span>
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-white/85 mt-1">LEVEL COINS</p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-2xl p-2.5 border cursor-pointer"
                      style={{
                        backgroundColor: 'rgba(14, 165, 233, 0.24)',
                        borderColor: 'rgba(125, 211, 252, 0.55)',
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        <Gamepad2 className="w-4 h-4 shrink-0 animate-sigaram-gallop" style={{ color: '#7DD3FC' }} />
                        <span className="font-mono-tabular text-base font-extrabold text-white">
                          821
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-white/85 mt-1">RATING</p>
                    </motion.div>
                  </div>

                  {/* Next Step Box */}
                  <div
                    className="rounded-2xl p-3 border space-y-2.5"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      borderColor: 'rgba(255, 212, 77, 0.45)',
                    }}
                  >
                    <div>
                      <p
                        className="text-[10px] font-extrabold tracking-wider"
                        style={{ color: c.goldBright }}
                      >
                        NEXT STEP
                      </p>
                      <p className="font-display text-base font-bold text-white mt-0.5">
                        {aiWins >= 3
                          ? 'Level 2 Gate Ready!'
                          : `${3 - aiWins} more ai wins to go`}
                      </p>
                      <p className="text-[11px] text-white/80 mt-0.5">
                        Closest gate to Level 2. Play the computer to finish it.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSection('play')}
                      className="relative overflow-hidden w-full min-h-[46px] rounded-2xl border-b-[4px] font-display font-bold text-sm flex items-center justify-center gap-1.5 kid-btn-press shadow-xs"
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
                      <span>Play the computer →</span>
                    </button>
                  </div>

                  {/* Continue Where You Left Off · Opera Mate 10 */}
                  <button
                    type="button"
                    onClick={() => setActiveSection('mate-drills')}
                    className="w-full rounded-2xl p-3 border flex items-center justify-between gap-3 text-left transition-colors hover:bg-white/15 kid-btn-press"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      borderColor: 'rgba(255,255,255,0.2)',
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: c.coral, color: '#FFFFFF' }}
                      >
                        <Shield className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-white/75 truncate">
                          CONTINUE WHERE YOU LEFT OFF · MATE DRILLS
                        </p>
                        <p className="font-display text-sm font-bold text-white mt-0.5">
                          Opera Mate · 10
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-xs font-bold whitespace-nowrap shrink-0"
                      style={{ color: c.goldBright }}
                    >
                      Continue →
                    </span>
                  </button>
                </div>
              </motion.section>

              {/* 3. Level Progress & Rating History Cards */}
              <section className="grid grid-cols-1 gap-3">
                {/* Lvl 1 -> Level 2 Gates */}
                <ScrollRevealCard>
                  <div
                    className="rounded-3xl border-2 p-4 space-y-3 shadow-xs"
                    style={{ backgroundColor: c.surface, borderColor: c.border }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold inline-flex items-center gap-1.5" style={{ color: c.blueAccent }}>
                        <Crown className="w-4 h-4 animate-sigaram-wobble" style={{ color: c.goldBright }} />
                        <span>Lvl 1 → Level 2</span>
                      </span>
                      <span className="font-mono-tabular text-xs font-extrabold" style={{ color: c.goldInk }}>
                        {gatesCompleted}/3 GATES
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div
                        className="w-full h-3 rounded-full overflow-hidden p-0.5"
                        style={{ backgroundColor: c.surfaceSubtle }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${levelProgressPct}%` }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${c.primary} 0%, ${c.coral} 100%)`,
                          }}
                        />
                      </div>
                      <p className="text-[11px] font-medium" style={{ color: c.textSecondary }}>
                        {levelProgressPct}% of the way to the next level
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <motion.div
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        className="rounded-2xl border-2 p-2.5 text-center"
                        style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder }}
                      >
                        <Swords className="w-4 h-4 mx-auto mb-1 animate-sigaram-wobble" style={{ color: c.blueAccent }} />
                        <p className="text-[10px] font-bold" style={{ color: c.textSecondary }}>
                          AI Wins
                        </p>
                        <p className="font-mono-tabular text-xs font-extrabold mt-0.5" style={{ color: c.blueAccent }}>
                          {aiWins} / 3
                        </p>
                      </motion.div>

                      <motion.div
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        className="rounded-2xl border-2 p-2.5 text-center"
                        style={{ backgroundColor: c.mintSoft, borderColor: c.mintBorder }}
                      >
                        <CheckCircle2 className="w-4 h-4 mx-auto mb-1 animate-sigaram-float" style={{ color: c.mint }} />
                        <p className="text-[10px] font-bold" style={{ color: c.textSecondary }}>
                          Puzzles
                        </p>
                        <p className="font-mono-tabular text-xs font-extrabold mt-0.5" style={{ color: c.mintInk }}>
                          15 / 15
                        </p>
                      </motion.div>

                      <motion.div
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        className="rounded-2xl border-2 p-2.5 text-center"
                        style={{ backgroundColor: c.accentSoft, borderColor: c.goldBorder }}
                      >
                        <Coins className="w-4 h-4 mx-auto mb-1 animate-sigaram-coin" style={{ color: c.primary }} />
                        <p className="text-[10px] font-bold" style={{ color: c.textSecondary }}>
                          Coins XP
                        </p>
                        <p className="font-mono-tabular text-xs font-extrabold mt-0.5" style={{ color: c.goldInk }}>
                          600 / 600
                        </p>
                      </motion.div>
                    </div>

                    <p className="text-[11px] font-medium" style={{ color: c.textMuted }}>
                      Bonus: win 3 online games (1/3) — friends count too!
                    </p>
                  </div>
                </ScrollRevealCard>

                {/* Animated Rating History Chart Card */}
                <ScrollRevealCard delay={0.08}>
                  <div
                    className="rounded-3xl border-2 p-4 space-y-2 shadow-xs"
                    style={{ backgroundColor: c.surface, borderColor: c.border }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-sm font-bold inline-flex items-center gap-1.5" style={{ color: c.textPrimary }}>
                        <span className="text-base leading-none animate-sigaram-gallop" aria-hidden="true">♘</span>
                        <span>Rating history</span>
                      </h2>
                      <span
                        className="font-mono-tabular text-[11px] font-bold"
                        style={{ color: c.coralInk }}
                      >
                        ▼ 649 since Sep 10
                      </span>
                    </div>

                    <svg
                      viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                      className="w-full h-20 overflow-visible"
                      role="img"
                      aria-label="Rating history chart from Sep 10 to Oct 27"
                    >
                      <line
                        x1="8"
                        y1={chartHeight - 10}
                        x2={chartWidth - 8}
                        y2={chartHeight - 10}
                        stroke={c.border}
                        strokeWidth="1.5"
                      />
                      <motion.polyline
                        initial={{ pathLength: 0, opacity: 0.4 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        fill="none"
                        stroke={c.blueAccent}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={polylinePoints}
                      />
                      {svgPoints.map((pt, idx) => (
                        <motion.circle
                          key={pt.date}
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ delay: 0.1 + idx * 0.06, type: 'spring', stiffness: 360 }}
                          cx={pt.x}
                          cy={pt.y}
                          r={idx === svgPoints.length - 1 ? 4.5 : 2.6}
                          fill={idx === svgPoints.length - 1 ? c.primary : c.sky}
                          stroke="#FFFFFF"
                          strokeWidth="1"
                        />
                      ))}
                    </svg>

                    <div
                      className="flex items-center justify-between text-[10px] font-mono-tabular font-semibold"
                      style={{ color: c.textMuted }}
                    >
                      <span>Sep 10</span>
                      <span>Oct 27</span>
                    </div>
                  </div>
                </ScrollRevealCard>
              </section>

              {/* 4. Colorful Today's Goals */}
              <ScrollRevealCard>
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Rocket className="w-4 h-4 animate-sigaram-hop" style={{ color: c.goldBright }} />
                    <h2 className="font-display text-base font-bold" style={{ color: c.textPrimary }}>
                      {language === 'en' ? "Today's Goals" : 'இன்றைய இலக்குகள்'}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {TODAY_GOALS.map((goal, idx) => {
                      const pct = Math.round((goal.current / goal.total) * 100);
                      const gp = goalPalettes[idx % goalPalettes.length];
                      const GoalIcon = gp.icon;
                      return (
                        <motion.div
                          key={goal.id}
                          whileHover={{ y: -2, scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          className="rounded-2xl border-2 p-3 space-y-2"
                          style={{ backgroundColor: c.surface, borderColor: gp.border }}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="inline-flex items-center gap-1.5 font-bold" style={{ color: c.textPrimary }}>
                              <GoalIcon className="w-3.5 h-3.5 shrink-0 animate-sigaram-wobble" style={{ color: gp.ink }} />
                              <span>{language === 'en' ? goal.label : goal.labelTa}</span>
                            </span>
                            <span
                              className="font-mono-tabular font-extrabold"
                              style={{ color: gp.ink }}
                            >
                              {goal.current}/{goal.total}
                            </span>
                          </div>
                          <div
                            className="w-full h-2.5 rounded-full overflow-hidden p-0.5"
                            style={{ backgroundColor: gp.soft }}
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${Math.max(pct, 6)}%` }}
                              viewport={{ once: true, amount: 'some' }}
                              transition={{ duration: 0.65, delay: idx * 0.08 }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: gp.bar }}
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </section>
              </ScrollRevealCard>

              {/* 5. Recent Games */}
              <ScrollRevealCard>
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Swords className="w-4 h-4 animate-sigaram-wobble" style={{ color: c.blueAccent }} />
                      <h2 className="font-display text-base font-bold" style={{ color: c.textPrimary }}>
                        {language === 'en' ? 'Recent Games' : 'சமீபத்திய ஆட்டங்கள்'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAllGames((prev) => !prev)}
                      className="text-xs font-bold"
                      style={{ color: c.blueAccent }}
                    >
                      {showAllGames ? 'Show less' : 'View all →'}
                    </button>
                  </div>

                  <div
                    className="rounded-3xl border-2 overflow-hidden"
                    style={{ backgroundColor: c.surface, borderColor: c.border }}
                  >
                    {visibleRecentGames.map((game) => {
                      const resultColor =
                        game.result === 'Win'
                          ? c.mintInk
                          : game.result === 'Loss'
                          ? c.error
                          : c.goldInk;
                      return (
                        <div
                          key={game.id}
                          className="px-3.5 py-3 flex items-center justify-between gap-2 border-b last:border-b-0"
                          style={{ borderColor: c.surfaceSubtle }}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate" style={{ color: c.textPrimary }}>
                              {game.opponent}
                            </p>
                            <p className="text-[11px] mt-0.5 font-mono-tabular" style={{ color: c.textMuted }}>
                              {game.color} · {game.moves} moves · {game.date}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="text-right">
                              <span className="text-xs font-extrabold block" style={{ color: resultColor }}>
                                {game.result}
                              </span>
                              {game.accuracy && (
                                <span
                                  className="font-mono-tabular text-[10px] font-semibold block"
                                  style={{ color: c.textMuted }}
                                >
                                  {game.accuracy}
                                </span>
                              )}
                            </div>
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.92 }}
                              onClick={() => {
                                setSelectedReviewGame(game);
                                navigateToSection('pgn-viewer');
                              }}
                              className="min-h-[36px] px-3 rounded-xl border-2 text-[11px] font-bold kid-btn-press"
                              style={{
                                backgroundColor: c.skySoft,
                                borderColor: c.skyBorder,
                                color: c.blueAccent,
                              }}
                            >
                              Review
                            </motion.button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </ScrollRevealCard>

              {/* 6. Colorful Train 2x2 Grid */}
              <ScrollRevealCard>
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-sigaram-twinkle" style={{ color: c.goldBright }} />
                    <h2 className="font-display text-base font-bold" style={{ color: c.textPrimary }}>
                      {language === 'en' ? 'Train' : 'பயிற்சி'}
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {TRAIN_MODULES.map((mod, idx) => {
                      const theme = getTrainTheme(mod.id);
                      const Icon = theme.icon;
                      return (
                        <motion.button
                          key={mod.id}
                          type="button"
                          whileHover={{ y: -3, scale: 1.03 }}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => navigateToSection(mod.id)}
                          className="rounded-3xl border-2 border-b-[4px] p-3.5 text-left space-y-2.5 kid-btn-press"
                          style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                        >
                          <div
                            className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-xs ${theme.anim}`}
                            style={{
                              backgroundColor: theme.iconBg,
                              color: theme.iconColor,
                              animationDelay: `${idx * 0.16}s`,
                            }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold" style={{ color: c.textPrimary }}>
                              {language === 'en' ? mod.title : mod.titleTa}
                            </p>
                            <p className="text-[11px] mt-0.5 leading-snug" style={{ color: c.textSecondary }}>
                              {language === 'en' ? mod.subtitle : mod.subtitleTa}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </section>
              </ScrollRevealCard>

              {/* 7. Famous Games */}
              <ScrollRevealCard>
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 animate-sigaram-coin" style={{ color: c.goldBright }} />
                      <h2 className="font-display text-base font-bold" style={{ color: c.textPrimary }}>
                        {language === 'en' ? 'Famous Games' : 'புகழ்பெற்ற ஆட்டங்கள்'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToSection('games-library')}
                      className="text-xs font-bold"
                      style={{ color: c.blueAccent }}
                    >
                      See all →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {FAMOUS_GAMES.map((fg) => (
                      <motion.button
                        key={fg.id}
                        type="button"
                        whileHover={{ x: 3, scale: 1.01 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setSelectedReviewGame(fg);
                          navigateToSection('pgn-viewer');
                        }}
                        className="w-full rounded-2xl border-2 p-3 flex items-center justify-between gap-3 text-left kid-btn-press"
                        style={{ backgroundColor: c.surface, borderColor: c.border }}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate" style={{ color: c.textPrimary }}>
                            {fg.players}
                          </p>
                          <p className="text-[11px] mt-0.5 font-semibold" style={{ color: c.goldInk }}>
                            {fg.event} · <span className="font-mono-tabular">{fg.year}</span>
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 shrink-0" style={{ color: c.blueAccent }} />
                      </motion.button>
                    ))}
                  </div>

                  <p className="text-[11px] pt-0.5 font-medium" style={{ color: c.textMuted }}>
                    Tip: replay a classic, then try its opening in Opening Trainer
                  </p>
                </section>
              </ScrollRevealCard>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Fixed Dark Blue Bottom Thumb-Zone Navigation Bar (62px) */}
      <nav
        aria-label="Mobile dashboard tabs"
        className="absolute bottom-0 left-0 right-0 z-30 h-[62px] grid grid-cols-4 items-center border-t-2 backdrop-blur-md px-1"
        style={{
          backgroundColor: 'rgba(9, 20, 52, 0.96)',
          borderColor: c.border,
        }}
      >
        {(
          [
            { id: 'home' as const, label: language === 'en' ? 'Home' : 'முகப்பு', icon: Home, accent: c.goldBright, tint: c.accentSoft },
            { id: 'play' as const, label: language === 'en' ? 'Play' : 'விளையாடு', icon: Swords, accent: c.coralInk, tint: c.coralSoft },
            { id: 'puzzles' as const, label: language === 'en' ? 'Puzzles' : 'புதிர்கள்', icon: Puzzle, accent: c.mintInk, tint: c.mintSoft },
            { id: 'menu' as const, label: language === 'en' ? 'Menu' : 'பட்டியல்', icon: LayoutGrid, accent: c.blueAccent, tint: c.skySoft },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.id === 'menu'
              ? menuOpen ||
                !['home', 'play', 'puzzles'].includes(activeSection)
              : activeSection === tab.id;
          return (
            <motion.button
              key={tab.id}
              type="button"
              whileTap={{ scale: 0.88, rotate: -6 }}
              onClick={() => {
                if (tab.id === 'menu') {
                  playGameSound('nav');
                  setMenuOpen(true);
                } else {
                  navigateToSection(tab.id);
                }
              }}
              className="relative h-full flex flex-col items-center justify-center gap-0.5 kid-btn-press"
              style={{ color: active ? tab.accent : c.textMuted }}
            >
              {active && (
                <motion.span
                  layoutId="bottom-tab-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className="absolute inset-x-2 inset-y-1.5 rounded-2xl -z-10"
                  style={{ backgroundColor: tab.tint }}
                />
              )}
              <Icon
                className={`w-5 h-5 ${active ? 'animate-sigaram-hop' : ''}`}
                style={{
                  color: active ? tab.accent : c.textMuted,
                  strokeWidth: active ? 2.5 : 1.9,
                }}
              />
              <span className="font-display text-[11px] font-bold tracking-tight whitespace-nowrap">
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </nav>

      {/* Slide-out Full 10-Item Menu Drawer */}
      <MobileMenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        onSelectSection={navigateToSection}
        language={language}
        onSignOut={onSignOut}
      />

      {/* Contextual Bottom Sheets for What's New / Notifications / Account */}
      <AnimatePresence>
        {infoSheet !== 'none' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-0 z-40 flex items-end bg-[#040B20]/70 backdrop-blur-[3px]"
            onClick={() => setInfoSheet('none')}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-[28px] border-t-2 px-5 pt-3 pb-6 space-y-4"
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
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold" style={{ color: c.goldBright }}>
                  {infoSheet === 'whats-new' && "What's New in Sigaram64"}
                  {infoSheet === 'notifications' && 'Notifications (3)'}
                  {infoSheet === 'account' && 'Student Account'}
                </h2>
                <button
                  type="button"
                  onClick={() => setInfoSheet('none')}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-2xl border kid-btn-press"
                  style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border, color: c.blueAccent }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {infoSheet === 'whats-new' && (
                <div className="space-y-2.5 text-xs">
                  <div className="rounded-2xl border-2 p-3" style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder }}>
                    <p className="font-bold" style={{ color: c.blueAccent }}>Mantri AI Coach &amp; Tools</p>
                    <p className="mt-0.5" style={{ color: c.textSecondary }}>
                      Open Endgame Lab, Opening Trainer, Mate Drills, and PGN Viewer anytime from the menu drawer.
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 p-3" style={{ backgroundColor: c.accentSoft, borderColor: c.goldBorder }}>
                    <p className="font-bold" style={{ color: c.goldInk }}>Level 2 Gate Tracking</p>
                    <p className="mt-0.5" style={{ color: c.textSecondary }}>
                      Complete 2 more AI wins to unlock Level 2 challenges.
                    </p>
                  </div>
                </div>
              )}

              {infoSheet === 'notifications' && (
                <div className="space-y-2 text-xs">
                  <div className="rounded-2xl border-2 p-3" style={{ backgroundColor: c.coralSoft, borderColor: c.coralBorder }}>
                    <p className="font-bold" style={{ color: c.coralInk }}>Opera Mate · 10 ready to resume</p>
                    <p className="mt-0.5" style={{ color: c.textSecondary }}>Continue your Mate Drills streak today.</p>
                  </div>
                  <div className="rounded-2xl border-2 p-3" style={{ backgroundColor: c.mintSoft, borderColor: c.mintBorder }}>
                    <p className="font-bold" style={{ color: c.mintInk }}>Level XP Gate Complete (600/600)</p>
                    <p className="mt-0.5" style={{ color: c.textSecondary }}>Only 2 AI wins left for Level 2.</p>
                  </div>
                  <div className="rounded-2xl border-2 p-3" style={{ backgroundColor: c.skySoft, borderColor: c.skyBorder }}>
                    <p className="font-bold" style={{ color: c.blueAccent }}>Coimbatore Rapid Event Open</p>
                    <p className="mt-0.5" style={{ color: c.textSecondary }}>Check Tournaments to register.</p>
                  </div>
                </div>
              )}

              {infoSheet === 'account' && (
                <div className="space-y-3">
                  <div className="rounded-2xl border-2 p-3.5 text-xs space-y-1" style={{ backgroundColor: c.canvas, borderColor: c.border }}>
                    <p className="font-display font-bold text-base">{userName}</p>
                    <p style={{ color: c.textSecondary }}>{userEmail}</p>
                    <p className="font-bold" style={{ color: c.goldInk }}>TEST SCHOOL ONLY FOR DEVTEAM · Coimbatore</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setInfoSheet('none');
                      onSignOut();
                    }}
                    className="w-full min-h-[48px] rounded-2xl border-2 border-b-[4px] font-display font-bold text-xs flex items-center justify-center gap-2 kid-btn-press"
                    style={{ backgroundColor: c.coralSoft, borderColor: c.coralBorder, color: c.coralInk }}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Bottom-Right Sigaram AI Assistant across all dashboard sections */}
      <SigaramAiFab
        contextPage={activeSection}
        language={language}
        aboveBottomNav
        onQuickNavigate={setActiveSection}
      />
    </div>
  );
};
