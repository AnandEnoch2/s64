import React, { useState } from 'react';
import { Send, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BLUE_GOLD_WHITE_PALETTE,
  Language,
  NavSectionId,
} from '../data/palettes';

export type AiContextPage = 'login' | NavSectionId;

interface SigaramAiFabProps {
  contextPage: AiContextPage;
  language: Language;
  /** Offset from bottom so it clears the bottom tab bar on dashboard screens */
  aboveBottomNav?: boolean;
  onQuickNavigate?: (section: NavSectionId) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

const CONTEXT_TIPS: Record<AiContextPage, { en: string; ta: string; prompts: string[] }> = {
  login: {
    en: 'Hi! I am Mantri, your Sigaram64 AI Chess Coach. Sign in with your student credentials or tap Mobile OTP to enter your dashboard!',
    ta: 'வணக்கம்! நான் மந்திரி, உங்கள் சிகரம்64 AI சதுரங்க பயிற்சியாளர். உங்கள் கணக்கில் உள்நுழையவும்!',
    prompts: ['How do I sign in?', 'What is Free Assessment?'],
  },
  home: {
    en: 'Welcome back, john! You are 78% to Level 2 — win 2 more games against the computer to unlock the final gate!',
    ta: 'நல்வரவு, john! நிலை 2-ஐ அடைய இன்னும் 2 AI வெற்றிகள் மட்டுமே தேவை.',
    prompts: ['How to reach Level 2?', 'Resume Opera Mate · 10'],
  },
  play: {
    en: 'Ready to spar! Choose Apprentice Bot (575 ELO) for your Level 2 win gate, and control the center on move 1 with e4 or d4.',
    ta: 'ஆடத் தயாரா! நிலை 2 வெற்றிக்காக Apprentice Bot-ஐத் தேர்ந்தெடுக்கவும்.',
    prompts: ['Best opening against Bot?', 'Give me a middlegame tip'],
  },
  tournaments: {
    en: 'Check Finished and Upcoming tournaments! Warm up with 3 quick puzzles before joining your next school arena.',
    ta: 'போட்டிகள் பகுதியில் உங்கள் பள்ளிப் போட்டிகளைப் பார்க்கலாம்.',
    prompts: ['How do Swiss rounds work?', 'Pre-game warm-up plan'],
  },
  puzzles: {
    en: 'Look closely at h8! Your f8 Rook and d4 Bishop form a super battery — slide the Rook to h8 for checkmate!',
    ta: 'h8 கட்டத்தைக் கவனிக்கவும்! f8 யானையும் d4 மந்திரியும் இணைந்து செக்மேட் செய்ய முடியும்.',
    prompts: ['Give me a puzzle hint', 'Why is 2. Rh8# checkmate?'],
  },
  learn: {
    en: 'Consistency beats memorization: complete one fun opening line and one endgame lesson each day!',
    ta: 'தினமும் ஒரு தொடக்கப் பாடம் மற்றும் ஒரு இறுதி ஆட்டப் பயிற்சியை முடியுங்கள்.',
    prompts: ['What should I study next?', 'Explain opposition'],
  },
  'games-library': {
    en: 'Study Paul Morphy’s 1857 Opera Game to see rapid piece development and sacrifice on b5.',
    ta: 'பால் மார்ஃபியின் 1857 ஓபரா ஆட்டத்தை PGN-ல் ஆய்வு செய்யுங்கள்.',
    prompts: ['Why is Opera Game famous?', 'Explain Fischer vs Spassky'],
  },
  'endgame-lab': {
    en: 'In King & Pawn endgames, bring your King toward the center and guard the key squares ahead of your pawn!',
    ta: 'அரசன் & சிப்பாய் இறுதி ஆட்டத்தில் அரசனை மையத்தை நோக்கி நகர்த்தவும்.',
    prompts: ['What is the square rule?', 'How do I win King + Pawn?'],
  },
  'opening-trainer': {
    en: 'Follow the 3 Golden Opening Rules: control the center, develop knights before bishops, and castle early!',
    ta: 'தொடக்க விதிகள்: மையத்தைக் கட்டுப்படுத்து, குதிரைகளை நகர்த்து, சீக்கிரம் கேசில் செய்.',
    prompts: ['Italian Game plan?', 'How to defend Ruy Lopez?'],
  },
  'mate-drills': {
    en: 'Look at f7! Move your White Knight from g5 to f7 for a winning royal fork!',
    ta: 'g5 வெள்ளை குதிரையை f7-க்கு நகர்த்தினால் இரட்டைத் தாக்குதல் கிடைக்கும்.',
    prompts: ['Hint for Opera Mate · 10', 'How to spot mating nets?'],
  },
  'pgn-viewer': {
    en: 'Step through your opening moves in PGN Viewer and spot the coolest tactical moments!',
    ta: 'PGN பார்வையாளரில் உங்கள் தொடக்க நகர்வுகளைச் சரிபார்க்கவும்.',
    prompts: ['How to read PGN notation?', 'Analyze my last game'],
  },
};

function generateAiReply(query: string, contextPage: AiContextPage, language: Language): string {
  const q = query.toLowerCase();
  if (q.includes('sign in') || q.includes('login') || q.includes('password')) {
    return language === 'en'
      ? 'Use john@sigaram64.com and password 12345678 (or tap "Use John Demo") to open your Sigaram64 dashboard!'
      : 'john@sigaram64.com மற்றும் கடவுச்சொல் 12345678 பயன்படுத்தி உள்நுழையலாம்.';
  }
  if (q.includes('assessment')) {
    return language === 'en'
      ? 'Free Assessment runs a quick 5-move diagnostic to calibrate your starting AI Rating and training plan.'
      : 'இலவச மதிப்பீடு உங்கள் சதுரங்கத் திறனை அளவிட்டு பயிற்சித் திட்டத்தை அமைக்கும்.';
  }
  if (q.includes('level 2') || q.includes('gate')) {
    return language === 'en'
      ? 'You already completed Puzzles (15/15) and Level XP (600/600). Win 2 more computer matches in Play to unlock Level 2!'
      : 'புதிர்கள் (15/15) மற்றும் XP (600/600) முடிந்துவிட்டன. Play பகுதியில் மேலும் 2 வெற்றிகள் பெற்றால் நிலை 2 திறக்கும்!';
  }
  if (q.includes('rh8') || q.includes('h8')) {
    return language === 'en'
      ? 'Play 2. Rh8#! The d4 Bishop defends h8 while cutting off g7, and Black’s King on h7 has zero escape squares.'
      : '2. Rh8# விளையாடுங்கள்! d4 மந்திரி h8 யானையைப் பாதுகாப்பதால் இது உடனடி செக்மேட்.';
  }
  if (q.includes('hint') || q.includes('f7') || q.includes('puzzle') || q.includes('opera')) {
    return language === 'en'
      ? contextPage === 'puzzles'
        ? 'Tap your White Rook on f8 and move it to h8! The Bishop on d4 keeps it completely safe.'
        : 'Tap the White Knight on g5 and move it to f7 (Nxf7!) to fork the Black Queen and Rook.'
      : 'வெள்ளை காயின் நகர்வைத் தட்டிச் சரியான செக் அல்லது தாக்குதலை விளையாடுங்கள்.';
  }
  if (q.includes('opening') || q.includes('italian') || q.includes('lopez')) {
    return language === 'en'
      ? 'Start with 1. e4 e5 2. Nf3 Nc6 3. Bc4 to target the vulnerable f7 square while preparing to castle.'
      : '1. e4 e5 2. Nf3 Nc6 3. Bc4 எனத் தொடங்குவது f7 கட்டத்தைக் குறிவைக்கச் சிறந்தது.';
  }
  if (q.includes('pgn')) {
    return language === 'en'
      ? 'In PGN: K=King, Q=Queen, R=Rook, B=Bishop, N=Knight, O-O=Kingside castle. Tap any game to practice its opening.'
      : 'PGN குறியீட்டில் K=அரசன், Q=ராணி, R=யானை, B=மந்திரி, N=குதிரை.';
  }
  return CONTEXT_TIPS[contextPage][language];
}

const AI_ICON_DEFAULT = '/assets/aistudio/ai_mascot_hover.png';
const AI_ICON_HOVER = '/assets/aistudio/ai_mascot_default.png';

export const SigaramAiFab: React.FC<SigaramAiFabProps> = ({
  contextPage,
  language,
  aboveBottomNav = false,
  onQuickNavigate,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;
  const [open, setOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const tip = CONTEXT_TIPS[contextPage];

  const handleOpen = () => {
    setMessages([
      {
        id: 'intro',
        sender: 'ai',
        text: tip[language],
      },
    ]);
    setOpen(true);
  };

  const handleSend = (textToSend?: string) => {
    const clean = (textToSend ?? inputValue).trim();
    if (!clean) return;
    const reply = generateAiReply(clean, contextPage, language);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: clean },
      { id: `a-${Date.now() + 1}`, sender: 'ai', text: reply },
    ]);
    if (!textToSend) setInputValue('');
  };

