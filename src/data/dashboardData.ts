import { NavSectionId } from './palettes';

export interface RecentGameItem {
  id: string;
  opponent: string;
  color: 'White' | 'Black';
  moves: number;
  date: string;
  result: 'Win' | 'Draw' | 'Loss';
  accuracy?: string;
  opening: string;
  pgn: string;
}

export interface FamousGameItem {
  id: string;
  players: string;
  event: string;
  year: string;
  opening: string;
  pgn: string;
}

export interface TrainModuleItem {
  id: NavSectionId;
  title: string;
  subtitle: string;
  titleTa: string;
  subtitleTa: string;
}

export const RATING_HISTORY_POINTS = [
  { date: 'Sep 10', rating: 1470 },
  { date: 'Sep 17', rating: 1020 },
  { date: 'Sep 24', rating: 960 },
  { date: 'Oct 01', rating: 1030 },
  { date: 'Oct 08', rating: 880 },
  { date: 'Oct 15', rating: 810 },
  { date: 'Oct 21', rating: 828 },
  { date: 'Oct 27', rating: 821 },
];

export const TODAY_GOALS = [
  { id: 'puzzles', label: 'Solve 10 puzzles', labelTa: '10 புதிர்களைத் தீர்க்கவும்', current: 0, total: 10 },
  { id: 'game', label: 'Play 1 game', labelTa: '1 ஆட்டம் ஆடுங்கள்', current: 0, total: 1 },
  { id: 'streak', label: 'Reach a 5-day streak', labelTa: '5-நாள் தொடர்ச்சியை அடையுங்கள்', current: 3, total: 5 },
];

export const RECENT_GAMES: RecentGameItem[] = [
  {
    id: 'g1',
    opponent: 'vs Rohit P',
    color: 'White',
    moves: 16,
    date: 'Oct 27',
    result: 'Draw',
    opening: 'Italian Game · Giuoco Piano',
    pgn: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O 7. Bb3 a6 8. h3 Ba7 1/2-1/2',
  },
  {
    id: 'g2',
    opponent: 'vs vp',
    color: 'White',
    moves: 23,
    date: 'Oct 27',
    result: 'Loss',
    accuracy: '85.8%',
    opening: 'Ruy Lopez · Morphy Defense',
    pgn: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 0-1',
  },
  {
    id: 'g3',
    opponent: 'vs vp',
    color: 'White',
    moves: 6,
    date: 'Oct 27',
    result: 'Draw',
    accuracy: '62.2%',
    opening: 'Scotch Opening',
    pgn: '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Be3 Qf6 6. c3 Nge7 1/2-1/2',
  },
  {
    id: 'g4',
    opponent: 'vs Ashmitha',
    color: 'Black',
    moves: 1,
    date: 'Oct 21',
    result: 'Win',
    opening: 'Sicilian Defense',
    pgn: '1. e4 c5 0-1',
  },
  {
    id: 'g5',
    opponent: 'vs PRITHVIK.D',
    color: 'Black',
    moves: 1,
    date: 'Oct 21',
    result: 'Win',
    opening: 'French Defense',
    pgn: '1. e4 e6 0-1',
  },
];

export const TRAIN_MODULES: TrainModuleItem[] = [
  {
    id: 'endgame-lab',
    title: 'Endgame Lab',
    subtitle: 'Win the won positions',
    titleTa: 'இறுதி ஆட்டப் பயிற்சி',
    subtitleTa: 'வெற்றி நிலைகளை வெல்லுங்கள்',
  },
  {
    id: 'opening-trainer',
    title: 'Opening Trainer',
    subtitle: 'Learn the first moves',
    titleTa: 'தொடக்கப் பயிற்சியாளர்',
    subtitleTa: 'முதல் நகர்வுகளைக் கற்கவும்',
  },
  {
    id: 'mate-drills',
    title: 'Mate Drills',
    subtitle: 'Spot checkmates fast',
    titleTa: 'செக்மேட் பயிற்சிகள்',
    subtitleTa: 'விரைவாக செக்மேட் காண்க',
  },
  {
    id: 'tournaments',
    title: 'Tournaments',
    subtitle: 'Play rated events',
    titleTa: 'போட்டிகள்',
    subtitleTa: 'மதிப்பீட்டுப் போட்டிகளில் ஆடுங்கள்',
  },
];

export const FAMOUS_GAMES: FamousGameItem[] = [
  {
    id: 'fischer-spassky',
    players: 'Fischer vs Spassky',
    event: 'World Championship',
    year: '1972',
    opening: 'Queen’s Gambit Declined · Game 6',
    pgn: '1. c4 e6 2. Nf3 d5 3. d4 Nf6 4. Nc3 Be7 5. Bg5 O-O 6. e3 h6 7. Bh4 b6 8. cxd5 Nxd5',
  },
  {
    id: 'kasparov-deepblue',
    players: 'Kasparov vs Deep Blue',
    event: 'IBM Match G2',
    year: '1997',
    opening: 'Ruy Lopez · Smyslov System',
    pgn: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O',
  },
  {
    id: 'morphy-paulsen',
    players: 'Morphy vs D.Paulsen',
    event: 'Opera Game',
    year: '1857',
    opening: 'Philidor Defense · Opera Mate',
    pgn: '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6',
  },
  {
    id: 'tal-botvinnik',
    players: 'Tal vs Botvinnik',
    event: 'World Championship',
    year: '1960',
    opening: 'Caro-Kann Defense · Game 6',
    pgn: '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7',
  },
];

export interface FinishedTournamentItem {
  id: string;
  title: string;
  subtitle: string;
  control: string;
  formatLabel: 'ARENA' | 'SWISS';
  formatValue: string;
  players: number;
  berserk: boolean;
  winner?: string;
}

