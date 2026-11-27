import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { SplitShowcase } from '../components/SplitShowcase';
import { Reveal } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';
import './InternalPages.css';

export const IndustryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = INDUSTRIES.find((i) => i.slug === slug) ?? INDUSTRIES[0];
  const [activeNode, setActiveNode] = useState(0);

  usePageMeta({
    title: `${industry.name} AI Solutions — STIF AI`,
    description: industry.description,
  });

  return (
    <div>
      <section className="page-hero-section">
        <div className="container">
          <SplitShowcase
            breadcrumb={`INDUSTRIES / ${industry.name.toUpperCase()}`}
            statusLabel={industry.status}
            headline={industry.heroHeadline}
            description={industry.description}
            pillars={industry.pillars}
            primaryImage={industry.primaryImage}
            secondaryImage={industry.secondaryImage}
            layoutSide={industry.layoutSide}
            ctaLabel="Discuss your project"
            ctaHref="/contact"
            secondaryCta={
              industry.projectReference
                ? {
                    label: `Reference: ${industry.projectReference.name}`,
                    to: industry.projectReference.route,
                  }
                : undefined
            }
            disclaimer={industry.disclaimer}
            eagerImage
          />
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow">CHALLENGES &amp; CAPABILITIES</span>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginTop: 10 }}
            >
              Practical AI for {industry.name}.
            </h2>
          </Reveal>

          <div className="detail-grid-3" style={{ marginBottom: 42 }}>
            {industry.challenges.map((challenge, idx) => (
              <article key={challenge} className="detail-card">
                <span className="detail-card__step">CHALLENGE 0{idx + 1}</span>
                <p className="detail-card__text" style={{ color: 'var(--color-chrome-silver)' }}>
                  {challenge}
                </p>
              </article>
            ))}
          </div>

          <div className="detail-grid-3">
            {industry.capabilities.map((cap, idx) => (
              <article key={cap.title} className="detail-card">
                <span className="detail-card__step">CAPABILITY 0{idx + 1}</span>
                <h3 className="detail-card__title">{cap.title}</h3>
                <p className="detail-card__text">{cap.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow eyebrow--violet">WORKFLOW VISUALIZATION</span>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', marginTop: 10 }}
            >
              Interactive {industry.name} automation flow.
            </h2>
          </Reveal>

          <div className="workflow-interactive">
            <div className="workflow-tabs" role="tablist" aria-label={`${industry.name} workflow steps`}>
              {industry.workflowNodes.map((node, idx) => (
                <button
                  key={node.step}
                  type="button"
                  role="tab"
                  aria-selected={activeNode === idx}
                  className={`workflow-tab ${activeNode === idx ? 'workflow-tab--active' : ''}`}
                  onClick={() => setActiveNode(idx)}
                >
                  <span>
                    <strong className="text-violet" style={{ marginRight: 10 }}>
                      {node.step}
                    </strong>
                    {node.title}
                  </span>
                  <ArrowUpRight size={15} className="text-violet" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="workflow-stage-panel" role="tabpanel">
              <span className="detail-card__step">
                STAGE {industry.workflowNodes[activeNode]?.step}
              </span>
              <h3 className="detail-card__title" style={{ fontSize: '1.45rem' }}>
                {industry.workflowNodes[activeNode]?.title}
              </h3>
              <p className="lead-copy">{industry.workflowNodes[activeNode]?.output}</p>
            </div>
          </div>

          <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/contact" className="btn-lavender">
              <span>Start a {industry.name} enquiry</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            {industry.projectReference && (
              <Link to={industry.projectReference.route} className="btn-ghost-pill">
                <span>View {industry.projectReference.name}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
