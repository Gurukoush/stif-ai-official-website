/**
 * Verified runtime asset paths matching ASSET_MAPPING.md.
 * All 28 content images are copied byte-for-byte from STIF_AI_Antigravity_Asset_Pack/assets/
 * into public/assets/. Reference PNGs are excluded from runtime distribution.
 */

export interface AssetSpec {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
  illustrative?: boolean;
}

/**
 * Clean cinematic Hero background extracted from STIF-AI-Hero-Final-Reference.png
 * (1672 x 746) with embedded typography, navigation, buttons, and cursor graphics removed.
 */
export const HERO_CLEAN_BACKGROUND_PATH: string = '/assets/hero-background.png';

export const ASSETS = {
  heroPortrait: {
    src: '/assets/download.jpg',
    alt: 'Reflective silver fashion-tech portrait representing STIF AI visual identity',
    width: 736,
    height: 1104,
    objectPosition: '50% 58%',
    illustrative: true,
  },
  aiService: {
    src: '/assets/k2.jpg',
    alt: 'Robotic hand holding an illuminated neural network brain representing AI for Service',
    width: 626,
    height: 626,
    objectPosition: '50% 42%',
    illustrative: true,
  },
  aiWork: {
    src: '/assets/k3.jpg',
    alt: 'Illuminated hand writing digital code with a fountain pen representing AI for Work',
    width: 736,
    height: 1313,
    objectPosition: '50% 48%',
    illustrative: true,
  },
  aiProcess: {
    src: '/assets/k4.jpg',
    alt: 'Cybernetic and holographic hands connecting across systems representing AI for Process',
    width: 736,
    height: 1104,
    objectPosition: '50% 45%',
    illustrative: true,
  },
  safeCirclePrimary: {
    src: '/assets/safe-circle-1.png',
    alt: 'Safe Circle QR-based safety and emergency communication mobile interface concept',
    width: 1132,
    height: 1390,
    objectPosition: '50% 45%',
    illustrative: true,
  },
  safeCircleSecondary: {
    src: '/assets/safe-circle-2.jpg',
    alt: 'Connected safety network wave visualization for Safe Circle',
    width: 735,
    height: 549,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  fitLoopPrimary: {
    src: '/assets/fit-loop-1.jpg',
    alt: 'Focused athlete resting between gym sets representing FIT LOOP fitness technology',
    width: 736,
    height: 1104,
    objectPosition: '50% 22%',
    illustrative: true,
  },
  fitLoopSecondary: {
    src: '/assets/fit-loop-2.jpg',
    alt: 'Athlete training with battle ropes representing Fitness & Wellness AI',
    width: 736,
    height: 1104,
    objectPosition: '50% 25%',
    illustrative: true,
  },
  fashionLoopPrimary: {
    src: '/assets/fashion-loop-1.jpg',
    alt: 'Dynamic editorial fashion model with particle dispersion representing FASHION LOOP',
    width: 680,
    height: 1020,
    objectPosition: '50% 24%',
    illustrative: true,
  },
  fashionLoopSecondary: {
    src: '/assets/fashion-loop-2.jpg',
    alt: 'Contemporary editorial fashion portrait representing fashion AI and TONES FASHION concept',
    width: 736,
    height: 1104,
    objectPosition: '50% 20%',
    illustrative: true,
  },
  ttd: {
    src: '/assets/ttd.jpg',
    alt: 'Tirupati temple heritage montage representing TTD developing initiative',
    width: 736,
    height: 1308,
    objectPosition: '50% 42%',
    illustrative: true,
  },
  ecommerce: {
    src: '/assets/ecommerce.jpg',
    alt: 'Digital shopping cart with glowing data streams representing E-commerce AI',
    width: 736,
    height: 981,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  healthcarePrimary: {
    src: '/assets/healthcare-1.jpg',
    alt: 'Molecular and scientific network structure illustrating Healthcare AI',
    width: 736,
    height: 1226,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  healthcareSecondary: {
    src: '/assets/healthcare-2.jpg',
    alt: 'People using mobile connectivity in a community setting illustrating patient enquiry workflows',
    width: 720,
    height: 1280,
    objectPosition: '50% 35%',
    illustrative: true,
  },
  educationPrimary: {
    src: '/assets/education-1.jpg',
    alt: 'Campus students standing together with admissions document illustrating Education AI',
    width: 736,
    height: 736,
    objectPosition: '50% 35%',
    illustrative: true,
  },
  educationSecondary: {
    src: '/assets/education-2.jpg',
    alt: 'Overhead view of students collaborating with laptops on campus steps',
    width: 736,
    height: 1308,
    objectPosition: '50% 45%',
    illustrative: true,
  },
  retailPrimary: {
    src: '/assets/retail-1.jpg',
    alt: 'Modern retail store interior with shoppers and customer service counter',
    width: 736,
    height: 736,
    objectPosition: '50% 40%',
    illustrative: true,
  },
  retailSecondary: {
    src: '/assets/retail-2.jpg',
    alt: 'Retail manager reviewing inventory and operations on laptop',
    width: 736,
    height: 736,
    objectPosition: '50% 30%',
    illustrative: true,
  },
  automobilePrimary: {
    src: '/assets/automobile-1.jpg',
    alt: 'Sleek dark sports car profile with rain droplets representing Automobile AI',
    width: 736,
    height: 1308,
    objectPosition: '50% 55%',
    illustrative: true,
  },
  automobileSecondary: {
    src: '/assets/automobile-2.jpg',
    alt: 'Dark performance automobile headlight detail representing Fast Track Car Care concept',
    width: 736,
    height: 1308,
    objectPosition: '50% 45%',
    illustrative: true,
  },
  wealthPrimary: {
    src: '/assets/wealth-1.jpg',
    alt: 'Glass hourglass over financial candlestick charts representing Wealth Management AI',
    width: 675,
    height: 1200,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  wealthSecondary: {
    src: '/assets/wealth-2.jpg',
    alt: 'Illuminated upward financial growth chart over city skyline',
    width: 736,
    height: 977,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  discover: {
    src: '/assets/discover.jpg',
    alt: 'Digital wireframe head profile representing Strategy Step 01 Discover',
    width: 736,
    height: 963,
    objectPosition: '50% 40%',
    illustrative: true,
  },
  design: {
    src: '/assets/design.jpg',
    alt: 'Glowing upward analytical path representing Strategy Step 02 Design',
    width: 736,
    height: 736,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  deploy: {
    src: '/assets/deploy.jpg',
    alt: 'Precision target ring illuminated in blue-violet representing Strategy Step 03 Deploy',
    width: 736,
    height: 736,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  optimize: {
    src: '/assets/optimize.jpg',
    alt: 'Magnifying glass inspecting glowing data particles representing Strategy Step 04 Optimize',
    width: 735,
    height: 420,
    objectPosition: '50% 50%',
    illustrative: true,
  },
  visionMission: {
    src: '/assets/vision-mission.jpg',
    alt: 'Team collaborating around an illuminated holographic data display for STIF AI Vision and Mission',
    width: 736,
    height: 736,
    objectPosition: '50% 38%',
    illustrative: true,
  },
  contact: {
    src: '/assets/contact.jpg',
    alt: 'Glowing wireframe telephone receiver representing STIF AI project contact',
    width: 736,
    height: 1308,
    objectPosition: '50% 50%',
    illustrative: true,
  },
} as const satisfies Record<string, AssetSpec>;