  return (
    <>
      {/* Standalone Floating Transparent Gold & Black Bishop Cutout (No circle, border, or box) */}
      <motion.button
        type="button"
        onClick={handleOpen}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setIsHovered(true);
        }}
        onPointerLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsHovered(true)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label="Open Sigaram AI Coach"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
        transition={{
          scale: { type: 'spring', stiffness: 340, damping: 22 },
          opacity: { duration: 0.22 },
          y: { repeat: Infinity, duration: 3.1, ease: 'easeInOut' },
        }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className={`absolute right-3 z-30 group cursor-pointer bg-transparent border-0 p-0 shadow-none outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6B92A] ${
          aboveBottomNav ? 'bottom-[72px]' : 'bottom-3.5'
        }`}
        style={{
          width: '36px',
          height: '64px',
        }}
      >
        {imgError ? (
          <span
            className="font-display text-sm font-extrabold"
            style={{ color: c.goldInk }}
          >
            AI
          </span>
        ) : (
          <>
            <img
              src={AI_ICON_DEFAULT}
              alt="Sigaram AI Coach"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`absolute inset-0 w-full h-full object-contain object-bottom select-none pointer-events-none ${
                isHovered ? 'invisible' : 'visible group-hover:invisible'
              }`}
              style={{
                filter: 'drop-shadow(0 8px 14px rgba(10, 26, 68, 0.28))',
              }}
            />
            <img
              src={AI_ICON_HOVER}
              alt="Sigaram AI Coach Hover"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`absolute inset-0 w-full h-full object-contain object-bottom select-none pointer-events-none ${
                isHovered ? 'visible' : 'invisible group-hover:visible'
              }`}
              style={{
                filter: 'drop-shadow(0 10px 16px rgba(10, 26, 68, 0.34))',
              }}
            />
          </>
        )}
      </motion.button>

      {/* Interactive Colorful Kids AI Coach Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-0 z-50 flex items-end bg-[#040B20]/70 backdrop-blur-[3px]"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-[28px] border-t-2 px-4 pt-3 pb-5 flex flex-col max-h-[80%]"
              style={{
                backgroundColor: c.surface,
                borderColor: c.goldBright,
                color: c.textPrimary,
              }}
            >
              <div
                className="w-12 h-1.5 rounded-full mx-auto mb-3 opacity-35 shrink-0"
                style={{ backgroundColor: c.blueAccent }}
              />

              {/* AI Coach Header */}
              <div
                className="flex items-center justify-between pb-3 border-b-2 shrink-0"
                style={{ borderColor: c.surfaceSubtle }}
              >
                <div className="flex items-center gap-2.5">
                  {!imgError ? (
                    <img
                      src={AI_ICON_HOVER}
                      alt="Sigaram AI"
                      referrerPolicy="no-referrer"
                      className="h-10 w-auto object-contain shrink-0 select-none animate-sigaram-float"
                      style={{ filter: 'drop-shadow(0 4px 8px rgba(16, 36, 84, 0.22))' }}
                    />
                  ) : (
                    <span className="text-xs font-bold" style={{ color: c.blueAccent }}>
                      AI
                    </span>
                  )}
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h2 className="font-display text-base font-bold" style={{ color: c.blueAccent }}>
                        Mantri AI Coach
                      </h2>
                      <Sparkles className="w-3.5 h-3.5 animate-sigaram-twinkle" style={{ color: c.goldInk }} />
                    </div>
                    <p className="text-[11px] font-semibold" style={{ color: c.coralInk }}>
                      {language === 'en' ? 'Your Friendly Chess Buddy' : 'உங்கள் சதுரங்க நண்பன்'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Sigaram AI"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-2xl border kid-btn-press"
                  style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border, color: c.blueAccent }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Conversation Thread */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-3 space-y-2.5">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className="max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs font-medium leading-relaxed border-2"
                      style={
                        msg.sender === 'user'
                          ? {
                              backgroundColor: '#1D4ED8',
                              borderColor: c.sky,
                              color: '#FFFFFF',
                            }
                          : {
                              backgroundColor: c.skySoft,
                              borderColor: c.skyBorder,
                              color: c.textPrimary,
                            }
                      }
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}

                {/* Context Prompt Suggestions */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {tip.prompts.map((promptText, idx) => {
                    const useMint = idx % 2 === 0;
                    return (
                      <button
                        key={promptText}
                        type="button"
                        onClick={() => {
                          if (
                            promptText === 'Resume Opera Mate · 10' &&
                            onQuickNavigate
                          ) {
                            setOpen(false);
                            onQuickNavigate('mate-drills');
                          } else {
                            handleSend(promptText);
                          }
                        }}
                        className="px-3 py-2 rounded-2xl border-2 text-[11px] font-bold kid-btn-press"
                        style={{
                          backgroundColor: useMint ? c.mintSoft : c.accentSoft,
                          borderColor: useMint ? c.mintBorder : c.goldBorder,
                          color: useMint ? c.mintInk : c.goldInk,
                        }}
                      >
                        {promptText}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2 pt-2.5 border-t-2 shrink-0"
                style={{ borderColor: c.surfaceSubtle }}
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    language === 'en'
                      ? 'Ask Mantri AI a chess question...'
                      : 'மந்திரி AI-யிடம் கேளுங்கள்...'
                  }
                  className="flex-1 min-h-[46px] px-3.5 rounded-2xl border-2 text-sm font-medium"
                  style={{
                    backgroundColor: c.canvas,
                    borderColor: c.border,
                    color: c.textPrimary,
                  }}
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="min-w-[46px] min-h-[46px] rounded-2xl border-b-[4px] flex items-center justify-center kid-btn-press"
                  style={{
                    backgroundColor: c.primary,
                    borderColor: c.primaryBorder,
                    color: c.primaryText,
                  }}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
