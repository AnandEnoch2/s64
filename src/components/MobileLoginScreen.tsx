import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Coins,
  Eye,
  EyeOff,
  Gamepad2,
  Globe,
  KeyRound,
  Mail,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BLUE_GOLD_WHITE_PALETTE,
  COPY,
  DEMO_CREDENTIALS,
  Language,
  MobileSheetMode,
} from '../data/palettes';
import { MiniChessBanner } from './SigaramLogo';
import { MobileDashboard } from './MobileDashboard';
import {
  FloatingChessSky,
  playGameSound,
  ScrollProgressBar,
  ScrollRevealCard,
} from './GameMotion';

interface MobileLoginScreenProps {
  language: Language;
  onToggleLanguage: () => void;
}

export const MobileLoginScreen: React.FC<MobileLoginScreenProps> = ({
  language,
  onToggleLanguage,
}) => {
  const c = BLUE_GOLD_WHITE_PALETTE;
  const t = COPY[language];
  const mainRef = useRef<HTMLElement>(null);

  const [activeSheet, setActiveSheet] = useState<MobileSheetMode>('none');
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [signedInUser, setSignedInUser] = useState<string>(DEMO_CREDENTIALS.displayName);
  const [signedInEmail, setSignedInEmail] = useState<string>(DEMO_CREDENTIALS.email);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'identifier' | 'password' | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Forgot password sheet state
  const [resetInput, setResetInput] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Mobile OTP sheet state
  const [phoneInput, setPhoneInput] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);

  // Assessment sheet state
  const [studentName, setStudentName] = useState('');
  const [skillLevel, setSkillLevel] = useState<'beginner' | 'intermediate' | 'tournament'>(
    'intermediate'
  );
  const [assessmentReady, setAssessmentReady] = useState(false);

  const showNotice = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUser = identifier.trim().toLowerCase();
    const trimmedPass = password.trim();

    if (!trimmedUser) {
      setFormError(t.validationEmptyEmail);
      return;
    }
    if (!trimmedPass) {
      setFormError(t.validationEmptyPassword);
      return;
    }

    const validUser =
      trimmedUser === DEMO_CREDENTIALS.email ||
      trimmedUser === DEMO_CREDENTIALS.username;
    const validPassword = trimmedPass === DEMO_CREDENTIALS.password;

    if (!validUser || !validPassword) {
      setFormError(t.validationInvalidCredentials);
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    playGameSound('win');
    setTimeout(() => {
      setIsSubmitting(false);
      setSignedInUser(DEMO_CREDENTIALS.displayName);
      setSignedInEmail(DEMO_CREDENTIALS.email);
      setIsSignedIn(true);
    }, 240);
  };

  const handleFillDemo = () => {
    playGameSound('coin');
    setIdentifier(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setFormError(null);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetInput.trim()) return;
    setResetSent(true);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpRequested) {
      const digits = phoneInput.replace(/\D/g, '');
      if (digits.length < 10) {
        setOtpError(
          language === 'en'
            ? 'Enter a valid 10-digit mobile number.'
            : 'சரியான 10-இலக்க மொபைல் எண்ணை உள்ளிடவும்.'
        );
        return;
      }
      setOtpError(null);
      setOtpRequested(true);
      return;
    }
    if (otpCode.trim().length < 4) {
      setOtpError(
        language === 'en'
          ? 'Enter the verification code sent to your phone.'
          : 'உங்கள் தொலைபேசிக்கு வந்த குறியீட்டை உள்ளிடவும்.'
      );
      return;
    }
    setOtpError(null);
    setActiveSheet('none');
    setOtpRequested(false);
    setOtpCode('');
    setSignedInUser(DEMO_CREDENTIALS.displayName);
    setSignedInEmail(`+91 ${phoneInput.slice(-10)}`);
    setIsSignedIn(true);
  };

  const handleAssessmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAssessmentReady(true);
  };

  const closeSheet = () => {
    setActiveSheet('none');
    setResetSent(false);
    setOtpRequested(false);
    setOtpError(null);
    setAssessmentReady(false);
  };

  if (isSignedIn) {
    return (
      <MobileDashboard
        userName={signedInUser}
        userEmail={signedInEmail}
        language={language}
        onToggleLanguage={onToggleLanguage}
        onSignOut={() => {
          setIsSignedIn(false);
          setPassword('');
        }}
      />
    );
  }

  return (
    <div
      className="relative flex flex-col w-full h-full overflow-hidden"
      style={{
        background: `linear-gradient(180deg, #050D24 0%, ${c.canvas} 46%, #0D1E4D 100%)`,
        color: c.textPrimary,
      }}
    >
      {/* Floating Animated Chess Pieces &ambient glow */}
      <FloatingChessSky />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-24 w-52 h-72 rounded-full blur-3xl animate-sigaram-glow"
        style={{ backgroundColor: 'rgba(56, 189, 248, 0.18)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-44 w-52 h-72 rounded-full blur-3xl animate-sigaram-glow"
        style={{ backgroundColor: 'rgba(246, 185, 42, 0.18)', animationDelay: '1.6s' }}
      />

      {/* Executive Dark Royal Blue & Gold Top App Bar (54px) */}
      <header
        className="sticky top-0 z-20 flex items-center justify-between px-3 h-[54px] shrink-0 border-b-2 backdrop-blur-md shadow-xs"
        style={{
          background: `linear-gradient(90deg, #081538 0%, ${c.heroBg} 60%, #173B94 100%)`,
          borderColor: c.primary,
        }}
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.9, rotate: -8 }}
          onClick={() => showNotice(t.homePreviewToast)}
          aria-label={t.backHome}
          className="min-w-[44px] min-h-[40px] flex items-center justify-center rounded-2xl border kid-btn-press"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'rgba(255, 212, 77, 0.35)',
            color: '#FFFFFF',
          }}
        >
          <ArrowLeft className="w-4 h-4" />
        </motion.button>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <img
            src="/sigaram-icon-round.png"
            alt="Sigaram 64"
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-full object-cover border animate-sigaram-hop shrink-0"
            style={{ borderColor: c.goldBright }}
          />
          <span className="font-display text-base font-extrabold tracking-tight text-white">
            SIGARAM <span style={{ color: c.goldBright }}>64</span>
          </span>
          <Coins className="w-3.5 h-3.5 shrink-0 animate-sigaram-coin" style={{ color: c.goldBright }} />
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={onToggleLanguage}
          className="min-h-[38px] px-3 flex items-center gap-1.5 rounded-2xl text-xs font-bold whitespace-nowrap shrink-0 border kid-btn-press"
          style={{
            background: `linear-gradient(135deg, ${c.goldBright} 0%, ${c.primary} 100%)`,
            borderColor: '#FCE38A',
            color: '#0D2154',
          }}
        >
          <Globe className="w-3.5 h-3.5 animate-sigaram-wobble" style={{ color: '#0D2154' }} />
          <span>{t.langSwitchLabel}</span>
        </motion.button>
      </header>

      <ScrollProgressBar containerRef={mainRef} />

      {/* Scrollable Mobile Content Area */}
      <main ref={mainRef} className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-24 flex flex-col justify-between">
        <div className="space-y-3.5">
          {/* Official Sigaram 64 Logo on Animated Royal Blue & Gold Chessboard */}
          <MiniChessBanner platformTitle={t.platformTitle} />

          {/* Headline & Clean Unboxed Proof Line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, type: 'spring', stiffness: 300, damping: 24 }}
            className="space-y-1 px-0.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 animate-sigaram-hop"
                  style={{
                    backgroundColor: c.accentSoft,
                    borderColor: c.goldBorder,
                    color: c.goldBright,
                  }}
                >
                  <Rocket className="w-4 h-4" />
                </span>
                <h1
                  className="font-display text-xl sm:text-2xl font-bold tracking-tight leading-tight text-balance truncate"
                  style={{ color: c.textPrimary }}
                >
                  {t.signInTitle}
                </h1>
              </div>
              <ShieldCheck
                className="w-5 h-5 shrink-0 animate-sigaram-twinkle"
                style={{ color: c.goldBright }}
                aria-hidden="true"
              />
            </div>
            <p
              className="text-xs font-semibold font-mono-tabular"
              style={{ color: c.textSecondary }}
            >
              {t.proofLine}
            </p>
          </motion.div>

          {/* Elevated Dark Blue Card with Parallel Sky Blue & Gold Top Edge */}
          <ScrollRevealCard delay={0.05}>
            <motion.form
              animate={formError ? { x: [-5, 5, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.32 }}
              onSubmit={handleLoginSubmit}
              noValidate
              className="relative overflow-hidden rounded-[26px] border-2 p-4 space-y-3.5"
              style={{
                backgroundColor: c.surface,
                borderColor: c.border,
                boxShadow: '0 18px 36px -14px rgba(3, 10, 32, 0.72)',
              }}
            >
              {/* Parallel Blue & Gold Split Accent Strip */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[4px] grid grid-cols-2"
              >
                <div style={{ background: `linear-gradient(90deg, ${c.sky}, #2563EB)` }} />
                <div style={{ background: `linear-gradient(90deg, ${c.primary}, ${c.goldBright})` }} />
              </div>

              {/* Email / Username */}
              <div className="space-y-1.5 pt-0.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="sigaram-identifier"
                    className="flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: c.textPrimary }}
                  >
                    <Mail className="w-3.5 h-3.5 animate-sigaram-wobble" style={{ color: c.blueAccent }} />
                    <span>{t.emailLabel}</span>
                  </label>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={handleFillDemo}
                    className="px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap kid-btn-press border inline-flex items-center gap-1"
                    style={{
                      backgroundColor: c.accentSoft,
                      borderColor: c.goldBorder,
                      color: c.goldBright,
                    }}
                  >
                    <Coins className="w-3 h-3 animate-sigaram-coin" />
                    <span>{language === 'en' ? 'Use John Demo' : 'டெமோ நிரப்பு'}</span>
                  </motion.button>
                </div>
              <input
                id="sigaram-identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onFocus={() => setFocusedField('identifier')}
                onBlur={() => setFocusedField((prev) => (prev === 'identifier' ? null : prev))}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder={t.emailPlaceholder}
                className="w-full min-h-[48px] px-3.5 rounded-2xl border-2 text-base font-medium transition-all focus:outline-none placeholder:text-[#7E99D4]"
                style={{
                  backgroundColor: focusedField === 'identifier' ? '#0B183B' : c.canvas,
                  borderColor:
                    formError && !identifier.trim()
                      ? c.error
                      : focusedField === 'identifier'
                      ? c.sky
                      : c.border,
                  boxShadow:
                    focusedField === 'identifier'
                      ? '0 0 0 3px rgba(56, 189, 248, 0.24)'
                      : 'none',
                  color: c.textPrimary,
                }}
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="sigaram-password"
                  className="flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: c.textPrimary }}
                >
                  <KeyRound className="w-3.5 h-3.5" style={{ color: c.goldBright }} />
                  <span>{t.passwordLabel}</span>
                </label>
                <button
                  type="button"
                  onClick={() => setActiveSheet('forgot')}
                  className="text-xs font-bold py-1 px-1.5 rounded-xl transition-opacity hover:opacity-75 whitespace-nowrap"
                  style={{ color: c.blueAccent }}
                >
                  {t.forgotPassword}
                </button>
              </div>
              <div className="relative flex items-center">
                <input
                  id="sigaram-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField((prev) => (prev === 'password' ? null : prev))}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder={t.passwordPlaceholder}
                  className="w-full min-h-[48px] pl-3.5 pr-12 rounded-2xl border-2 text-base font-medium transition-all focus:outline-none placeholder:text-[#7E99D4]"
                  style={{
                    backgroundColor: focusedField === 'password' ? '#0B183B' : c.canvas,
                    borderColor:
                      formError && !password.trim()
                        ? c.error
                        : focusedField === 'password'
                        ? c.goldBright
                        : c.border,
                    boxShadow:
                      focusedField === 'password'
                        ? '0 0 0 3px rgba(255, 212, 77, 0.22)'
                        : 'none',
                    color: c.textPrimary,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-colors"
                  style={{ color: c.blueAccent }}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Accessible Validation Feedback */}
            <AnimatePresence>
              {formError && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4 }}
                  role="alert"
                  className="flex items-start gap-2 rounded-2xl border-2 px-3 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: c.errorBg,
                    borderColor: 'rgba(252, 165, 165, 0.45)',
                    color: c.error,
                  }}
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </motion.div>
              )}
            </AnimatePresence>

              {/* Primary Metallic Gold CTA with animated diagonal sheen */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                className="relative overflow-hidden w-full min-h-[52px] rounded-2xl border-b-[4px] font-display font-extrabold text-base tracking-tight flex items-center justify-center gap-2 kid-btn-press disabled:opacity-70"
                style={{
                  background: `linear-gradient(135deg, ${c.goldBright} 0%, ${c.primary} 55%, ${c.primaryHover} 100%)`,
                  borderColor: c.primaryBorder,
                  color: c.primaryText,
                  boxShadow: '0 8px 20px -6px rgba(199, 138, 7, 0.45)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-sigaram-shimmer"
                />
                <span className="text-base animate-sigaram-gallop" aria-hidden="true">♘</span>
                <span>{isSubmitting ? t.signingIn : t.loginButton}</span>
                <Trophy className="w-4 h-4 animate-sigaram-coin" />
              </motion.button>
            </motion.form>
          </ScrollRevealCard>
        </div>

        {/* Natural Thumb Zone: Parallel Royal Blue OTP & Gold-Trimmed Assessment */}
        <ScrollRevealCard delay={0.08} className="pt-4 space-y-2.5">
          <div className="flex items-center gap-3">
            <div
              className="h-[2px] flex-1 rounded-full"
              style={{ background: `linear-gradient(90deg, transparent, ${c.border})` }}
            />
            <span
              className="text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1"
              style={{ color: c.textMuted }}
            >
              <Star className="w-3 h-3 animate-sigaram-twinkle" style={{ color: c.goldBright }} />
              {t.orDivider}
            </span>
            <div
              className="h-[2px] flex-1 rounded-full"
              style={{ background: `linear-gradient(90deg, ${c.border}, transparent)` }}
            />
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setActiveSheet('otp')}
            className="w-full min-h-[50px] rounded-2xl border-2 border-b-[4px] font-display font-bold text-sm flex items-center justify-center gap-2 kid-btn-press shadow-xs"
            style={{
              background: `linear-gradient(135deg, ${c.heroBg} 0%, ${c.heroBoardDark} 100%)`,
              borderColor: c.border,
              color: '#FFFFFF',
            }}
          >
            <Smartphone className="w-4 h-4 animate-sigaram-wobble" style={{ color: c.goldBright }} />
            <span className="whitespace-nowrap">{t.otpButton}</span>
          </motion.button>

          <div className="flex flex-col items-center gap-1 pt-0.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveSheet('assessment')}
              className="min-h-[44px] w-full px-4 flex items-center justify-center gap-1.5 text-xs font-bold rounded-2xl border-2 kid-btn-press"
              style={{
                backgroundColor: c.surface,
                borderColor: c.goldBorder,
                color: c.textPrimary,
              }}
            >
              <Gamepad2 className="w-4 h-4 shrink-0 animate-sigaram-hop" style={{ color: c.goldBright }} />
              <span>{t.newHere}</span>
              <span className="underline underline-offset-2" style={{ color: c.goldBright }}>
                {t.startAssessment}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => showNotice(t.homePreviewToast)}
              className="min-h-[40px] px-3 flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-80"
              style={{ color: c.textMuted }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.backHome}</span>
            </button>
          </div>
        </ScrollRevealCard>
      </main>

      {/* Subtle Toast Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-5 left-4 right-4 z-30 rounded-2xl px-4 py-3 text-xs font-bold shadow-lg border-2"
            style={{
              backgroundColor: c.heroBg,
              color: c.heroText,
              borderColor: c.goldBright,
            }}
          >
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Sheet Drawer */}
      <AnimatePresence>
        {activeSheet !== 'none' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-0 z-40 flex items-end bg-[#040B20]/70 backdrop-blur-[3px]"
            onClick={closeSheet}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-[28px] border-t-2 px-5 pt-3 pb-6 max-h-[85%] overflow-y-auto"
              style={{
                backgroundColor: c.surface,
                borderColor: c.goldBright,
                color: c.textPrimary,
              }}
            >
              <div
                className="w-12 h-1.5 rounded-full mx-auto mb-3 opacity-50"
                style={{ backgroundColor: c.blueAccent }}
              />

              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-lg font-bold" style={{ color: c.goldBright }}>
                  {activeSheet === 'forgot' && t.forgotTitle}
                  {activeSheet === 'otp' && t.otpTitle}
                  {activeSheet === 'assessment' && t.assessmentTitle}
                </h2>
                <button
                  type="button"
                  onClick={closeSheet}
                  aria-label={t.close}
                  className="min-w-[42px] min-h-[42px] -mr-1 flex items-center justify-center rounded-2xl border kid-btn-press"
                  style={{ backgroundColor: c.surfaceSubtle, borderColor: c.border, color: c.blueAccent }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {activeSheet === 'forgot' && (
                <div className="space-y-4">
                  {resetSent ? (
                    <div
                      className="rounded-2xl p-4 space-y-2 border-2"
                      style={{ backgroundColor: c.accentSoft, borderColor: c.primary }}
                    >
                      <div
                        className="flex items-center gap-2 font-bold text-sm"
                        style={{ color: c.goldInk }}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t.resetSentTitle}</span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                        {t.resetSentDesc}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleForgotSubmit} className="space-y-4">
                      <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                        {t.forgotDesc}
                      </p>
                      <input
                        type="text"
                        required
                        value={resetInput}
                        onChange={(e) => setResetInput(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full min-h-[48px] px-3.5 rounded-2xl border-2 text-base"
                        style={{
                          backgroundColor: c.canvas,
                          borderColor: c.border,
                          color: c.textPrimary,
                        }}
                      />
                      <button
                        type="submit"
                        className="w-full min-h-[50px] rounded-2xl border-b-[4px] font-display font-bold text-sm kid-btn-press"
                        style={{
                          background: `linear-gradient(135deg, ${c.goldBright} 0%, ${c.primary} 100%)`,
                          borderColor: c.primaryBorder,
                          color: c.primaryText,
                        }}
                      >
                        {t.sendReset}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {activeSheet === 'otp' && (
                <form onSubmit={handleOtpSubmit} className="space-y-4">
                  <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                    {t.otpDesc}
                  </p>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold" style={{ color: c.textPrimary }}>
                      {t.phoneLabel}
                    </label>
                    <div className="flex items-center gap-2">
                      <span
                        className="min-h-[48px] px-3.5 rounded-2xl border-2 flex items-center text-sm font-mono-tabular font-bold"
                        style={{
                          backgroundColor: c.surfaceSubtle,
                          borderColor: c.border,
                          color: c.goldBright,
                        }}
                      >
                        +91
                      </span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={phoneInput}
                        onChange={(e) => {
                          setPhoneInput(e.target.value);
                          setOtpError(null);
                        }}
                        placeholder="98765 43210"
                        className="flex-1 min-h-[48px] px-3.5 rounded-2xl border-2 text-base font-mono-tabular"
                        style={{
                          backgroundColor: c.canvas,
                          borderColor: c.border,
                          color: c.textPrimary,
                        }}
                      />
                    </div>
                  </div>

                  {otpRequested && (
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold" style={{ color: c.textPrimary }}>
                        {t.otpCodeLabel}
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otpCode}
                        onChange={(e) => {
                          setOtpCode(e.target.value);
                          setOtpError(null);
                        }}
                        placeholder="482910"
                        className="w-full min-h-[48px] px-3.5 rounded-2xl border-2 text-base font-mono-tabular tracking-widest"
                        style={{
                          backgroundColor: c.canvas,
                          borderColor: c.border,
                          color: c.textPrimary,
                        }}
                      />
                    </div>
                  )}

                  {otpError && (
                    <div
                      className="flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold border"
                      style={{ backgroundColor: c.errorBg, borderColor: 'rgba(252, 165, 165, 0.45)', color: c.error }}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{otpError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[50px] rounded-2xl border-b-[4px] font-display font-bold text-sm kid-btn-press"
                    style={{
                      background: `linear-gradient(135deg, ${c.goldBright} 0%, ${c.primary} 100%)`,
                      borderColor: c.primaryBorder,
                      color: c.primaryText,
                    }}
                  >
                    {otpRequested ? t.verifyOtp : t.sendOtp}
                  </button>
                </form>
              )}

              {activeSheet === 'assessment' && (
                <div className="space-y-4">
                  {assessmentReady ? (
                    <div
                      className="rounded-2xl p-4 space-y-2 border-2"
                      style={{ backgroundColor: c.accentSoft, borderColor: c.primary }}
                    >
                      <div
                        className="flex items-center gap-2 font-bold text-sm"
                        style={{ color: c.goldInk }}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t.assessmentStartedTitle}</span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                        {t.assessmentStartedDesc}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleAssessmentSubmit} className="space-y-3.5">
                      <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                        {t.assessmentDesc}
                      </p>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold" style={{ color: c.textPrimary }}>
                          {t.studentNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder={t.studentNamePlaceholder}
                          className="w-full min-h-[48px] px-3.5 rounded-2xl border-2 text-base"
                          style={{
                            backgroundColor: c.canvas,
                            borderColor: c.border,
                            color: c.textPrimary,
                          }}
                        />
                      </div>

                      <div className="space-y-2">
                        {(
                          [
                            {
                              id: 'beginner',
                              title: t.levelBeginner,
                              sub: t.levelBeginnerSub,
                              tint: c.surfaceSubtle,
                              border: c.blueAccent,
                            },
                            {
                              id: 'intermediate',
                              title: t.levelIntermediate,
                              sub: t.levelIntermediateSub,
                              tint: c.accentSoft,
                              border: c.primary,
                            },
                            {
                              id: 'tournament',
                              title: t.levelTournament,
                              sub: t.levelTournamentSub,
                              tint: c.berrySoft,
                              border: c.berry,
                            },
                          ] as const
                        ).map((tier) => {
                          const selected = skillLevel === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setSkillLevel(tier.id)}
                              className="w-full text-left rounded-2xl border-2 p-3 transition-colors kid-btn-press"
                              style={{
                                backgroundColor: selected ? tier.tint : c.canvas,
                                borderColor: selected ? tier.border : c.border,
                              }}
                            >
                              <div className="text-xs font-bold" style={{ color: c.textPrimary }}>
                                {tier.title}
                              </div>
                              <div className="text-[11px] mt-0.5" style={{ color: c.textSecondary }}>
                                {tier.sub}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="submit"
                        className="w-full min-h-[50px] rounded-2xl border-b-[4px] font-display font-bold text-sm kid-btn-press"
                        style={{
                          background: `linear-gradient(135deg, ${c.goldBright} 0%, ${c.primary} 100%)`,
                          borderColor: c.primaryBorder,
                          color: c.primaryText,
                        }}
                      >
                        {t.beginAssessment}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
