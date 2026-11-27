import { SOLUTIONS } from './solutions';
import { PRODUCTS } from './products';
import { INDUSTRIES } from './industries';
import { WORK_PROJECTS } from './work';
import { ASSETS } from './assets';

export interface SearchEntry {
  id: string;
  title: string;
  category: 'Solutions' | 'Products' | 'Industries' | 'Our Work' | 'Company';
  subtitle: string;
  route: string;
  thumbnail: string;
  keywords: string[];
}

export const SEARCH_INDEX: SearchEntry[] = [
  ...SOLUTIONS.map((s) => ({
    id: `solution-${s.slug}`,
    title: s.title,
    category: 'Solutions' as const,
    subtitle: s.shortDescription,
    route: s.route,
    thumbnail: s.image.src,
    keywords: ['solution', 'ai', s.slug, ...s.pillars],
  })),
  ...PRODUCTS.map((p) => ({
    id: `product-${p.slug}`,
    title: p.name,
    category: 'Products' as const,
    subtitle: `${p.status === 'EXISTING PRODUCT' ? 'Existing Product' : 'In Development'} — ${p.description}`,
    route: p.route,
    thumbnail: p.primaryImage.src,
    keywords: ['product', p.name.toLowerCase(), p.heroHeadline.toLowerCase(), ...p.pillars],
  })),
  ...INDUSTRIES.map((ind) => ({
    id: `industry-${ind.slug}`,
    title: ind.name,
    category: 'Industries' as const,
    subtitle: `${ind.status === 'EXISTING WORK' ? 'Existing Work' : 'Developing'} — ${ind.description}`,
    route: ind.route,
    thumbnail: ind.primaryImage.src,
    keywords: ['industry', ind.name.toLowerCase(), ...ind.pillars],
  })),
  ...WORK_PROJECTS.map((w) => ({
    id: `work-${w.slug}`,
    title: w.name,
    category: 'Our Work' as const,
    subtitle: `${w.eyebrow} — ${w.description}`,
    route: w.route,
    thumbnail: w.primaryImage.src,
    keywords: ['work', 'portfolio', w.name.toLowerCase(), w.eyebrow.toLowerCase()],
  })),
  {
    id: 'work-overview',
    title: 'Our Work & Portfolio',
    category: 'Our Work',
    subtitle: 'Built for the real world — Selected project references & live builds',
    route: '/work',
    thumbnail: ASSETS.fashionLoopSecondary.src,
    keywords: ['portfolio', 'work', 'tones fashion', 'fast track', 'svce', 'safe circle', 'fit loop'],
  },
  {
    id: 'company-about',
    title: 'About STIF AI',
    category: 'Company',
    subtitle: 'Practical intelligence. Real impact. Vision, mission & Bengaluru plans.',
    route: '/company/about',
    thumbnail: ASSETS.visionMission.src,
    keywords: ['about', 'vision', 'mission', 'bengaluru', 'remote', '2026'],
  },
  {
    id: 'company-board',
    title: 'Board of Directors',
    category: 'Company',
    subtitle: 'P Guru Reddy, P Surendra, V Surendra — Leadership of STIF AI',
    route: '/company/board-of-directors',
    thumbnail: ASSETS.visionMission.src,
    keywords: ['board', 'directors', 'leadership', 'guru reddy', 'surendra', 'ceo', 'cvo', 'md'],
  },
  {
    id: 'company-careers',
    title: 'Careers',
    category: 'Company',
    subtitle: 'Build what comes next — Express interest in working with STIF AI',
    route: '/company/careers',
    thumbnail: ASSETS.visionMission.src,
    keywords: ['careers', 'jobs', 'hiring', 'work with us'],
  },
  {
    id: 'company-contact',
    title: 'Contact & Project Enquiry',
    category: 'Company',
    subtitle: "Let's build what comes next — Email, phone & WhatsApp enquiry",
    route: '/contact',
    thumbnail: ASSETS.contact.src,
    keywords: ['contact', 'demo', 'email', 'whatsapp', 'phone', 'enquiry'],
  },
];
