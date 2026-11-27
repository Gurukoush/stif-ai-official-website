import { ASSETS, type AssetSpec } from './assets';

export interface SolutionItem {
  slug: 'service' | 'work' | 'process';
  route: string;
  eyebrow: string;
  title: string;
  heroHeadline: string;
  shortDescription: string;
  image: AssetSpec;
  pillars: string[];
  workflowSteps: { step: string; label: string; detail: string }[];
  useCases: { title: string; summary: string }[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: 'service',
    route: '/solutions/service',
    eyebrow: 'AI FOR SERVICE',
    title: 'AI for Service',
    heroHeadline: 'Service that never sleeps.',
    shortDescription:
      'Provide 24 × 7 customer support with AI that understands and takes action.',
    image: ASSETS.aiService,
    pillars: [
      'Understand customer requests',
      'Respond across channels',
      'Escalate when human help is needed',
    ],
    workflowSteps: [
      {
        step: '01',
        label: 'Intent Understanding',
        detail: 'Parse customer questions across chat, email, and enquiry touchpoints with business context.',
      },
      {
        step: '02',
        label: 'Grounded Action',
        detail: 'Look up order details, service availability, or product guidance from approved business records.',
      },
      {
        step: '03',
        label: 'Clean Human Handoff',
        detail: 'Route complex or sensitive cases to your team with a concise conversation summary.',
      },
    ],
    useCases: [
      {
        title: 'Always-on Enquiry Triage',
        summary: 'Answer recurring product, pricing, and appointment questions instantly at any hour.',
      },
      {
        title: 'Multi-channel Customer Assistance',
        summary: 'Maintain consistent tone and accurate answers across web chat, WhatsApp, and email.',
      },
      {
        title: 'Structured Escalation Routing',
        summary: 'Ensure exceptions reach the right specialist with full context instead of dead-end bots.',
      },
    ],
  },
  {
    slug: 'work',
    route: '/solutions/work',
    eyebrow: 'AI FOR WORK',
    title: 'AI for Work',
    heroHeadline: 'Make room for meaningful work.',
    shortDescription:
      'Help employees get things done faster with intelligent AI assistants.',
    image: ASSETS.aiWork,
    pillars: [
      'Find relevant information',
      'Assist repetitive daily tasks',
      'Support people in their decisions',
    ],
    workflowSteps: [
      {
        step: '01',
        label: 'Knowledge Retrieval',
        detail: 'Locate procedures, catalog specs, and internal reference material in seconds.',
      },
      {
        step: '02',
        label: 'Drafting & Preparation',
        detail: 'Prepare structured summaries, client follow-ups, and operational checklists for review.',
      },
      {
        step: '03',
        label: 'Human-in-the-Loop Control',
        detail: 'Keep team members in command of every final approval and external communication.',
      },
    ],
    useCases: [
      {
        title: 'Internal Knowledge Copilot',
        summary: 'Give staff fast, accurate answers across policies, SOPs, and service manuals.',
      },
      {
        title: 'Administrative Task Relief',
        summary: 'Summarize long threads, format updates, and reduce manual data entry.',
      },
      {
        title: 'Decision Support Briefs',
        summary: 'Turn scattered operational notes into clear action summaries for managers.',
      },
    ],
  },
  {
    slug: 'process',
    route: '/solutions/process',
    eyebrow: 'AI FOR PROCESS',
    title: 'AI for Process',
    heroHeadline: 'Systems that work together.',
    shortDescription:
      'Connect multiple systems to execute workflows without manual intervention.',
    image: ASSETS.aiProcess,
    pillars: [
      'Connect business tools',
      'Orchestrate repeatable tasks',
      'Review, monitor and improve',
    ],
    workflowSteps: [
      {
        step: '01',
        label: 'System Connectivity',
        detail: 'Link forms, spreadsheets, CRM records, and notification channels into one flow.',
      },
      {
        step: '02',
        label: 'Autonomous Execution',
        detail: 'Trigger validation, categorization, and handoffs automatically as new requests arrive.',
      },
      {
        step: '03',
        label: 'Auditability & Monitoring',
        detail: 'Track every automated step with clear logs and fallback alerts for edge cases.',
      },
    ],
    useCases: [
      {
        title: 'Lead & Enquiry Routing',
        summary: 'Capture inbound requests, classify by industry, and route directly to the right owner.',
      },
      {
        title: 'Back-office Synchronization',
        summary: 'Keep operational trackers, booking queues, and reporting sheets aligned automatically.',
      },
      {
        title: 'Document Intake Pipelines',
        summary: 'Extract structured fields from incoming business documents for faster review.',
      },
    ],
  },
];
