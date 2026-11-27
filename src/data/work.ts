import { ASSETS, type AssetSpec } from './assets';

export interface WorkProjectItem {
  slug: 'tones-fashion' | 'fast-track-car-care' | 'svce';
  route: string;
  eyebrow: string;
  name: string;
  description: string;
  primaryImage: AssetSpec;
  secondaryImage: AssetSpec;
  layoutSide: 'image-right' | 'image-left';
  pillars: string[];
  externalLink: {
    label: string;
    url: string;
    type: 'reference-material' | 'live-website';
    note: string;
  };
  industryRoute: string;
}

export const WORK_PROJECTS: WorkProjectItem[] = [
  {
    slug: 'tones-fashion',
    route: '/work/tones-fashion',
    eyebrow: 'E-COMMERCE PROJECT',
    name: 'TONES FASHION',
    description: 'A fashion commerce project in our portfolio.',
    primaryImage: ASSETS.fashionLoopSecondary,
    secondaryImage: ASSETS.fashionLoopPrimary,
    layoutSide: 'image-right',
    pillars: [
      'Project reference supplied',
      'Actual project imagery pending approval',
      'Illustrative visuals, not client photographs',
    ],
    externalLink: {
      label: 'View Project Reference Material',
      url: 'https://drive.google.com/file/d/1bVDP4iFEkRqKBQjqTVUoGfoCCvveSk13/view?usp=sharing',
      type: 'reference-material',
      note: 'Supplied Google Drive project reference material (not a live storefront).',
    },
    industryRoute: '/industries/ecommerce',
  },
  {
    slug: 'fast-track-car-care',
    route: '/work/fast-track-car-care',
    eyebrow: 'AUTOMOTIVE PROJECT',
    name: 'Fast Track Car Care',
    description: 'An automotive care project in our portfolio.',
    primaryImage: ASSETS.automobileSecondary,
    secondaryImage: ASSETS.automobilePrimary,
    layoutSide: 'image-left',
    pillars: [
      'Project reference supplied',
      'Actual project imagery pending approval',
      'Illustrative visuals, not client photographs',
    ],
    externalLink: {
      label: 'View Project Reference Material',
      url: 'https://drive.google.com/file/d/1_9fo_jEgg78nLqIAJUgSktebY9nl386M/view',
      type: 'reference-material',
      note: 'Supplied Google Drive project reference material (not a live storefront).',
    },
    industryRoute: '/industries/automobile',
  },
  {
    slug: 'svce',
    route: '/work/svce',
    eyebrow: 'EDUCATION PROJECT',
    name: 'SVCE',
    description: 'An education website project in our portfolio.',
    primaryImage: ASSETS.educationSecondary,
    secondaryImage: ASSETS.educationPrimary,
    layoutSide: 'image-right',
    pillars: [
      'Project reference supplied',
      'Actual project imagery pending approval',
      'Illustrative visuals, not client photographs',
    ],
    externalLink: {
      label: 'Visit SVCE Project Preview',
      url: 'https://stifai-x-college.pages.dev/',
      type: 'live-website',
      note: 'External project build preview; public endorsement remains subject to institutional approval.',
    },
    industryRoute: '/industries/education',
  },
];
