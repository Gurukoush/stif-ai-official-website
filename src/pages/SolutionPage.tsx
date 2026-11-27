import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SOLUTIONS } from '../data/solutions';
import { SplitShowcase } from '../components/SplitShowcase';
import { Reveal } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';
import './InternalPages.css';

export const SolutionPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const solution = SOLUTIONS.find((s) => s.slug === slug) ?? SOLUTIONS[0];
  const [activeStep, setActiveStep] = useState(0);

  usePageMeta({
    title: `${solution.title} — STIF AI`,
    description: solution.shortDescription,
  });

  const isImageLeft = solution.slug === 'work';

  return (
    <div>
      <section className="page-hero-section">
        <div className="container">
          <SplitShowcase
            breadcrumb={`SOLUTIONS / ${solution.eyebrow}`}
            statusLabel={solution.eyebrow}
            headline={solution.heroHeadline}
            description={solution.shortDescription}
            pillars={solution.pillars}
            primaryImage={solution.image}
            layoutSide={isImageLeft ? 'image-left' : 'image-right'}
            ctaLabel="Get Demo"
            ctaHref="/contact"
            eagerImage
          />
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow eyebrow--violet">AUTOMATION WORKFLOW</span>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginTop: 10 }}
            >
              How {solution.title} operates in practice.
            </h2>
          </Reveal>

          <div className="workflow-interactive">
            <div className="workflow-tabs" role="tablist" aria-label="Workflow steps">
              {solution.workflowSteps.map((ws, idx) => (
                <button
                  key={ws.step}
                  type="button"
                  role="tab"
                  aria-selected={activeStep === idx}
                  className={`workflow-tab ${activeStep === idx ? 'workflow-tab--active' : ''}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <span>
                    <strong className="text-violet" style={{ marginRight: 10 }}>
                      {ws.step}
                    </strong>
                    {ws.label}
                  </span>
                  <ArrowUpRight size={15} className="text-violet" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="workflow-stage-panel" role="tabpanel">
              <span className="detail-card__step">
                STEP {solution.workflowSteps[activeStep]?.step}
              </span>
              <h3 className="detail-card__title" style={{ fontSize: '1.45rem' }}>
                {solution.workflowSteps[activeStep]?.label}
              </h3>
              <p className="lead-copy">{solution.workflowSteps[activeStep]?.detail}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow">BUSINESS USE CASES</span>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginTop: 10 }}
            >
              Practical deployment areas.
            </h2>
          </Reveal>

          <div className="detail-grid-3">
            {solution.useCases.map((uc, idx) => (
              <article key={uc.title} className="detail-card">
                <span className="detail-card__step">0{idx + 1}</span>
                <h3 className="detail-card__title">{uc.title}</h3>
                <p className="detail-card__text">{uc.summary}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 36 }}>
            <Link to="/contact" className="btn-lavender">
              <span>Discuss {solution.title}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
