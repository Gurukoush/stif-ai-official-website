export interface NavLinkItem {
  label: string;
  to: string;
  subtitle?: string;
}

export interface NavGroup {
  id: 'solutions' | 'products' | 'industries' | 'company';
  label: string;
  items: NavLinkItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'solutions',
    label: 'Solutions',
    items: [
      { label: 'AI for Service', to: '/solutions/service', subtitle: '24 × 7 autonomous customer support' },
      { label: 'AI for Work', to: '/solutions/work', subtitle: 'Intelligent employee assistants' },
      { label: 'AI for Process', to: '/solutions/process', subtitle: 'Cross-system workflow orchestration' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    items: [
      { label: 'Safe Circle', to: '/products/safe-circle', subtitle: 'QR-based safety communication' },
      { label: 'TTD', to: '/products/ttd', subtitle: 'Heritage & digital service concept' },
      { label: 'FIT LOOP', to: '/products/fit-loop', subtitle: 'Fitness technology product' },
      { label: 'FASHION LOOP', to: '/products/fashion-loop', subtitle: 'Fashion technology initiative' },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    items: [
      { label: 'E-commerce', to: '/industries/ecommerce' },
      { label: 'Healthcare', to: '/industries/healthcare' },
      { label: 'Education', to: '/industries/education' },
      { label: 'Retail', to: '/industries/retail' },
      { label: 'Automobile', to: '/industries/automobile' },
      { label: 'Fitness & Wellness', to: '/industries/fitness' },
      { label: 'Wealth Management', to: '/industries/wealth-management' },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    items: [
      { label: 'About Us', to: '/company/about' },
      { label: 'Our Work', to: '/work' },
      { label: 'Careers', to: '/company/careers' },
      { label: 'Board of Directors', to: '/company/board-of-directors' },
    ],
  },
];
