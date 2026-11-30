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

export interface DesignOption {
  id: string;
  number: number;
  label: string;
  image: string;
}

export interface CustomGameOption {
  id: string;
  name: string;
  tagline: string;
}

export interface TokenColorOption {
  id: string;
  name: string;
  swatch: string;
  isGlitter?: boolean;
  border?: string;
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
export const GOOGLE_FORM_URL = 'https://forms.gle/ptGTtnSDEkUG14xa9';

const BASE = import.meta.env.BASE_URL;

export const SIGNATURE_GAMES: GameItem[] = [
  {
    id: 'tic-tac-toe',
    name: 'Magnetic Tic-Tac-Toe',
    tagline: 'Built right into the tin lid',
    description:
      'Play anywhere without losing a piece! The inside of the tin lid doubles as a raised magnetic Tic-Tac-Toe board with smooth magnetic tokens.',
    players: '2 Players',
    image: `${BASE}images/tic-tac-toe.jpg`,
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
    image: `${BASE}images/finger-twister.jpg`,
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
    image: `${BASE}images/mini-cards.jpg`,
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
    image: `${BASE}images/mini-dominoes.jpg`,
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

// Google Form Q1: 47 Main Box Designs
export const MAIN_DESIGNS: DesignOption[] = Array.from({ length: 47 }, (_, i) => ({
  id: `design-${i + 1}`,
  number: i + 1,
  label: `Option ${i + 1}`,
  image: `${BASE}images/designs/d${i + 1}.jpg`,
}));

// Google Form Q2: 21 "Make it special" Designs + 3 New Charm Options
const CHARM_LABELS: Record<number, string> = {
  22: 'Hearts Charm',
  23: 'Gold Star Charm',
  24: 'Crochet Bee Charm',
};

export const SPECIAL_DESIGNS: DesignOption[] = Array.from({ length: 24 }, (_, i) => {
  const num = i + 1;
  return {
    id: `special-${num}`,
    number: num,
    label: CHARM_LABELS[num] ? `Option ${num} • ${CHARM_LABELS[num]}` : `Option ${num}`,
    image: `${BASE}images/designs/s${num}.jpg`,
  };
});

// Google Form Q4: "What game's? Choose up to 4!"
export const CUSTOM_GAME_OPTIONS: CustomGameOption[] = [
  { id: 'snakes-and-ladders', name: 'Snakes and ladders', tagline: 'Classic climb & slide board' },
  { id: 'finger-twister', name: 'Finger twister', tagline: 'Mat + Finger & Color dice' },
  { id: 'dominos', name: 'Dominos', tagline: 'Mini double-six tile set' },
  { id: 'card-deck', name: 'Card deck', tagline: 'Full 52-card mini deck' },
  { id: 'tic-tac-toe', name: 'Tic tac toe', tagline: 'Magnetic lid board + tokens' },
  { id: 'chess', name: 'Chess', tagline: 'Compact pocket chess set' },
  { id: 'sticky-notes-pen', name: 'Sticky notes and a pen', tagline: 'Pocket notes & doodles' },
];

// Google Form Q5: "If you chose Tic tac toe... what colour tokens? Choose two."
export const TOKEN_COLOR_OPTIONS: TokenColorOption[] = [
  { id: 'glitter-red', name: 'Glitter red', swatch: '#d9264e', isGlitter: true },
  { id: 'glitter-green', name: 'Glitter green', swatch: '#1c9c6b', isGlitter: true },
  { id: 'glitter-purple', name: 'Glitter purple', swatch: '#8a35b8', isGlitter: true },
  { id: 'gold', name: 'Gold', swatch: '#e5b23a' },
  { id: 'silver', name: 'Silver', swatch: '#c5cbd3' },
  { id: 'clear', name: 'Clear', swatch: '#f5f8fa', border: '#b8c4d0' },
  { id: 'black', name: 'Black', swatch: '#241b20' },
  { id: 'green', name: 'Green', swatch: '#228b5b' },
  { id: 'blue', name: 'Blue', swatch: '#2563eb' },
  { id: 'red', name: 'Red', swatch: '#dc2626' },
  { id: 'yellow', name: 'Yellow', swatch: '#facc15' },
];

export const FAQS = [
  {
    q: 'What is the difference between Ready-Made and Custom boxes?',
    a: 'Our Ready-Made Box (4.9 BHD) comes pre-packed with 4 signature games (Magnetic Tic-Tac-Toe, Finger Twister, Mini Card Deck, and Mini Dominoes). Our Personalized Box (5.4 BHD) lets you pick from 47 outer designs, 21 special designs, custom text, up to 4 games (including Snakes & Ladders, Chess, or Sticky Notes & Pen), and 2 Tic-Tac-Toe token colors!',
  },
  {
    q: 'How big is the Game Pop box?',
    a: 'It is truly pocket-sized — roughly 9.5 cm × 6 cm × 2 cm, about the size of a mint tin. It slips easily into jeans pockets, mini handbags, and carry-on pouches.',
  },
  {
    q: 'How do I place an order in Bahrain?',
    a: 'Customize your box (or add a Ready-Made box) to your Bag, enter your Order Name and WhatsApp number, then copy your order summary and DM @games4u.j on Instagram to confirm delivery or pickup in Bahrain.',
  },
  {
    q: 'Can I order custom boxes for birthday party favors or Eid gifts?',
    a: 'Yes! We love doing custom party favors, bridesmaid/bestie boxes, and event gifts with matching designs and custom text. Just mention the quantity when you DM @games4u.j.',
  },
];