export const FINISHED_TOURNAMENTS: FinishedTournamentItem[] = [
  {
    id: 'ft-1',
    title: 'test alreal',
    subtitle: 'Platform Chess Arena',
    control: '10+0',
    formatLabel: 'ARENA',
    formatValue: '45m',
    players: 4,
    berserk: true,
    winner: 'Rohit P',
  },
  {
    id: 'ft-2',
    title: 'test allreal 2',
    subtitle: 'Platform Chess Arena',
    control: '10+0',
    formatLabel: 'ARENA',
    formatValue: '30m',
    players: 2,
    berserk: true,
    winner: 'john',
  },
  {
    id: 'ft-3',
    title: 'test',
    subtitle: 'Platform Chess Arena',
    control: '5+0',
    formatLabel: 'ARENA',
    formatValue: '30m',
    players: 1,
    berserk: true,
    winner: 'Ashmitha',
  },
  {
    id: 'ft-4',
    title: 'test',
    subtitle: 'Platform Chess Arena',
    control: '5+0',
    formatLabel: 'ARENA',
    formatValue: '30m',
    players: 0,
    berserk: true,
  },
  {
    id: 'ft-5',
    title: 'Ayudha pooja tournament 2.o',
    subtitle: 'Platform Chess Arena',
    control: '5+0',
    formatLabel: 'SWISS',
    formatValue: '5 rds',
    players: 0,
    berserk: true,
  },
  {
    id: 'ft-6',
    title: 'Aydha pooja tournament',
    subtitle: 'learn chess',
    control: '5+3',
    formatLabel: 'ARENA',
    formatValue: '30m',
    players: 4,
    berserk: true,
    winner: 'PRITHVIK.D',
  },
  {
    id: 'ft-7',
    title: 'Ayudha pooja tournament 3.o',
    subtitle: 'Platform Chess Arena',
    control: '5+3',
    formatLabel: 'SWISS',
    formatValue: '5 rds',
    players: 2,
    berserk: true,
    winner: 'john',
  },
  {
    id: 'ft-8',
    title: 'Tournament ( 21.10.2026)',
    subtitle: 'Practice tournament',
    control: '10+0',
    formatLabel: 'ARENA',
    formatValue: '60m',
    players: 9,
    berserk: true,
    winner: 'Kavin S.',
  },
  {
    id: 'ft-9',
    title: 'Selction for karur tournament',
    subtitle: 'Play well',
    control: '10+0',
    formatLabel: 'ARENA',
    formatValue: '60m',
    players: 11,
    berserk: true,
    winner: 'Ananya R.',
  },
  {
    id: 'ft-10',
    title: 'Karur',
    subtitle: 'Platform Chess Arena',
    control: '15+10',
    formatLabel: 'SWISS',
    formatValue: '4 rds',
    players: 0,
    berserk: true,
  },
  {
    id: 'ft-11',
    title: 'Karur tounament()',
    subtitle: 'Platform Chess Arena',
    control: '10+0',
    formatLabel: 'SWISS',
    formatValue: '5 rds',
    players: 3,
    berserk: true,
    winner: 'Pranav M.',
  },
  {
    id: 'ft-12',
    title: 'New',
    subtitle: 'Platform Chess Arena',
    control: '10+0',
    formatLabel: 'ARENA',
    formatValue: '90m',
    players: 9,
    berserk: true,
    winner: 'Rohit P',
  },
];

export type EndgameCategoryId =
  | 'basic-checkmates'
  | 'king-and-pawn'
  | 'rook-endings'
  | 'minor-queens'
  | 'real-game'
  | 'studies';

export interface EndgameLessonItem {
  id: string;
  title: string;
  side: 'White' | 'Black';
  outcome: 'Win' | 'Draw';
  moves: number;
  status: 'WATCHED' | 'NEW' | 'MASTERED';
  tip: string;
  goalMove: string;
}

export interface EndgameTopicItem {
  id: string;
  title: string;
  stars: number;
  totalLessons: number;
  lessons: EndgameLessonItem[];
}

export interface EndgameCategoryItem {
  id: EndgameCategoryId;
  number: number;
  label: string;
  sectionTitle: string;
  topics: EndgameTopicItem[];
}

