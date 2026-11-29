export interface GameItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  players: string;
  image: string;
  highlights: string[];
  quickRules: string[];
  badgeColor: string;
}

export interface TinDesignOption {
  id: string;
  name: string;
  color: string;
  accent: string;
  finish: string;
}

export interface LidPatternOption {
  id: string;
  name: string;
  previewClass: string;
  bg: string;
}

export interface PieceColorOption {
  id: string;
  name: string;
  playerOne: string;
  playerTwo: string;
}

export interface BoxPreset {
  id: string;
  label: string;
  tinId: string;
  lidId: string;
  pieceId: string;
  games: string[];
  sampleName: string;
}

export interface CartItem {
  id: string;
  type: 'ready-made' | 'custom';
  title: string;
  priceBHD: number;
  quantity: number;
  details: string[];
}

export const READY_MADE_PRICE_BHD = 4.9;
export const CUSTOM_BOX_PRICE_BHD = 5.4;
export const INSTAGRAM_HANDLE = 'games4u.j';
export const INSTAGRAM_URL = 'https://www.instagram.com/games4u.j/';

export const SIGNATURE_GAMES: GameItem[] = [
  {
    id: 'tic-tac-toe',
    name: 'Magnetic Tic-Tac-Toe',
    tagline: 'Built right into the tin lid',
    description:
      'Play anywhere without losing a piece! The inside of the tin lid doubles as a raised magnetic Tic-Tac-Toe board with smooth magnetic tokens.',
    players: '2 Players',
    image: `${import.meta.env.BASE_URL}images/tic-tac-toe.jpg`,
    highlights: [
      'Sticks securely even in cars or flights',
      '10 magnetic tokens (5 per player)',
      'Confetti or custom lid pattern',
    ],
    quickRules: [
      'Each player picks a magnet color (5 pieces each).',
      'Take turns placing one magnet on the 3×3 lid grid.',
      'First to line up 3 in a row (horizontal, vertical, or diagonal) wins!',
    ],
    badgeColor: '#e0437f',
  },
  {
    id: 'finger-twister',
    name: 'Finger Twister',
    tagline: 'Roll the dice & twist your fingers',
    description:
      'A hilarious pocket-sized party challenge! Roll the Finger Die and the Color Die, then place your finger on the matching dot without slipping.',
    players: '2–4 Players',
    image: `${import.meta.env.BASE_URL}images/finger-twister.jpg`,
    highlights: [
      'Foldable 5-color Finger Twister mat',
      'Custom Finger Die + Color Die',
      'Instant laughs at cafes & gatherings',
    ],
    quickRules: [
      'Unfold the color-dot mat on any table.',
      'Roll both dice: one names the finger, one names the color.',
      'Keep every placed finger down — if a finger slips or lifts, you are out!',
    ],
    badgeColor: '#e56347',
  },
  {
    id: 'mini-cards',
    name: 'Mini Card Deck',
    tagline: 'Full 52-card deck in miniature',
    description:
      'Every classic card game fits in your palm — Spoons, Speed, Go Fish, Crazy Eights, or Solitaire, tucked inside its own mini King of Hearts box.',
    players: '1–6 Players',
    image: `${import.meta.env.BASE_URL}images/mini-cards.jpg`,
    highlights: [
      'Complete 52 cards + jokers',
      'Crisp, easy-to-read mini print',
      'Compact tuck box included',
    ],
    quickRules: [
      'Great for 2-player Speed, Go Fish, or Crazy Eights.',
      'Use 1-card-draw Solitaire when traveling solo.',
      'Slide the deck back into its mini tuck box before closing the tin.',
    ],
    badgeColor: '#21867a',
  },
  {
    id: 'mini-dominoes',
    name: 'Mini Dominoes',
    tagline: 'Classic tile-matching in a sleek case',
    description:
      'A full set of crisp white mini domino tiles packed inside a sleek black DOMINO sleeve. Stack, match, or topple them on any cafe table.',
    players: '2–4 Players',
    image: `${import.meta.env.BASE_URL}images/mini-dominoes.jpg`,
    highlights: [
      'Full 28-tile double-six set',
      'Protective black storage sleeve',
      'Satisfying tactile click',
    ],
    quickRules: [
      'Each player draws 5–7 tiles face-down.',
      'Match open pip numbers on either end of the chain.',
      'First player to empty their hand wins the round!',
    ],
    badgeColor: '#6d2e5c',
  },
];

export const EXTRA_CUSTOM_GAMES = [
  {
    id: 'mini-dice',
    name: 'Mini Dice & Yahtzee Pad',
    tagline: 'Roll & score anywhere',
  },
  {
    id: 'truth-dare',
    name: 'Pocket Truth or Dare',
    tagline: '20 mini prompt cards',
  },
];

