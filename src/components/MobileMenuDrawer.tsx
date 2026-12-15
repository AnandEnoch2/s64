import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Coins,
  Crown,
  GraduationCap,
  Home,
  Library,
  LogOut,
  Puzzle,
  Shield,
  Swords,
  Trophy,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BLUE_GOLD_WHITE_PALETTE,
  Language,
  NavSectionId,
} from '../data/palettes';
import { SigaramOfficialLogo } from './SigaramLogo';

interface MobileMenuDrawerProps {
  open: boolean;
  onClose: () => void;
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  language: Language;
  onSignOut: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  open,
  onClose,
  activeSection,
  onSelectSection,
  language,
  onSignOut,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;
  const [toolsExpanded, setToolsExpanded] = useState(true);

  const mainMenuItems: {
    id: NavSectionId;
    label: string;
    labelTa: string;
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    tileBg: string;
    tileColor: string;
  }[] = [
    { id: 'home', label: 'Home', labelTa: 'முகப்பு', icon: Home, tileBg: c.skySoft, tileColor: c.blueAccent },
    { id: 'play', label: 'Play', labelTa: 'விளையாடு', icon: Swords, tileBg: c.coralSoft, tileColor: c.coralInk },
    { id: 'tournaments', label: 'Tournaments', labelTa: 'போட்டிகள்', icon: Trophy, tileBg: c.accentSoft, tileColor: c.goldInk },
    { id: 'puzzles', label: 'Puzzles', labelTa: 'புதிர்கள்', icon: Puzzle, tileBg: c.mintSoft, tileColor: c.mintInk },
    { id: 'learn', label: 'Learn', labelTa: 'கற்கவும்', icon: GraduationCap, tileBg: c.berrySoft, tileColor: c.berryInk },
    { id: 'games-library', label: 'Games Library', labelTa: 'ஆட்ட நூலகம்', icon: Library, tileBg: c.skySoft, tileColor: c.skyInk },
  ];

  const toolsItems: {
    id: NavSectionId;
    label: string;
    labelTa: string;
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    tileBg: string;
    tileColor: string;
  }[] = [
    { id: 'endgame-lab', label: 'Endgame Lab', labelTa: 'இறுதி ஆட்டப் பயிற்சி', icon: Crown, tileBg: c.accentSoft, tileColor: c.goldInk },
    { id: 'opening-trainer', label: 'Opening Trainer', labelTa: 'தொடக்கப் பயிற்சி', icon: BookOpen, tileBg: c.skySoft, tileColor: c.skyInk },
    { id: 'mate-drills', label: 'Mate Drills', labelTa: 'செக்மேட் பயிற்சி', icon: Shield, tileBg: c.coralSoft, tileColor: c.coralInk },
    { id: 'pgn-viewer', label: 'PGN Viewer', labelTa: 'PGN பார்வையாளர்', icon: ClipboardList, tileBg: c.berrySoft, tileColor: c.berryInk },
  ];

  const handleNav = (id: NavSectionId) => {
    onSelectSection(id);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="absolute inset-0 z-50 flex bg-[#040B20]/70 backdrop-blur-[3px]"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Primary menu"
            className="w-[82%] max-w-[300px] h-full flex flex-col border-r-2 shadow-2xl"
            style={{
              backgroundColor: c.canvas,
              borderColor: c.goldBright,
            }}
          >
            {/* Drawer Header with Official Logo on Vibrant Royal Blue */}
            <div
              className="relative overflow-hidden px-4 py-3.5 flex items-center justify-between gap-2 border-b-2"
              style={{
                background: `linear-gradient(135deg, ${c.heroBg} 0%, #1C439E 100%)`,
                borderColor: c.goldBright,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-sigaram-shimmer"
              />
              <SigaramOfficialLogo animateFloat className="h-10 w-auto max-w-[190px]" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-2xl text-white/90 hover:bg-white/15 kid-btn-press"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Colorful Kids Menu List */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-3 space-y-1.5">
              {mainMenuItems.map((item, idx) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, type: 'spring', stiffness: 320, damping: 24 }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleNav(item.id)}
                    className="relative w-full min-h-[48px] px-2.5 rounded-2xl flex items-center gap-3 text-left border-2 kid-btn-press"
                    style={{
                      backgroundColor: active ? c.heroBg : c.surface,
                      borderColor: active ? c.goldBright : 'transparent',
                      color: active ? '#FFFFFF' : c.textPrimary,
                    }}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? 'animate-sigaram-gallop' : 'animate-sigaram-float'
                      }`}
                      style={{
                        backgroundColor: active ? c.primary : item.tileBg,
                        color: active ? c.primaryText : item.tileColor,
                        animationDelay: `${idx * 0.15}s`,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span
                      className="font-display text-sm font-bold whitespace-nowrap truncate"
                      style={{
                        color: active ? c.goldBright : c.textPrimary,
                      }}
                    >
                      {language === 'en' ? item.label : item.labelTa}
                    </span>
                    {active && (
                      <Coins className="w-3.5 h-3.5 ml-auto shrink-0 animate-sigaram-coin" style={{ color: c.goldBright }} />
                    )}
                  </motion.button>
                );
              })}

              {/* Divider + Collapsible TOOLS group */}
              <div className="pt-3 mt-2 border-t-2" style={{ borderColor: c.surfaceSubtle }}>
                <button
                  type="button"
                  onClick={() => setToolsExpanded((prev) => !prev)}
                  className="w-full min-h-[40px] px-2.5 flex items-center justify-between text-xs font-extrabold tracking-wider"
                  style={{ color: c.textMuted }}
                >
                  <span>{language === 'en' ? 'TOOLS' : 'கருவிகள்'}</span>
                  {toolsExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {toolsExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18 }}
                      className="mt-1 space-y-1.5 overflow-hidden"
                    >
                      {toolsItems.map((item, idx) => {
                        const Icon = item.icon;
                        const active = activeSection === item.id;
                        return (
                          <motion.button
                            key={item.id}
                            type="button"
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleNav(item.id)}
                            className="w-full min-h-[46px] px-2.5 rounded-2xl flex items-center gap-3 text-left border-2 kid-btn-press"
                            style={{
                              backgroundColor: active ? c.heroBg : c.surface,
                              borderColor: active ? c.goldBright : 'transparent',
                              color: active ? '#FFFFFF' : c.textPrimary,
                            }}
                          >
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                                active ? 'animate-sigaram-gallop' : 'animate-sigaram-wobble'
                              }`}
                              style={{
                                backgroundColor: active ? c.primary : item.tileBg,
                                color: active ? c.primaryText : item.tileColor,
                                animationDelay: `${idx * 0.2}s`,
                              }}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <span
                              className="font-display text-sm font-bold whitespace-nowrap truncate"
                              style={{
                                color: active ? c.goldBright : c.textPrimary,
                              }}
                            >
                              {language === 'en' ? item.label : item.labelTa}
                            </span>
                          </motion.button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer Sign Out */}
            <div className="p-3 border-t-2" style={{ borderColor: c.surfaceSubtle }}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSignOut();
                }}
                className="w-full min-h-[46px] px-3 rounded-2xl border-2 border-b-[4px] flex items-center justify-center gap-2 text-xs font-bold kid-btn-press"
                style={{
                  backgroundColor: c.coralSoft,
                  borderColor: c.coralBorder,
                  color: c.coralInk,
                }}
              >
                <LogOut className="w-4 h-4" />
                <span>{language === 'en' ? 'Sign Out' : 'வெளியேறு'}</span>
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