export const ENDGAME_CATEGORIES: EndgameCategoryItem[] = [
  {
    id: 'basic-checkmates',
    number: 1,
    label: 'Basic Checkmates',
    sectionTitle: 'BASIC CHECKMATES',
    topics: [
      {
        id: 'kq-mate',
        title: 'Checkmate with King and Queen',
        stars: 1,
        totalLessons: 6,
        lessons: [
          {
            id: 'kq-1',
            title: 'Checkmate with King and Queen · 1',
            side: 'White',
            outcome: 'Win',
            moves: 7,
            status: 'WATCHED',
            tip: 'Use your Queen a knight’s jump away to shrink the enemy King’s box, then bring your King closer.',
            goalMove: '1. Qf6 Kg8 2. Kf4',
          },
          {
            id: 'kq-2',
            title: 'Checkmate with King and Queen · 2',
            side: 'White',
            outcome: 'Win',
            moves: 7,
            status: 'WATCHED',
            tip: 'Walk your King to support the Queen on the edge rank — never leave the opponent with zero legal moves before checkmate!',
            goalMove: '1. Qe6 Kd8 2. Kd5',
          },
          {
            id: 'kq-3',
            title: 'Checkmate with King and Queen · 3',
            side: 'White',
            outcome: 'Win',
            moves: 7,
            status: 'NEW',
            tip: 'Trap the Black King onto the 8th rank with your Queen, then step in for mate.',
            goalMove: '1. Qd7 Kb8 2. Kc6',
          },
          {
            id: 'kq-4',
            title: 'Checkmate with King and Queen · 4',
            side: 'White',
            outcome: 'Win',
            moves: 8,
            status: 'NEW',
            tip: 'Centralize your Queen first so the defending King cannot run back to the middle.',
            goalMove: '1. Qd5 Kf6 2. Kf4',
          },
          {
            id: 'kq-5',
            title: 'Checkmate with King and Queen · 5',
            side: 'White',
            outcome: 'Win',
            moves: 4,
            status: 'NEW',
            tip: 'Deliver the final kiss-of-death checkmate when the Kings stand in opposition.',
            goalMove: '1. Qg7#',
          },
          {
            id: 'kq-6',
            title: 'Checkmate with King and Queen · 6',
            side: 'White',
            outcome: 'Win',
            moves: 4,
            status: 'NEW',
            tip: 'Avoid stalemate on the corner square! Give the King one square while your King arrives.',
            goalMove: '1. Qf7 Kh8 2. Kg6',
          },
        ],
      },
      {
        id: 'kr-mate',
        title: 'Checkmate with King and Rook',
        stars: 1,
        totalLessons: 6,
        lessons: [
          {
            id: 'kr-1',
            title: 'Checkmate with King and Rook · 1',
            side: 'White',
            outcome: 'Win',
            moves: 9,
            status: 'NEW',
            tip: 'Cut off the enemy King along a rank or file with your Rook, then march your King forward.',
            goalMove: '1. Ra5 Kf6 2. Kf4',
          },
          {
            id: 'kr-2',
            title: 'Checkmate with King and Rook · 2',
            side: 'White',
            outcome: 'Win',
            moves: 8,
            status: 'NEW',
            tip: 'Use a Rook waiting move when your opponent threatens to sidestep opposition.',
            goalMove: '1. Rb6 Kd7 2. Kd5',
          },
          {
            id: 'kr-3',
            title: 'Checkmate with King and Rook · 3',
            side: 'White',
            outcome: 'Win',
            moves: 6,
            status: 'NEW',
            tip: 'Drive the King to the back rank with opposition and strike on the edge!',
            goalMove: '1. Rh8#',
          },
        ],
      },
      {
        id: 'cutoff-king',
        title: 'Cutting Off the King',
        stars: 2,
        totalLessons: 4,
        lessons: [
          {
            id: 'co-1',
            title: 'Cutting Off the King · 1',
            side: 'White',
            outcome: 'Win',
            moves: 6,
            status: 'NEW',
            tip: 'Block the enemy King from crossing the 4th rank with an active Rook barrier.',
            goalMove: '1. Re4+ Kd5 2. Kf4',
          },
          {
            id: 'co-2',
            title: 'Cutting Off the King · 2',
            side: 'White',
            outcome: 'Win',
            moves: 7,
            status: 'NEW',
            tip: 'Keep a 1-file buffer so the Black King cannot attack your Rook.',
            goalMove: '1. Rd6 Kc7 2. Ke5',
          },
        ],
      },
      {
        id: 'bn-mate',
        title: 'Bishop and Knight Mate',
        stars: 4,
        totalLessons: 10,
        lessons: [
          {
            id: 'bn-1',
            title: 'Bishop and Knight Mate · 1',
            side: 'White',
            outcome: 'Win',
            moves: 12,
            status: 'NEW',
            tip: 'Force the enemy King into the corner matching the color of your Bishop using the W-maneuver.',
            goalMove: '1. Ne5 Kg8 2. Bf7+',
          },
          {
            id: 'bn-2',
            title: 'Bishop and Knight Mate · 2',
            side: 'White',
            outcome: 'Win',
            moves: 10,
            status: 'NEW',
            tip: 'Coordinate King, Bishop, and Knight to seal the dark-square escape diagonal.',
            goalMove: '1. Bd5 Kf8 2. Nf6',
          },
        ],
      },
    ],
  },
  {
    id: 'king-and-pawn',
    number: 2,
    label: 'King and Pawn',
    sectionTitle: 'KING AND PAWN',
    topics: [
      {
        id: 'opposition',
        title: 'Direct Opposition & Key Squares',
        stars: 2,
        totalLessons: 5,
        lessons: [
          {
            id: 'kp-1',
            title: 'King and Pawn · Opposition 1',
            side: 'White',
            outcome: 'Win',
            moves: 6,
            status: 'NEW',
            tip: 'Lead with your King in front of your pawn and seize direct opposition.',
            goalMove: '1. Kd5 Kd7 2. e5',
          },
          {
            id: 'kp-2',
            title: 'King and Pawn · Rook Pawn Draw',
            side: 'Black',
            outcome: 'Draw',
            moves: 5,
            status: 'NEW',
            tip: 'Tuck your King in front of the enemy a-pawn to force a textbook stalemate draw.',
            goalMove: '1... Ka8 2. Ka6 Kb8',
          },
        ],
      },
    ],
  },
  {
    id: 'rook-endings',
    number: 3,
    label: 'Rook Endings',
    sectionTitle: 'ROOK ENDINGS',
    topics: [
      {
        id: 'lucena-philidor',
        title: 'Lucena Bridge & Philidor Defense',
        stars: 3,
        totalLessons: 6,
        lessons: [
          {
            id: 're-1',
            title: 'Building the Lucena Bridge',
            side: 'White',
            outcome: 'Win',
            moves: 6,
            status: 'NEW',
            tip: 'Push the enemy King away, step out with your King, and shield checks on the 4th rank.',
            goalMove: '1. Rf1+ Ke7 2. Rf4',
          },
          {
            id: 're-2',
            title: 'Philidor 3rd-Rank Draw',
            side: 'Black',
            outcome: 'Draw',
            moves: 6,
            status: 'NEW',
            tip: 'Keep your Rook on the 3rd rank until the pawn advances, then switch to back-rank checks.',
            goalMove: '1... Ra6 2. e6 Ra1',
          },
        ],
      },
    ],
  },
  {
    id: 'minor-queens',
    number: 4,
    label: 'Minor Pieces and Queens',
    sectionTitle: 'MINOR PIECES AND QUEENS',
    topics: [
      {
        id: 'wrong-bishop',
        title: 'Bishops & Queen vs Pawn',
        stars: 3,
        totalLessons: 4,
        lessons: [
          {
            id: 'mq-1',
            title: 'Opposite-Colored Bishops Hold',
            side: 'Black',
            outcome: 'Draw',
            moves: 5,
            status: 'NEW',
            tip: 'Build a light-square blockade so the extra pawn can never cross safely.',
            goalMove: '1... Bf6 2. Ke4 Kd6',
          },
          {
            id: 'mq-2',
            title: 'Queen vs 7th-Rank Pawn',
            side: 'White',
            outcome: 'Win',
            moves: 7,
            status: 'NEW',
            tip: 'Use staircase checks to force the defending King in front of its own pawn.',
            goalMove: '1. Qe4+ Kf1 2. Kd2',
          },
        ],
      },
    ],
  },
  {
    id: 'real-game',
    number: 5,
    label: 'Real-Game Endings',
    sectionTitle: 'REAL-GAME ENDINGS',
    topics: [
      {
        id: 'practical-endings',
        title: 'Practical School Tournament Endings',
        stars: 2,
        totalLessons: 4,
        lessons: [
          {
            id: 'rg-1',
            title: 'Activate the King First',
            side: 'White',
            outcome: 'Win',
            moves: 8,
            status: 'NEW',
            tip: 'In simplified endgames, the King becomes a powerful fighting piece worth 4 points!',
            goalMove: '1. Kf2 Kf7 2. Ke3',
          },
          {
            id: 'rg-2',
            title: 'Perpetual Check Escape',
            side: 'Black',
            outcome: 'Draw',
            moves: 4,
            status: 'NEW',
            tip: 'Down material? Look for an unstoppable Queen perpetual check on g1 and h2.',
            goalMove: '1... Qh2+ 2. Kf1 Qh1+',
          },
        ],
      },
    ],
  },
  {
    id: 'studies',
    number: 6,
    label: 'Studies',
    sectionTitle: 'STUDIES',
    topics: [
      {
        id: 'reti-study',
        title: 'Classic Composition Gems',
        stars: 4,
        totalLessons: 3,
        lessons: [
          {
            id: 'st-1',
            title: 'Réti Endgame Study (1921)',
            side: 'White',
            outcome: 'Draw',
            moves: 5,
            status: 'NEW',
            tip: 'March diagonally! Your King threatens to catch the runaway pawn AND support your own.',
            goalMove: '1. Kg7 h4 2. Kf6',
          },
        ],
      },
    ],
  },
];

