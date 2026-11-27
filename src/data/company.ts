export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  initials: string;
  portraitPath: string | null;
  bio: string;
}

export const COMPANY = {
  name: 'STIF AI',
  established: 2026,
  operatingModel: 'Remote',
  plannedOffice: 'Bengaluru, India — planned',
  email: 'stif.ai777@gmail.com',
  phone: '+91 9618597220',
  phoneHref: 'tel:+919618597220',
  emailHref: 'mailto:stif.ai777@gmail.com',
  whatsappUrl: 'https://wa.me/919618597220',
  linkedinUrl: 'https://www.linkedin.com/in/guruprasad777/',
  instagramUrl: 'https://www.instagram.com/stif_ai_/',
  plannedDomains: ['stifai.com', 'stifai.in'],
  domainPurchased: false,
  about:
    "STIF AI builds AI agents, AI assistants, and custom AI solutions tailored to each client's requirements. We help businesses automate work and solve real problems with practical AI that actually works, with our own products to follow.",
  vision:
    'To make practical AI accessible to every business, so companies of any size can put AI agents to work.',
  mission:
    "To design and deliver reliable AI agents, assistants, and solutions that fit each client's needs, saving them time and cost through honest, transparent work.",
  whyStifAi: [
    {
      number: '01',
      title: 'Client-specific AI solutions',
      description: 'Built around your actual operational requirements rather than generic off-the-shelf templates.',
    },
    {
      number: '02',
      title: 'Practical automation',
      description: 'Focused on workflows that reliably eliminate repetitive manual tasks across teams.',
    },
    {
      number: '03',
      title: 'Reliable implementation',
      description: 'Engineered with clear fallbacks, structured handoffs, and maintainable system integration.',
    },
    {
      number: '04',
      title: 'Transparent communication',
      description: 'Honest scope, realistic timelines, and direct collaboration from discovery through deployment.',
    },
    {
      number: '05',
      title: 'Human-centered technology',
      description: 'AI assistants designed to empower employees and customers while preserving human oversight.',
    },
    {
      number: '06',
      title: 'Continuous improvement',
      description: 'Ongoing monitoring, feedback loops, and iterative refinement as your business evolves.',
    },
  ],
  trustedBusinesses: [
    { name: 'TONES FASHION', category: 'E-Commerce Project Reference', href: '/work/tones-fashion' },
    { name: 'Fast Track Car Care', category: 'Automotive Project Reference', href: '/work/fast-track-car-care' },
    { name: 'FIT LOOP', category: 'Fitness Technology Product', href: '/products/fit-loop' },
    { name: 'SVCE', category: 'Education Project Reference', href: '/work/svce' },
  ],
  leadership: [
    {
      id: 'p-guru-reddy',
      name: 'P GURU REDDY',
      role: 'Founder & CEO',
      shortRole: 'Founder & CEO',
      initials: 'PG',
      portraitPath: null, // Independently replaceable once official portrait is supplied
      bio: 'Leads STIF AI product direction, autonomous AI architecture, and client solution delivery.',
    },
    {
      id: 'p-surendra',
      name: 'P SURENDRA',
      role: 'Chief Visionary Officer (CVO)',
      shortRole: 'Chief Visionary Officer',
      initials: 'PS',
      portraitPath: null, // Independently replaceable once official portrait is supplied
      bio: 'Shapes long-term strategic direction, industry expansion, and practical AI accessibility.',
    },
    {
      id: 'v-surendra',
      name: 'V SURENDRA',
      role: 'Managing Director (MD)',
      shortRole: 'Managing Director',
      initials: 'VS',
      portraitPath: null, // Independently replaceable once official portrait is supplied
      bio: 'Oversees business operations, client partnerships, and scalable delivery standards.',
    },
  ] satisfies LeadershipMember[],
} as const;
