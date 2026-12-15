export type Language = 'en' | 'ta';

export type MobileSheetMode = 'none' | 'forgot' | 'assessment' | 'otp';

export type NavSectionId =
  | 'home'
  | 'play'
  | 'tournaments'
  | 'puzzles'
  | 'learn'
  | 'games-library'
  | 'endgame-lab'
  | 'opening-trainer'
  | 'mate-drills'
  | 'pgn-viewer';

export const DEMO_CREDENTIALS = {
  email: 'john@sigaram64.com',
  username: 'john',
  password: '12345678',
  displayName: 'john',
} as const;

export interface BlueGoldWhitePalette {
  canvas: string;
  surface: string;
  surfaceSubtle: string;
  border: string;
  heroBg: string;
  heroBoardDark: string;
  heroText: string;
  heroSubtext: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primaryHover: string;
  primaryBorder: string;
  primaryText: string;
  blueAccent: string;
  goldBright: string;
  goldInk: string;
  accentSoft: string;
  error: string;
  errorBg: string;
  success: string;
  successText: string;
  successBg: string;
  // Joyful kid-friendly colorful accents (dark-blue calibrated)
  mint: string;
  mintSoft: string;
  mintBorder: string;
  mintInk: string;
  sky: string;
  skySoft: string;
  skyBorder: string;
  skyInk: string;
  coral: string;
  coralSoft: string;
  coralBorder: string;
  coralInk: string;
  berry: string;
  berrySoft: string;
  berryBorder: string;
  berryInk: string;
  goldBorder: string;
}

export const BLUE_GOLD_WHITE_PALETTE: BlueGoldWhitePalette = {
  canvas: '#081331',
  surface: '#0F204D',
  surfaceSubtle: '#172E6B',
  border: '#24438F',
  heroBg: '#122B6E',
  heroBoardDark: '#1C44A6',
  heroText: '#FFFFFF',
  heroSubtext: '#CFE0FF',
  textPrimary: '#FFFFFF',
  textSecondary: '#C3D5FA',
  textMuted: '#8CA6DE',
  primary: '#F6B92A',
  primaryHover: '#FFD44D',
  primaryBorder: '#B87D04',
  primaryText: '#081331',
  blueAccent: '#7DD3FC',
  goldBright: '#FFD44D',
  goldInk: '#FFD44D',
  accentSoft: 'rgba(246, 185, 42, 0.16)',
  error: '#FCA5A5',
  errorBg: 'rgba(239, 68, 68, 0.18)',
  success: '#34D399',
  successText: '#6EE7B7',
  successBg: 'rgba(16, 185, 129, 0.16)',
  mint: '#34D399',
  mintSoft: 'rgba(16, 185, 129, 0.16)',
  mintBorder: 'rgba(52, 211, 153, 0.45)',
  mintInk: '#6EE7B7',
  sky: '#38BDF8',
  skySoft: 'rgba(56, 189, 248, 0.16)',
  skyBorder: 'rgba(56, 189, 248, 0.45)',
  skyInk: '#7DD3FC',
  coral: '#FB923C',
  coralSoft: 'rgba(251, 146, 60, 0.18)',
  coralBorder: 'rgba(251, 146, 60, 0.48)',
  coralInk: '#FDBA74',
  berry: '#A78BFA',
  berrySoft: 'rgba(167, 139, 250, 0.18)',
  berryBorder: 'rgba(167, 139, 250, 0.48)',
  berryInk: '#DDD6FE',
  goldBorder: 'rgba(255, 212, 77, 0.5)',
};