export type OpeningCategoryId = '1.e4' | '1.d4' | 'Flank' | 'Other';

export interface OpeningTrainerItem {
  id: string;
  title: string;
  eco: string;
  side: 'White' | 'Black';
  moves: number;
  status: 'LEARNING' | 'NEW' | 'MASTERED';
  category: OpeningCategoryId;
  featured?: boolean;
  startHere?: boolean;
  line: string;
  plan: string;
}

export const OPENING_CATALOG: OpeningTrainerItem[] = [
  // START HERE + 1.e4 / 1.d4
  {
    id: 'op-najdorf',
    title: 'Sicilian Defence (Najdorf)',
    eco: 'B92',
    side: 'Black',
    moves: 6,
    status: 'LEARNING',
    category: '1.e4',
    startHere: true,
    line: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6',
    plan: 'Control b5 with ...a6 and fight dynamically along the half-open c-file.',
  },
  {
    id: 'op-french',
    title: 'French Defence',
    eco: 'C13',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    startHere: true,
    line: '1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Be7 5. e5 Nfd7',
    plan: 'Strike at White’s central pawn chain with ...c5 and counterattack on the queenside.',
  },
  {
    id: 'op-qgd',
    title: "Queen's Gambit Declined",
    eco: 'D35',
    side: 'Black',
    moves: 6,
    status: 'LEARNING',
    category: '1.d4',
    startHere: true,
    line: '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6',
    plan: 'Hold a rock-solid d5 stronghold before developing the light-squared bishop.',
  },
  {
    id: 'op-samisch',
    title: 'Indian Defence (Sämisch Set-up)',
    eco: 'E81',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.d4',
    startHere: true,
    line: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3',
    plan: 'Fortify e4 with f3, castle queenside, and launch a kingside pawn storm.',
  },
  {
    id: 'op-carokann',
    title: 'Caro-Kann Defence (Classical)',
    eco: 'B15',
    side: 'Black',
    moves: 6,
    status: 'LEARNING',
    category: '1.e4',
    startHere: true,
    line: '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6',
    plan: 'Activate the light-squared bishop outside the pawn chain before playing ...e6.',
  },
  {
    id: 'op-kid-fianchetto',
    title: "King's Indian Defence (Fianchetto)",
    eco: 'E60',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.d4',
    startHere: true,
    line: '1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nf3 d6',
    plan: 'Prepare ...e5 or ...c5 breaks supported by your dragon-like g7 Bishop.',
  },

  // Remaining 1.e4 catalog from screenshots 2 & 3
  {
    id: 'op-ruylopez',
    title: 'Ruy Lopez (Spanish Game)',
    eco: 'C84',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O',
    plan: 'Keep pressure on e5 and build a strong classical center with c3 and d4.',
  },
  {
    id: 'op-fourknights',
    title: 'Four Knights Game',
    eco: 'C49',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bb5 Bb4 5. O-O',
    plan: 'Develop all four knights rapidly toward the center and contest d4.',
  },
  {
    id: 'op-giuoco-pianissimo',
    title: 'Italian Game: Giuoco Pianissimo',
    eco: 'C50',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 Nf6 5. O-O',
    plan: 'Play a calm, strategic build-up with c3, Nbd2, and slow kingside pressure.',
  },
  {
    id: 'op-giuoco-piano',
    title: 'Italian Game: Giuoco Piano',
    eco: 'C54',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    featured: true,
    line: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4',
    plan: 'Strike the center with c3 and d4 while eyeing the vulnerable f7 square.',
  },
  {
    id: 'op-petrov',
    title: "Petrov's Defence",
    eco: 'C42',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. d4 d5',
    plan: 'Mirror the knight attack, drive White back with ...d6, and claim an equal e4 outpost.',
  },
  {
    id: 'op-philidor',
    title: 'Philidor Defence',
    eco: 'C41',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7',
    plan: 'Defend e5 solidly with ...d6 and develop harmoniously before castling.',
  },
  {
    id: 'op-modern',
    title: 'Modern Defence',
    eco: 'B06',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f4 a6 5. Nf3 b5',
    plan: 'Fianchetto on g7 and counterattack White’s broad pawn center from the flanks.',
  },
  {
    id: 'op-two-knights-modern',
    title: "Two Knights Defence: Modern Bishop's Opening",
    eco: 'C50',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Bc4 Nf6 3. d3 Nc6 4. Nf3 Be7 5. O-O',
    plan: 'Keep flexible pawn breaks ready and avoid early knight traps.',
  },
  {
    id: 'op-pirc-austrian',
    title: 'Pirc Defence (Austrian Attack)',
    eco: 'B09',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 O-O',
    plan: 'Castle swiftly and break with ...c5 against White’s aggressive central trio.',
  },
  {
    id: 'op-alekhine',
    title: "Alekhine's Defence",
    eco: 'B04',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. Nf3 Bg4 5. Be2 e6',
    plan: 'Provoke White’s pawns forward, then undermine the overextended center.',
  },
  {
    id: 'op-scandinavian',
    title: 'Scandinavian Defence',
    eco: 'B01',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6',
    plan: 'Challenge e4 on move 1 and develop cleanly with ...Bf5 and ...e6.',
  },
  {
    id: 'op-italian-c3',
    title: "King's Pawn Game (Italian with c3)",
    eco: 'C54',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3',
    plan: 'Prepare a strong d4 push while keeping b4 expansion available.',
  },
  {
    id: 'op-sicilian-chekhover',
    title: 'Sicilian Defence: Chekhover Variation',
    eco: 'B53',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 Nc6 5. Bb5',
    plan: 'Recapture with the Queen, pin the c6 knight on b5, and control open diagonals.',
  },
  {
    id: 'op-vienna',
    title: 'Vienna Game',
    eco: 'C29',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Nf3',
    plan: 'Support an early f4 break with Nc3 to seize the f-file.',
  },
  {
    id: 'op-two-knights-attack',
    title: 'Two Knights Defence: Knight Attack',
    eco: 'C58',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5',
    plan: 'Sacrifice a pawn for swift piece activity and chase White’s bishop off a2-g8.',
  },
  {
    id: 'op-owen',
    title: 'Owen Defence',
    eco: 'B00',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 b6 2. d4 Bb7 3. Bd3 e6 4. Nf3 Nf6 5. Qe2 d5',
    plan: 'Aim the b7 Bishop directly at White’s e4 pawn and kingside.',
  },
  {
    id: 'op-bishops-opening',
    title: "Bishop's Opening",
    eco: 'C23',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Bc4 Bc5 3. c3 Nf6 4. d4 exd4 5. cxd4',
    plan: 'Place the bishop actively on c4 early and keep f4 ideas alive.',
  },
  {
    id: 'op-elephant',
    title: 'Elephant Gambit',
    eco: 'C40',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 d5 3. exd5 e4 4. Qe2 Nf6 5. d3 Be7',
    plan: 'Create immediate central complications and rapid open lines.',
  },
  {
    id: 'op-kp-giuoco-pianissimo',
    title: "King's Pawn Game (Giuoco Pianissimo)",
    eco: 'C54',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 d6 5. c3',
    plan: 'Slow maneuvering behind a solid center before pushing d4 or b4.',
  },
  {
    id: 'op-centre-game',
    title: 'Centre Game',
    eco: 'C22',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. d4 exd4 3. Qxd4 Nc6 4. Qe3 Nf6 5. Nc3',
    plan: 'Open the center on move 2 and prepare long castling for a sharp attack.',
  },
  {
    id: 'op-fourknights-sym',
    title: 'Four Knights: Symmetrical (Petrov Three Knights)',
    eco: 'C42',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nf6 3. Nc3 Nc6 4. Bb5 Bb4 5. O-O',
    plan: 'Castle safely and keep steady central tension.',
  },
  {
    id: 'op-vienna-gambit',
    title: 'Vienna Gambit',
    eco: 'C29',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nc3 Nf6 3. f4 exf4 4. e5 Qe7 5. Qe2',
    plan: 'Gain space with e5 and drive Black’s knight back to g8.',
  },
  {
    id: 'op-french-steiner',
    title: 'French Defence: Steiner Variation',
    eco: 'C00',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e6 2. c4 d5 3. cxd5 exd5 4. exd5 Nf6 5. Nc3',
    plan: 'Challenge d5 from the c-file immediately to create open play.',
  },
  {
    id: 'op-french-stgeorge',
    title: 'French Defence: St. George',
    eco: 'C00',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e6 2. d4 a6 3. Nf3 b5 4. Bd3 Bb7 5. O-O c5',
    plan: 'Advance ...a6 and ...b5 to fianchetto on b7 with queenside space.',
  },
  {
    id: 'op-kings-gambit',
    title: "King's Gambit Accepted (Kieseritzky)",
    eco: 'C39',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Nf6',
    plan: 'Counterattack White’s central e4 pawn while holding onto the kingside grip.',
  },
  {
    id: 'op-stgeorge-def',
    title: 'St. George Defence',
    eco: 'B00',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 a6 2. d4 b5 3. Nf3 Bb7 4. Bd3 e6 5. O-O Nf6',
    plan: 'Flank expansion on the queenside aiming right at e4.',
  },
  {
    id: 'op-konstantinopolsky',
    title: 'Konstantinopolsky Opening',
    eco: 'C44',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. g3 Nf6 4. d3 Bc5 5. Bg2',
    plan: 'Combine kingside fianchetto strength with solid e4 control.',
  },
  {
    id: 'op-ponziani',
    title: 'Ponziani Opening',
    eco: 'C44',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. c3 Nf6 4. d4 Nxe4 5. d5',
    plan: 'Push c3 and d4 immediately to build a big central pawn duo.',
  },
  {
    id: 'op-evans',
    title: 'Evans Gambit',
    eco: 'C52',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3',
    plan: 'Offer the b4 pawn to win huge tempo with c3 and d4!',
  },
  {
    id: 'op-italian-hungarian',
    title: 'Italian Game: Hungarian Defence',
    eco: 'C50',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.e4',
    line: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 d6 5. dxe5 dxe5',
    plan: 'Keep the position super solid on e7 without exposing the bishop on c5.',
  },

  // Extra 1.d4, Flank, and Other entries
  {
    id: 'op-london',
    title: 'London System',
    eco: 'D02',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: '1.d4',
    line: '1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3',
    plan: 'Build the rock-solid d4-e3-c3 pyramid with an active dark-squared bishop.',
  },
  {
    id: 'op-grunfeld',
    title: 'Grünfeld Defence',
    eco: 'D85',
    side: 'Black',
    moves: 6,
    status: 'NEW',
    category: '1.d4',
    line: '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3',
    plan: 'Challenge White’s center directly with ...d5 and pressure d4 with ...Bg7 and ...c5.',
  },
  {
    id: 'op-english',
    title: 'English Opening',
    eco: 'A20',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: 'Flank',
    line: '1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2',
    plan: 'Control d5 from the flank and unleash the g2 bishop down the long diagonal.',
  },
  {
    id: 'op-reti',
    title: 'Réti Opening',
    eco: 'A09',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: 'Flank',
    line: '1. Nf3 d5 2. c4 d4 3. g3 Nc6 4. Bg2 e5 5. d3',
    plan: 'Use knights and fianchetto bishops to attack Black’s central pawns hypermodern style.',
  },
  {
    id: 'op-bird',
    title: "Bird's Opening",
    eco: 'A02',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: 'Flank',
    line: '1. f4 d5 2. Nf3 Nf6 3. e3 g6 4. b3 Bg7 5. Bb2',
    plan: 'Claim the e5 outpost with f4, Nf3, and a queenside fianchetto on b2.',
  },
  {
    id: 'op-larsen',
    title: "Larsen's Opening",
    eco: 'A01',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: 'Other',
    line: '1. b3 e5 2. Bb2 Nc6 3. e3 Nf6 4. Bb5 Bd6 5. Na3',
    plan: 'Target Black’s central e5 pawn from b2 right from move 1.',
  },
  {
    id: 'op-kia',
    title: "King's Indian Attack",
    eco: 'A07',
    side: 'White',
    moves: 5,
    status: 'NEW',
    category: 'Other',
    line: '1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3',
    plan: 'Prepare a flexible e4 push followed by a kingside pawn storm.',
  },
];

