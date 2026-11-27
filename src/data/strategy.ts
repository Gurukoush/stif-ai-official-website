import { ASSETS, type AssetSpec } from './assets';

export interface StrategyStep {
  number: string;
  title: string;
  shortLine: string;
  description: string;
  image: AssetSpec;
}

export const STRATEGY_STEPS: StrategyStep[] = [
  {
    number: '01',
    title: 'Discover',
    shortLine: 'Understand the problem.',
    description:
      "Understand the client's requirements, workflows and operational challenges.",
    image: ASSETS.discover,
  },
  {
    number: '02',
    title: 'Design',
    shortLine: 'Build the right solution.',
    description: 'Build practical, client-specific AI solutions.',
    image: ASSETS.design,
  },
  {
    number: '03',
    title: 'Deploy',
    shortLine: 'Connect it to your workflow.',
    description: 'Integrate intelligent solutions into existing business systems.',
    image: ASSETS.deploy,
  },
  {
    number: '04',
    title: 'Optimize',
    shortLine: 'Improve through feedback.',
    description: 'Monitor results, gather feedback and continuously improve.',
    image: ASSETS.optimize,
  },
];
