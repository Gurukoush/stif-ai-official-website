import { ASSETS, type AssetSpec } from './assets';

export interface IndustryItem {
  slug:
    | 'ecommerce'
    | 'healthcare'
    | 'education'
    | 'retail'
    | 'automobile'
    | 'fitness'
    | 'wealth-management';
  route: string;
  name: string;
  status: 'EXISTING WORK' | 'DEVELOPING';
  heroHeadline: string;
  description: string;
  primaryImage: AssetSpec;
  secondaryImage?: AssetSpec;
  layoutSide: 'image-right' | 'image-left';
  pillars: string[];
  projectReference?: {
    name: string;
    route: string;
    note: string;
  };
  disclaimer?: string;
  challenges: string[];
  capabilities: { title: string; detail: string }[];
  workflowNodes: { step: string; title: string; output: string }[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'ecommerce',
    route: '/industries/ecommerce',
    name: 'E-commerce',
    status: 'EXISTING WORK',
    heroHeadline: 'Commerce, made intelligent.',
    description:
      'Make digital shopping simpler with practical AI automation.',
    primaryImage: ASSETS.ecommerce,
    layoutSide: 'image-right',
    pillars: [
      'Product discovery and enquiry support',
      'Order-related assistance',
      'Customer engagement workflows',
    ],
    projectReference: {
      name: 'TONES FASHION',
      route: '/work/tones-fashion',
      note: 'Fashion commerce project reference in our portfolio.',
    },
    challenges: [
      'High volume of repetitive product sizing, availability, and order-status enquiries.',
      'Shoppers dropping off when catalog navigation feels slow or overwhelming.',
      'Delayed post-purchase support outside standard business hours.',
    ],
    capabilities: [
      { title: 'AI Shopping Assistant', detail: 'Guides shoppers toward relevant items based on intent and preferences.' },
      { title: 'Order Enquiry Automation', detail: 'Answers tracking, exchange, and policy questions instantly.' },
      { title: 'Engagement Handoffs', detail: 'Routes high-intent or bespoke requests directly to store teams.' },
    ],
    workflowNodes: [
      { step: '01', title: 'Shopper Query', output: 'Understands product style, size, or order question' },
      { step: '02', title: 'Catalog Match', output: 'Surfaces matching items or order guidance' },
      { step: '03', title: 'Conversion & Support', output: 'Completes checkout help or routes to team' },
    ],
  },
  {
    slug: 'healthcare',
    route: '/industries/healthcare',
    name: 'Healthcare',
    status: 'DEVELOPING',
    heroHeadline: 'More time for care.',
    description:
      'Build practical administrative AI around patient journeys and hospital operations.',
    primaryImage: ASSETS.healthcarePrimary,
    secondaryImage: ASSETS.healthcareSecondary,
    layoutSide: 'image-left',
    pillars: [
      'Appointment coordination',
      'Patient enquiry assistance',
      'Administrative workflow support',
    ],
    disclaimer:
      'Illustrative science and community visuals only. Proposed administrative workflow automation; does not provide clinical diagnosis or medical advice.',
    challenges: [
      'Front-desk staff overwhelmed by routine scheduling and department enquiry calls.',
      'Manual intake coordination slowing down patient onboarding.',
      'Fragmented communication between reception and administrative departments.',
    ],
    capabilities: [
      { title: 'Proposed AI Reception', detail: 'Handles routine clinic timings, doctor availability, and visit preparation questions.' },
      { title: 'Appointment Coordination', detail: 'Guides patients through slot requests, rescheduling, and reminders.' },
      { title: 'Hospital Workflow Support', detail: 'Structures non-clinical administrative requests for faster staff follow-up.' },
    ],
    workflowNodes: [
      { step: '01', title: 'Patient Enquiry', output: 'Captures visit type, department, and timing preference' },
      { step: '02', title: 'Schedule Check', output: 'Coordinates proposed appointment window' },
      { step: '03', title: 'Reception Handoff', output: 'Confirms administrative details with staff oversight' },
    ],
  },
  {
    slug: 'education',
    route: '/industries/education',
    name: 'Education',
    status: 'EXISTING WORK',
    heroHeadline: 'A smarter campus experience.',
    description:
      'Make institutional information and student support more accessible.',
    primaryImage: ASSETS.educationPrimary,
    secondaryImage: ASSETS.educationSecondary,
    layoutSide: 'image-right',
    pillars: [
      'Student information assistants',
      'Admissions enquiry support',
      'Institutional knowledge access',
    ],
    projectReference: {
      name: 'SVCE',
      route: '/work/svce',
      note: 'Education web project reference in our portfolio.',
    },
    disclaimer:
      'Illustrative academic imagery; not verified SVCE campus photography.',
    challenges: [
      'Prospective students and parents waiting for answers during peak admissions windows.',
      'Important campus notices and academic schedules buried across multiple pages.',
      'Repetitive administrative questions consuming faculty and office hours.',
    ],
    capabilities: [
      { title: 'Admissions Enquiry Assistant', detail: 'Answers program, eligibility, and campus information questions 24 × 7.' },
      { title: 'Student Support Desk', detail: 'Helps students quickly locate timetables, forms, and department contacts.' },
      { title: 'Institutional Knowledge Search', detail: 'Unifies handbooks and notices into fast, accurate responses.' },
    ],
    workflowNodes: [
      { step: '01', title: 'Student Question', output: 'Identifies admissions, department, or campus topic' },
      { step: '02', title: 'Verified Lookup', output: 'Retrieves structured institutional details' },
      { step: '03', title: 'Guided Next Step', output: 'Provides direct link or admissions office contact' },
    ],
  },
  {
    slug: 'retail',
    route: '/industries/retail',
    name: 'Retail',
    status: 'DEVELOPING',
    heroHeadline: 'Retail that responds.',
    description:
      'Help retail teams connect customer engagement with day-to-day operations.',
    primaryImage: ASSETS.retailPrimary,
    secondaryImage: ASSETS.retailSecondary,
    layoutSide: 'image-left',
    pillars: [
      'Customer engagement',
      'Product discovery',
      'Inventory and process assistance',
    ],
    challenges: [
      'Store teams balancing in-person service with incoming digital customer enquiries.',
      'Manual stock checks and fragmented product availability updates.',
      'Inconsistent follow-ups on customer reservations and local store queries.',
    ],
    capabilities: [
      { title: 'Storefront Enquiry Automation', detail: 'Answers branch hours, stock availability, and product spec queries.' },
      { title: 'Staff Inventory Assistant', detail: 'Helps associates look up SKU details and replenishment status quickly.' },
      { title: 'Omnichannel Follow-up', detail: 'Connects online interest directly to in-store pickup or WhatsApp support.' },
    ],
    workflowNodes: [
      { step: '01', title: 'Customer Interest', output: 'Captures item request and preferred branch' },
      { step: '02', title: 'Inventory Assist', output: 'Checks product specification and availability flow' },
      { step: '03', title: 'Store Connection', output: 'Hands off reservation or enquiry to retail staff' },
    ],
  },
  {
    slug: 'automobile',
    route: '/industries/automobile',
    name: 'Automobile',
    status: 'EXISTING WORK',
    heroHeadline: 'Precision in every interaction.',
    description:
      'Bring intelligent assistance to service enquiries and automotive operations.',
    primaryImage: ASSETS.automobilePrimary,
    secondaryImage: ASSETS.automobileSecondary,
    layoutSide: 'image-right',
    pillars: [
      'Service booking assistance',
      'Customer enquiry handling',
      'Workflow coordination',
    ],
    projectReference: {
      name: 'Fast Track Car Care',
      route: '/work/fast-track-car-care',
      note: 'Automotive care project reference in our portfolio.',
    },
    challenges: [
      'Service bay bookings and maintenance enquiries arriving continuously by phone and chat.',
      'Customers needing quick clarity on detailing, periodic service packages, and timings.',
      'Manual coordination between front-desk intake and workshop schedules.',
    ],
    capabilities: [
      { title: 'Service Booking Assistant', detail: 'Captures vehicle model, required care package, and preferred slot.' },
      { title: 'Package & Enquiry Guidance', detail: 'Explains car care options clearly before the customer visits.' },
      { title: 'Workshop Workflow Sync', detail: 'Delivers clean, structured job requests to the service team.' },
    ],
    workflowNodes: [
      { step: '01', title: 'Vehicle Intake', output: 'Collects car details and requested care service' },
      { step: '02', title: 'Package Match', output: 'Shares service scope and timing expectations' },
      { step: '03', title: 'Bay Scheduling', output: 'Routes booking details to workshop coordinator' },
    ],
  },
  {
    slug: 'fitness',
    route: '/industries/fitness',
    name: 'Fitness & Wellness',
    status: 'EXISTING WORK',
    heroHeadline: 'Move business forward.',
    description:
      'Help fitness businesses make scheduling and customer engagement more efficient.',
    primaryImage: ASSETS.fitLoopSecondary,
    secondaryImage: ASSETS.fitLoopPrimary,
    layoutSide: 'image-left',
    pillars: [
      'Scheduling assistance',
      'Member engagement',
      'Business operations support',
    ],
    projectReference: {
      name: 'FIT LOOP',
      route: '/products/fit-loop',
      note: 'STIF AI live fitness technology product.',
    },
    challenges: [
      'Studios managing trial enquiries, class timings, and renewals manually.',
      'Members losing momentum without timely, structured guidance.',
      'Coaches spending too much time on repetitive scheduling coordination.',
    ],
    capabilities: [
      { title: 'Trial & Class Scheduling', detail: 'Guides prospective members to suitable sessions and onboarding.' },
      { title: 'Member Engagement Flows', detail: 'Supports consistent check-ins, program details, and renewals.' },
      { title: 'Studio Operations Support', detail: 'Keeps front-desk enquiries organized without manual follow-up gaps.' },
    ],
    workflowNodes: [
      { step: '01', title: 'Member Goal', output: 'Understands fitness focus and schedule preferences' },
      { step: '02', title: 'Session Routing', output: 'Recommends classes or training pathway' },
      { step: '03', title: 'Ongoing Retention', output: 'Supports check-ins and studio staff coordination' },
    ],
  },
  {
    slug: 'wealth-management',
    route: '/industries/wealth-management',
    name: 'Wealth Management',
    status: 'DEVELOPING',
    heroHeadline: 'Clarity in complexity.',
    description:
      'Explore responsible automation for financial information and administrative workflows.',
    primaryImage: ASSETS.wealthPrimary,
    secondaryImage: ASSETS.wealthSecondary,
    layoutSide: 'image-right',
    pillars: [
      'Document processing',
      'Information retrieval and reporting',
      'Administrative workflow support',
    ],
    disclaimer:
      'Administrative and document-workflow automation only. STIF AI does not provide regulated investment advisory, portfolio management, or financial advice.',
    challenges: [
      'Advisory teams spending hours organizing client onboarding documents and intake packets.',
      'Time-consuming retrieval across internal policy notes and reporting templates.',
      'Manual preparation of meeting summaries and administrative follow-up checklists.',
    ],
    capabilities: [
      { title: 'Document Intake & Extraction', detail: 'Organizes and structures administrative paperwork for advisor review.' },
      { title: 'Internal Knowledge Retrieval', detail: 'Surfaces internal process documents and compliance checklists rapidly.' },
      { title: 'Reporting Support', detail: 'Compiles formatted administrative summaries while keeping human advisors in control.' },
    ],
    workflowNodes: [
      { step: '01', title: 'Document Intake', output: 'Validates completeness of submitted forms' },
      { step: '02', title: 'Structured Summary', output: 'Extracts key administrative fields for review' },
      { step: '03', title: 'Advisor Handoff', output: 'Prepares organized summary for licensed team' },
    ],
  },
];