export type MateCategoryId =
  | 'mate-in-1'
  | 'mate-in-2'
  | 'mate-in-3'
  | 'mate-in-4'
  | 'mate-in-5'
  | 'mate-in-6-plus';

export type MateDrillStatus = 'PRACTISED' | 'WATCHED' | 'NEW' | 'MASTERED';

export interface MateLessonItem {
  id: string;
  index: number;
  title: string;
  side: 'White' | 'Black';
  outcome: 'Win';
  moves: number;
  stars: number;
  status: MateDrillStatus;
  goalMove: string;
  tip: string;
}

export interface MateTopicItem {
  id: string;
  title: string;
  stars: number;
  totalLessons: number;
  movesPerDrill: number;
  boardPreset: 'back-rank' | 'smothered' | 'arabian' | 'opera' | 'boden';
  defaultGoalMove: string;
  defaultTip: string;
  seedLessons?: MateLessonItem[];
}

export interface MateCategoryItem {
  id: MateCategoryId;
  number: number;
  label: string;
  sectionTitle: string;
  topics: MateTopicItem[];
}

const BACK_RANK_SEED_LESSONS: MateLessonItem[] = Array.from({ length: 20 }, (_, i) => {
  const num = i + 1;
  const side: 'White' | 'Black' =
    num === 2 || num === 3 || num >= 13 ? 'Black' : 'White';
  let status: MateDrillStatus = 'NEW';
  if (num <= 4) status = 'PRACTISED';
  else if (num <= 6) status = 'WATCHED';

  return {
    id: `back-rank-${num}`,
    index: num,
    title: `Back-Rank Mate · ${num}`,
    side,
    outcome: 'Win',
    moves: 1,
    stars: 1,
    status,
    goalMove: side === 'White' ? '1. Rd8#' : '1... Rd1#',
    tip:
      side === 'White'
        ? 'The Black King is trapped behind its own pawns on g7 and h7. Slide your Rook to the 8th rank for checkmate!'
        : 'White forgot to create luft (breathing room) for the King. Strike on the 1st rank with your Rook!',
  };
});

