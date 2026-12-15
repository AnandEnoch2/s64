import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { BLUE_GOLD_WHITE_PALETTE, Language } from './data/palettes';
import { MobileLoginScreen } from './components/MobileLoginScreen';
import { SplashIntroScreen } from './components/SplashIntroScreen';
import { TapReactionLayer } from './components/GameMotion';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [showSplash, setShowSplash] = useState(true);
  const c = BLUE_GOLD_WHITE_PALETTE;

  return (
    <div
      className="min-h-screen w-full flex flex-col sm:items-center sm:justify-center sm:p-6"
      style={{
        background:
          'radial-gradient(circle at 18% 20%, rgba(56, 189, 248, 0.2), transparent 44%), radial-gradient(circle at 82% 78%, rgba(246, 185, 42, 0.18), transparent 46%), #040B20',
        color: c.textPrimary,
      }}
    >
      {/* Mobile View: Full-bleed on phones (< 640px), centered mobile app viewport on larger screens */}
      <div
        className="w-full h-dvh sm:h-[min(780px,calc(100vh-3rem))] sm:w-[392px] sm:min-h-[640px] sm:rounded-[38px] sm:border-[6px] overflow-hidden sm:shadow-2xl"
        style={{
          backgroundColor: c.canvas,
          borderColor: c.border,
          boxShadow: '0 24px 60px -12px rgba(2, 6, 23, 0.85), 0 0 0 1px rgba(255, 212, 77, 0.22)',
        }}
      >
        <TapReactionLayer>
          <AnimatePresence mode="wait">
            {showSplash ? (
              <SplashIntroScreen
                key="splash"
                language={language}
                onComplete={() => setShowSplash(false)}
              />
            ) : (
              <MobileLoginScreen
                key="login"
                language={language}
                onToggleLanguage={() =>
                  setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'))
                }
              />
            )}
          </AnimatePresence>
        </TapReactionLayer>
      </div>
    </div>
  );
}
