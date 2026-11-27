import { ASSETS, type AssetSpec } from './assets';

export interface ProductItem {
  slug: 'safe-circle' | 'fit-loop' | 'fashion-loop' | 'ttd';
  route: string;
  name: string;
  status: 'EXISTING PRODUCT' | 'IN DEVELOPMENT';
  heroHeadline: string;
  description: string;
  primaryImage: AssetSpec;
  secondaryImage?: AssetSpec;
  layoutSide: 'image-right' | 'image-left';
  pillars: string[];
  ctaLabel: string;
  liveUrl?: string;
  disclaimer?: string;
  highlights: { title: string; detail: string }[];
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'safe-circle',
    route: '/products/safe-circle',
    name: 'Safe Circle',
    status: 'EXISTING PRODUCT',
    heroHeadline: 'Safety, within reach.',
    description:
      'Explore our QR-based safety and emergency communication product.',
    primaryImage: ASSETS.safeCirclePrimary,
    secondaryImage: ASSETS.safeCircleSecondary,
    layoutSide: 'image-right',
    pillars: [
      'QR-based safety concept',
      'Explore the existing product',
      'Emergency communication direction',
    ],
    ctaLabel: 'Visit Safe Circle',
    liveUrl: 'https://safecircle-app-six.vercel.app/',
    highlights: [
      {
        title: 'Instant QR Emergency Scan',
        detail: 'Purpose-built QR identity cards designed for rapid access during urgent situations.',
      },
      {
        title: 'Clear Contact Routing',
        detail: 'Streamlines reaching designated emergency contacts without complex app friction.',
      },
      {
        title: 'Live Deployed Experience',
        detail: 'Available to explore directly through the active Safe Circle web application.',
      },
    ],
  },
  {
    slug: 'fit-loop',
    route: '/products/fit-loop',
    name: 'FIT LOOP',
    status: 'EXISTING PRODUCT',
    heroHeadline: 'Intelligence meets fitness.',
    description:
      'Discover our fitness technology product and the experience we are building.',
    primaryImage: ASSETS.fitLoopPrimary,
    secondaryImage: ASSETS.fitLoopSecondary,
    layoutSide: 'image-left',
    pillars: [
      'Fitness technology',
      'Explore the live product',
      'Discuss your fitness business needs',
    ],
    ctaLabel: 'Visit FIT LOOP',
    liveUrl: 'https://site-ebace95205304df49c01961791300674.freebuff.page/',
    highlights: [
      {
        title: 'Guided Training Experience',
        detail: 'Designed around consistent athletic routines, member engagement, and digital coaching.',
      },
      {
        title: 'Studio & Member Workflows',
        detail: 'Supports fitness operators looking to streamline scheduling and member retention.',
      },
      {
        title: 'Live Product Showcase',
        detail: 'Visit the live FIT LOOP site to experience the current product direction.',
      },
    ],
  },
  {
    slug: 'fashion-loop',
    route: '/products/fashion-loop',
    name: 'FASHION LOOP',
    status: 'IN DEVELOPMENT',
    heroHeadline: 'Fashion, reimagined.',
    description:
      'An upcoming fashion technology initiative exploring new digital experiences.',
    primaryImage: ASSETS.fashionLoopPrimary,
    secondaryImage: ASSETS.fashionLoopSecondary,
    layoutSide: 'image-right',
    pillars: [
      'Editorial fashion direction',
      'Digital commerce concepts',
      'Product development underway',
    ],
    ctaLabel: 'Enquire about this product',
    highlights: [
      {
        title: 'Editorial Discovery',
        detail: 'Blending high-impact visual presentation with practical shopping guidance.',
      },
      {
        title: 'Digital Commerce Foundations',
        detail: 'Exploring structured product discovery and conversational styling workflows.',
      },
      {
        title: 'Active Development',
        detail: 'Currently in active development at STIF AI with early partnership enquiries open.',
      },
    ],
  },
  {
    slug: 'ttd',
    route: '/products/ttd',
    name: 'TTD',
    status: 'IN DEVELOPMENT',
    heroHeadline: 'Heritage meets technology.',
    description:
      'An independent developing initiative related to Tirumala Tirupati Devasthanams.',
    primaryImage: ASSETS.ttd,
    layoutSide: 'image-left',
    pillars: [
      'Respect for heritage',
      'Digital service concepts',
      'No official affiliation implied',
    ],
    ctaLabel: 'Enquire about this project',
    disclaimer:
      'Independent STIF AI developing initiative. Not officially affiliated with, endorsed by, or authorized by Tirumala Tirupati Devasthanams or any government authority.',
    highlights: [
      {
        title: 'Cultural & Heritage Respect',
        detail: 'Approached with reverence for spiritual traditions and clarity for pilgrims and visitors.',
      },
      {
        title: 'Accessible Guidance Concepts',
        detail: 'Exploring multilingual informational workflows and structured visitor assistance.',
      },
      {
        title: 'Independent Concept Status',
        detail: 'In development by STIF AI with no official institutional or temple authorization implied.',
      },
    ],
  },
];