export const MATE_DRILL_CATEGORIES: MateCategoryItem[] = [
  {
    id: 'mate-in-1',
    number: 1,
    label: 'Mate in 1',
    sectionTitle: 'MATE IN 1',
    topics: [
      {
        id: 'back-rank-mate',
        title: 'Back-Rank Mate',
        stars: 1,
        totalLessons: 559,
        movesPerDrill: 1,
        boardPreset: 'back-rank',
        defaultGoalMove: '1. Rd8#',
        defaultTip: 'Trap the enemy King behind its own castle pawns along the back rank.',
        seedLessons: BACK_RANK_SEED_LESSONS,
      },
      {
        id: 'smothered-mate',
        title: 'Smothered Mate',
        stars: 1,
        totalLessons: 1682,
        movesPerDrill: 1,
        boardPreset: 'smothered',
        defaultGoalMove: '1. Nf7#',
        defaultTip: 'Your Knight leaps over defenders to checkmate a King boxed in by its own pieces!',
      },
      {
        id: 'anastasias-mate',
        title: "Anastasia's Mate",
        stars: 1,
        totalLessons: 105,
        movesPerDrill: 1,
        boardPreset: 'arabian',
        defaultGoalMove: '1. Rh3#',
        defaultTip: 'Knight covers the g8 and g6 escape squares while your Rook delivers mate on the h-file.',
      },
      {
        id: 'arabian-mate',
        title: 'Arabian Mate',
        stars: 1,
        totalLessons: 251,
        movesPerDrill: 1,
        boardPreset: 'arabian',
        defaultGoalMove: '1. Rh7#',
        defaultTip: 'Knight on f6 protects the Rook on h7 and seals g8 at the exact same time!',
      },
      {
        id: 'corner-mate',
        title: 'Corner Mate',
        stars: 1,
        totalLessons: 873,
        movesPerDrill: 1,
        boardPreset: 'arabian',
        defaultGoalMove: '1. Ng6#',
        defaultTip: 'Pin or trap the King in the corner square so your Rook and Knight seal every exit.',
      },
      {
        id: 'hook-mate',
        title: 'Hook Mate',
        stars: 1,
        totalLessons: 915,
        movesPerDrill: 1,
        boardPreset: 'arabian',
        defaultGoalMove: '1. Rh8#',
        defaultTip: 'Rook + Knight + Pawn team up like a fishing hook against the cornered King.',
      },
      {
        id: 'opera-mate',
        title: 'Opera Mate',
        stars: 1,
        totalLessons: 2087,
        movesPerDrill: 1,
        boardPreset: 'opera',
        defaultGoalMove: '1. Rd8#',
        defaultTip: 'Like Paul Morphy in 1858: the Bishop protects the Rook as it seals the back rank!',
      },
      {
        id: 'pillsburys-mate',
        title: "Pillsbury's Mate",
        stars: 1,
        totalLessons: 1695,
        movesPerDrill: 1,
        boardPreset: 'opera',
        defaultGoalMove: '1. Rg8#',
        defaultTip: 'Rook attacks along the open g-file while a long-range Bishop slices diagonally.',
      },
      {
        id: 'morphys-mate',
        title: "Morphy's Mate",
        stars: 1,
        totalLessons: 584,
        movesPerDrill: 1,
        boardPreset: 'opera',
        defaultGoalMove: '1. Bf6#',
        defaultTip: 'Trap the King in the corner with your Rook on the g-file and finish with the Bishop.',
      },
      {
        id: 'epaulette-mate',
        title: 'Epaulette Mate',
        stars: 1,
        totalLessons: 1369,
        movesPerDrill: 1,
        boardPreset: 'back-rank',
        defaultGoalMove: '1. Qe6#',
        defaultTip: 'Two enemy Rooks block their own King’s left and right escape squares like shoulder pads.',
      },
      {
        id: 'triangle-mate',
        title: 'Triangle Mate',
        stars: 1,
        totalLessons: 568,
        movesPerDrill: 1,
        boardPreset: 'opera',
        defaultGoalMove: '1. Qe7#',
        defaultTip: 'Queen and Rook form a tight triangle to trap the King with zero escape squares.',
      },
      {
        id: 'kill-box-mate',
        title: 'Kill Box Mate',
        stars: 1,
        totalLessons: 308,
        movesPerDrill: 1,
        boardPreset: 'opera',
        defaultGoalMove: '1. Qg7#',
        defaultTip: 'Your Rook guards the Queen’s front square while the Queen delivers close-range mate.',
      },
      {
        id: 'swallows-tail-mate',
        title: "Swallow's Tail Mate",
        stars: 1,
        totalLessons: 774,
        movesPerDrill: 1,
        boardPreset: 'opera',
        defaultGoalMove: '1. Qe6#',
        defaultTip: 'Queen checks directly in front of a King whose diagonal rear squares are blocked.',
      },
      {
        id: 'dovetail-mate',
        title: 'Dovetail Mate',
        stars: 1,
        totalLessons: 533,
        movesPerDrill: 1,
        boardPreset: 'opera',
        defaultGoalMove: '1. Qg6#',
        defaultTip: 'Check diagonally up close while enemy pieces block both backward escape squares.',
      },
      {
        id: 'blind-swine-mate',
        title: 'Blind Swine Mate',
        stars: 1,
        totalLessons: 785,
        movesPerDrill: 1,
        boardPreset: 'back-rank',
        defaultGoalMove: '1. Rgg7#',
        defaultTip: 'Two connected Rooks on the 7th rank sweep the back row clean!',
      },
      {
        id: 'vukovics-mate',
        title: "Vukovic's Mate",
        stars: 1,
        totalLessons: 250,
        movesPerDrill: 1,
        boardPreset: 'arabian',
        defaultGoalMove: '1. Re8#',
        defaultTip: 'Knight + Pawn + Rook work in harmony to checkmate on the edge of the board.',
      },
      {
        id: 'bodens-mate',
        title: "Boden's Mate",
        stars: 1,
        totalLessons: 116,
        movesPerDrill: 1,
        boardPreset: 'boden',
        defaultGoalMove: '1. Ba6#',
        defaultTip: 'Criss-crossing Bishops slice both diagonals right across a castled King!',
      },
      {
        id: 'double-bishop-mate',
        title: 'Double Bishop Mate',
        stars: 1,
        totalLessons: 106,
        movesPerDrill: 1,
        boardPreset: 'boden',
        defaultGoalMove: '1. Bb7#',
        defaultTip: 'Side-by-side Bishops trap the edge-bound King with two laser diagonals.',
      },
      {
        id: 'balestra-mate',
        title: 'Balestra Mate',
        stars: 1,
        totalLessons: 130,
        movesPerDrill: 1,
        boardPreset: 'boden',
        defaultGoalMove: '1. Be6#',
        defaultTip: 'Queen controls the orthogonal exits while the Bishop delivers checkmate.',
      },
      {
        id: 'mixed-mates',
        title: 'Mixed mates',
        stars: 1,
        totalLessons: 72852,
        movesPerDrill: 1,
        boardPreset: 'back-rank',
        defaultGoalMove: '1. Qxf7#',
        defaultTip: 'Spot the pattern fast — scan every check, capture, and escape square first!',
      },
    ],
  },
  {
    id: 'mate-in-2',
    number: 2,
    label: 'Mate in 2',
    sectionTitle: 'MATE IN 2',
    topics: [
      {
        id: 'm2-back-rank',
        title: 'Back-Rank Deflection (Mate in 2)',
        stars: 2,
        totalLessons: 420,
        movesPerDrill: 2,
        boardPreset: 'back-rank',
        defaultGoalMove: '1. Qd8+ Rxd8 2. Rxd8#',
        defaultTip: 'Sacrifice the Queen to pull the defender off the back rank, then mate with the Rook!',
      },
      {
        id: 'm2-smothered',
        title: 'Classic Smothered Setup (Mate in 2)',
        stars: 2,
        totalLessons: 318,
        movesPerDrill: 2,
        boardPreset: 'smothered',
        defaultGoalMove: '1. Qg8+ Rxg8 2. Nf7#',
        defaultTip: 'Force the Rook to take your Queen on g8 so the King becomes completely boxed in.',
      },
      {
        id: 'm2-greek-gift',
        title: 'Bishop Sacrifice & Mate in 2',
        stars: 2,
        totalLessons: 265,
        movesPerDrill: 2,
        boardPreset: 'opera',
        defaultGoalMove: '1. Bxh7+ Kxh7 2. Qh5#',
        defaultTip: 'Crack open the h7 pawn shield first, then bring the Queen straight in.',
      },
    ],
  },
  {
    id: 'mate-in-3',
    number: 3,
    label: 'Mate in 3',
    sectionTitle: 'MATE IN 3',
    topics: [
      {
        id: 'm3-staircase',
        title: 'King Hunt & Staircase Checks',
        stars: 3,
        totalLessons: 294,
        movesPerDrill: 3,
        boardPreset: 'opera',
        defaultGoalMove: '1. Qh7+ Kf8 2. Qh8+ Ke7 3. Qxg7#',
        defaultTip: 'Every move must be a forcing check so your opponent has zero time to defend.',
      },
      {
        id: 'm3-anastasia',
        title: "Full Anastasia's Combination",
        stars: 3,
        totalLessons: 142,
        movesPerDrill: 3,
        boardPreset: 'arabian',
        defaultGoalMove: '1. Ne7+ Kh8 2. Qxh7+ Kxh7 3. Rh3#',
        defaultTip: 'Check with the Knight, sacrifice the Queen on h7, and slide the Rook to h3!',
      },
    ],
  },
  {
    id: 'mate-in-4',
    number: 4,
    label: 'Mate in 4',
    sectionTitle: 'MATE IN 4',
    topics: [
      {
        id: 'm4-windmill',
        title: 'Double Sacrifice & Net',
        stars: 4,
        totalLessons: 164,
        movesPerDrill: 4,
        boardPreset: 'smothered',
        defaultGoalMove: '1. Nf7+ Kg8 2. Nh6+ Kh8 3. Qg8+ Rxg8 4. Nf7#',
        defaultTip: 'Double check with the Knight clears the g8 square for the famous Queen sacrifice.',
      },
    ],
  },
  {
    id: 'mate-in-5',
    number: 5,
    label: 'Mate in 5',
    sectionTitle: 'MATE IN 5',
    topics: [
      {
        id: 'm5-king-walk',
        title: 'Forcing King Walk Finish',
        stars: 4,
        totalLessons: 96,
        movesPerDrill: 5,
        boardPreset: 'boden',
        defaultGoalMove: '1. Bxh7+ Kxh7 2. Qh5+ Kg8 3. Ng5',
        defaultTip: 'Combine Bishop, Queen, and Knight to drag the enemy King into the open.',
      },
    ],
  },
  {
    id: 'mate-in-6-plus',
    number: 6,
    label: 'Mate in 6+',
    sectionTitle: 'MATE IN 6+',
    topics: [
      {
        id: 'm6-grandmaster',
        title: 'Grandmaster Mating Attacks',
        stars: 5,
        totalLessons: 84,
        movesPerDrill: 6,
        boardPreset: 'opera',
        defaultGoalMove: '1. Bxf7+ Kxf7 2. Ne6!',
        defaultTip: 'Calculate deeply one forcing check at a time — cut off every King escape square.',
      },
    ],
  },
];

export function buildMateTopicLessons(
  topic: MateTopicItem,
  limit: number
): MateLessonItem[] {
  const result: MateLessonItem[] = [];
  const seeds = topic.seedLessons ?? [];

  for (let i = 0; i < Math.min(limit, topic.totalLessons); i++) {
    if (i < seeds.length) {
      result.push(seeds[i]);
    } else {
      const num = i + 1;
      const side: 'White' | 'Black' = num % 3 === 0 ? 'Black' : 'White';
      result.push({
        id: `${topic.id}-${num}`,
        index: num,
        title: `${topic.title} · ${num}`,
        side,
        outcome: 'Win',
        moves: topic.movesPerDrill,
        stars: topic.stars,
        status: 'NEW',
        goalMove: topic.defaultGoalMove,
        tip: topic.defaultTip,
      });
    }
  }
  return result;
}




