import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { WORK_PROJECTS } from '../data/work';
import { SplitShowcase } from '../components/SplitShowcase';
import { usePageMeta } from '../hooks/usePageMeta';
import './InternalPages.css';

export const WorkDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = WORK_PROJECTS.find((w) => w.slug === slug) ?? WORK_PROJECTS[0];

  usePageMeta({
    title: `${project.name} — STIF AI Portfolio`,
    description: project.description,
  });

  return (
    <section className="page-hero-section">
      <div className="container">
        <SplitShowcase
          breadcrumb={`OUR WORK / ${project.name.toUpperCase()}`}
          statusLabel="PORTFOLIO CONCEPT"
          headline={project.name}
          description={project.description}
          pillars={project.pillars}
          primaryImage={project.primaryImage}
          secondaryImage={project.secondaryImage}
          layoutSide={project.layoutSide}
          ctaLabel="Project enquiry"
          ctaHref="/contact"
          secondaryCta={{
            label: project.externalLink.label,
            to: project.industryRoute,
          }}
          disclaimer={project.externalLink.note}
          eagerImage
        />

        <div
          className="detail-card"
          style={{
            marginTop: 40,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <span className="detail-card__step">
              {project.externalLink.type === 'live-website'
                ? 'EXTERNAL BUILD PREVIEW'
                : 'SUPPLIED REFERENCE MATERIAL'}
            </span>
            <p className="detail-card__text">{project.externalLink.note}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href={project.externalLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-pill"
            >
              <span>{project.externalLink.label}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <Link to="/work" className="btn-ghost-pill">
              <span>All Portfolio Projects</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