export const TIN_DESIGNS: TinDesignOption[] = [
  {
    id: 'blush-pink',
    name: 'Blush Pink',
    color: '#ffd1e3',
    accent: '#e0437f',
    finish: 'Matte Pastel',
  },
  {
    id: 'hot-berry',
    name: 'Berry Pop',
    color: '#e0437f',
    accent: '#ffffff',
    finish: 'Glossy Pink',
  },
  {
    id: 'classic-silver',
    name: 'Classic Silver',
    color: '#d8dde3',
    accent: '#3b1728',
    finish: 'Brushed Metal',
  },
  {
    id: 'lavender-dream',
    name: 'Lavender Dream',
    color: '#e3d5ff',
    accent: '#6d2e5c',
    finish: 'Matte Pastel',
  },
  {
    id: 'mint-sorbet',
    name: 'Mint Sorbet',
    color: '#cceee6',
    accent: '#21867a',
    finish: 'Matte Pastel',
  },
  {
    id: 'butter-cream',
    name: 'Butter Cream',
    color: '#fff1c9',
    accent: '#b45309',
    finish: 'Warm Matte',
  },
];

export const LID_PATTERNS: LidPatternOption[] = [
  {
    id: 'confetti',
    name: 'Signature Confetti',
    previewClass: 'confetti-pattern',
    bg: '#fffbfc',
  },
  {
    id: 'pink-gingham',
    name: 'Pink Gingham',
    previewClass: 'gingham-pattern',
    bg: '#ffe5ef',
  },
  {
    id: 'polka-hearts',
    name: 'Blush Polka',
    previewClass: 'polka-pattern',
    bg: '#fff0f6',
  },
  {
    id: 'minimal-cream',
    name: 'Minimal Cream',
    previewClass: 'cream-pattern',
    bg: '#fffaf5',
  },
];

export const PIECE_COLORS: PieceColorOption[] = [
  {
    id: 'plum-teal',
    name: 'Plum & Teal',
    playerOne: '#5c1d4c',
    playerTwo: '#1c4d4a',
  },
  {
    id: 'pink-coral',
    name: 'Pink & Coral',
    playerOne: '#e0437f',
    playerTwo: '#e56347',
  },
  {
    id: 'berry-gold',
    name: 'Berry & Honey',
    playerOne: '#8f2254',
    playerTwo: '#d99b26',
  },
];

export const BOX_PRESETS: BoxPreset[] = [
  {
    id: 'bestie-pink',
    label: 'Bestie Pink Gift',
    tinId: 'blush-pink',
    lidId: 'pink-gingham',
    pieceId: 'pink-coral',
    games: ['tic-tac-toe', 'finger-twister', 'mini-cards', 'truth-dare'],
    sampleName: 'Besties',
  },
  {
    id: 'cafe-date',
    label: 'Cozy Café Date',
    tinId: 'butter-cream',
    lidId: 'confetti',
    pieceId: 'plum-teal',
    games: ['tic-tac-toe', 'mini-cards', 'mini-dominoes', 'mini-dice'],
    sampleName: 'Coffee & Play',
  },
  {
    id: 'flight-kit',
    label: 'Travel & Flight Kit',
    tinId: 'classic-silver',
    lidId: 'minimal-cream',
    pieceId: 'plum-teal',
    games: ['tic-tac-toe', 'mini-cards', 'mini-dominoes', 'mini-dice'],
    sampleName: 'Carry-On Kit',
  },
  {
    id: 'party-favor',
    label: 'Eid / Party Favor',
    tinId: 'hot-berry',
    lidId: 'polka-hearts',
    pieceId: 'berry-gold',
    games: ['tic-tac-toe', 'finger-twister', 'mini-cards', 'mini-dominoes'],
    sampleName: 'Eid Mubarak',
  },
];

export const FAQS = [
  {
    q: 'What is the difference between Ready-Made and Custom boxes?',
    a: 'Our Ready-Made Box (4.9 BHD) comes pre-packed with all 4 signature games (Magnetic Tic-Tac-Toe, Finger Twister, Mini Card Deck, and Mini Dominoes) in our signature confetti-lid pocket tin. Our Personalized Box (5.4 BHD) lets you choose the outside tin color, inside lid pattern, which games go inside, magnet colors, and a custom name or message on the box!',
  },
  {
    q: 'How big is the Game Pop box?',
    a: 'It is truly pocket-sized — roughly 9.5 cm × 6 cm × 2 cm, about the size of a mint tin. It slips easily into jeans pockets, mini handbags, and carry-on pouches.',
  },
  {
    q: 'How do I place an order in Bahrain?',
    a: 'Add your Ready-Made or Custom box to the Bag on this site, choose Delivery or Pickup, then click "Copy Order & DM @games4u.j". It copies your exact selections so you can paste them straight into our Instagram DMs to confirm!',
  },
  {
    q: 'Can I order custom boxes for birthday party favors or Eid gifts?',
    a: 'Yes! We love doing custom party favors, bridesmaid/bestie boxes, and event gifts with matching names and themes. Just mention the quantity when you DM @games4u.j.',
  },
];
