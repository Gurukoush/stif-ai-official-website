import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { WORK_PROJECTS } from '../data/work';
import { PRODUCTS } from '../data/products';
import { Reveal } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';
import './HomePage.css';
import './InternalPages.css';

export const WorkPage: React.FC = () => {
  const liveProducts = PRODUCTS.filter((p) => p.status === 'EXISTING PRODUCT');

  usePageMeta({
    title: 'Our Work & Portfolio — STIF AI',
    description:
      'Selected project references and live AI products built by STIF AI: TONES FASHION, Fast Track Car Care, SVCE, Safe Circle, and FIT LOOP.',
  });

  return (
    <div>
      <section className="page-hero-section">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow">HOME / OUR WORK</span>
            <h1
              className="display-heading"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.5rem)', marginTop: 10, marginBottom: 12 }}
            >
              Built for the real world.
            </h1>
            <p className="lead-copy" style={{ maxWidth: 680 }}>
              Selected project references and live STIF AI products. Client photography and public endorsement permissions are clearly marked where pending.
            </p>
          </Reveal>

          <div className="work-grid-3">
            {WORK_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 80}>
                <Link to={project.route} className="work-card">
                  <img
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    className="work-card__img"
                    loading="eager"
                    style={{ objectPosition: project.primaryImage.objectPosition }}
                  />
                  <div className="work-card__scrim" aria-hidden="true" />
                  <div className="work-card__body">
                    <span className="work-card__eyebrow">{project.eyebrow}</span>
                    <h2 className="work-card__title">{project.name}</h2>
                    <span className="product-card__cta">
                      <span>Project overview</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="artwork-caption">
            Illustrative Artwork / User-Supplied Imagery — Not Actual Client Screenshots
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow eyebrow--violet">LIVE STIF AI PRODUCTS</span>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.7rem)', marginTop: 10 }}
            >
              Active product deployments.
            </h2>
          </Reveal>

          <div className="detail-grid-3" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {liveProducts.map((product) => (
              <article key={product.slug} className="editorial-card">
                <div className="image-frame" style={{ aspectRatio: '16 / 10', borderRadius: 0, border: 0 }}>
                  <img
                    src={product.primaryImage.src}
                    alt={product.primaryImage.alt}
                    loading="lazy"
                    style={{ objectPosition: product.primaryImage.objectPosition }}
                  />
                </div>
                <div style={{ padding: 26 }}>
                  <span className="detail-card__step">{product.status}</span>
                  <h3 className="detail-card__title" style={{ fontSize: '1.45rem' }}>
                    {product.name}
                  </h3>
                  <p className="detail-card__text" style={{ marginBottom: 20 }}>
                    {product.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <Link to={product.route} className="btn-lavender">
                      <span>Explore {product.name}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                    {product.liveUrl && (
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost-pill"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