export const COPY = {
  en: {
    brand: 'SIGARAM 64',
    brandTagline: 'Master the 64 Squares',
    platformTitle: "India's First AI Chess Platform",
    proofLine: '1,048+ Young Champs · 10+ Districts in Tamil Nadu',
    signInTitle: 'Sign In to Sigaram64',
    emailLabel: 'Email or username',
    emailPlaceholder: 'john@sigaram64.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    forgotPassword: 'Forgot Password?',
    loginButton: 'Login & Play!',
    signingIn: 'Opening dashboard...',
    orDivider: 'or',
    otpButton: 'Continue with Mobile OTP',
    newHere: 'New here?',
    startAssessment: 'Start Free Assessment',
    backHome: 'Back to home',
    langSwitchLabel: 'தமிழ்',
    validationEmptyEmail: 'Enter your email address or student username.',
    validationEmptyPassword: 'Enter your password to sign in.',
    validationInvalidCredentials:
      'Incorrect username or password. Use john@sigaram64.com and 12345678.',
    forgotTitle: 'Reset Password',
    forgotDesc:
      'Enter your registered email or student username. We will send a reset link immediately.',
    sendReset: 'Send Reset Link',
    resetSentTitle: 'Reset link sent',
    resetSentDesc:
      'Check your inbox or parent email for instructions to create a new password.',
    otpTitle: 'Sign In with Mobile OTP',
    otpDesc:
      'Enter your 10-digit Indian mobile number to receive a 6-digit verification code.',
    phoneLabel: 'Mobile number',
    sendOtp: 'Send 6-Digit Code',
    verifyOtp: 'Verify & Open Dashboard',
    otpCodeLabel: 'Enter 6-digit code',
    assessmentTitle: 'Free AI Chess Assessment',
    assessmentDesc:
      'Tell us your current playing experience so we can calibrate your opening puzzle.',
    levelBeginner: 'New to Chess',
    levelBeginnerSub: 'Learning piece movement & checkmates',
    levelIntermediate: 'Club & School Player',
    levelIntermediateSub: 'Knows tactics, forks, and basic endgames',
    levelTournament: 'FIDE / State Rated',
    levelTournamentSub: 'Competing in district or state tournaments',
    studentNameLabel: 'Student full name',
    studentNamePlaceholder: 'e.g. Karthik Sundaram',
    beginAssessment: 'Start 5-Move Assessment',
    assessmentStartedTitle: 'Assessment Ready',
    assessmentStartedDesc:
      'Your personalized 5-position diagnostic board is queued for your mobile account.',
    signOut: 'Sign Out',
    close: 'Close',
    homePreviewToast: 'Returned to Sigaram64 Home',
  },
  ta: {
    brand: 'SIGARAM 64',
    brandTagline: '64 கட்டங்களில் வெல்லுங்கள்',
    platformTitle: 'இந்தியாவின் முதல் AI சதுரங்க தளம்',
    proofLine: '1,048+ மாணவர்கள் · தமிழ்நாடு 10+ மாவட்டங்கள்',
    signInTitle: 'சிகரம்64-ல் உள்நுழையவும்',
    emailLabel: 'மின்னஞ்சல் அல்லது பயனர்பெயர்',
    emailPlaceholder: 'john@sigaram64.com',
    passwordLabel: 'கடவுச்சொல்',
    passwordPlaceholder: 'உங்கள் கடவுச்சொல்லை உள்ளிடவும்',
    forgotPassword: 'கடவுச்சொல் மறந்ததா?',
    loginButton: 'உள்நுழையவும்',
    signingIn: 'டாஷ்போர்டு திறக்கிறது...',
    orDivider: 'அல்லது',
    otpButton: 'மொபைல் OTP மூலம் தொடரவும்',
    newHere: 'புதியவரா?',
    startAssessment: 'இலவச மதிப்பீட்டைத் தொடங்குங்கள்',
    backHome: 'முகப்புக்குத் திரும்பு',
    langSwitchLabel: 'EN',
    validationEmptyEmail: 'உங்கள் மின்னஞ்சல் அல்லது மாணவர் பயனர்பெயரை உள்ளிடவும்.',
    validationEmptyPassword: 'தயவுசெய்து உங்கள் கடவுச்சொல்லை உள்ளிடவும்.',
    validationInvalidCredentials:
      'தவறான பயனர்பெயர் அல்லது கடவுச்சொல். john@sigaram64.com மற்றும் 12345678 பயன்படுத்தவும்.',
    forgotTitle: 'கடவுச்சொல்லை மீட்டமைக்கவும்',
    forgotDesc: 'உங்கள் பதிவுசெய்யப்பட்ட மின்னஞ்சல் அல்லது பயனர்பெயரை உள்ளிடவும்.',
    sendReset: 'மீட்டமைப்பு இணைப்பை அனுப்பு',
    resetSentTitle: 'இணைப்பு அனுப்பப்பட்டது',
    resetSentDesc: 'புதிய கடவுச்சொல்லை உருவாக்க உங்கள் மின்னஞ்சலைச் சரிபார்க்கவும்.',
    otpTitle: 'மொபைல் OTP உள்நுழைவு',
    otpDesc: '6-இலக்க குறியீட்டைப் பெற உங்கள் 10-இலக்க மொபைல் எண்ணை உள்ளிடவும்.',
    phoneLabel: 'மொபைல் எண்',
    sendOtp: 'OTP குறியீட்டை அனுப்பு',
    verifyOtp: 'சரிபார்த்து உள்நுழையவும்',
    otpCodeLabel: '6-இலக்க குறியீட்டை உள்ளிடவும்',
    assessmentTitle: 'இலவச AI சதுரங்க மதிப்பீடு',
    assessmentDesc: 'உங்கள் தற்போதைய சதுரங்க அனுபவத்தைத் தேர்ந்தெடுக்கவும்.',
    levelBeginner: 'ஆரம்ப நிலை',
    levelBeginnerSub: 'காய்களின் நகர்வு மற்றும் அடிப்படை விதிகள்',
    levelIntermediate: 'பள்ளி & கிளப் வீரர்',
    levelIntermediateSub: 'தந்திரங்கள் மற்றும் போட்டிப் பயிற்சி',
    levelTournament: 'மாவட்ட / FIDE வீரர்',
    levelTournamentSub: 'அதிகாரப்பூர்வ போட்டிகளில் பங்கேற்பவர்',
    studentNameLabel: 'மாணவரின் முழு பெயர்',
    studentNamePlaceholder: 'எ.கா. கார்த்திக் சுந்தரம்',
    beginAssessment: '5-நகர்வு மதிப்பீட்டைத் தொடங்கு',
    assessmentStartedTitle: 'மதிப்பீடு தயார்',
    assessmentStartedDesc: 'உங்களுக்கான 5-கட்ட சதுரங்க சோதனை உங்கள் கணக்கில் சேர்க்கப்பட்டது.',
    signOut: 'வெளியேறு',
    close: 'மூடு',
    homePreviewToast: 'சிகரம்64 முகப்புக்குத் திரும்பியது',
  },
} as const;
