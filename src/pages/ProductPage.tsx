import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, QrCode } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { SplitShowcase } from '../components/SplitShowcase';
import { Reveal } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';
import './InternalPages.css';

export const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  usePageMeta({
    title: `${product.name} — STIF AI Products`,
    description: product.description,
  });

  return (
    <div>
      <section className="page-hero-section">
        <div className="container">
          <SplitShowcase
            breadcrumb={`PRODUCTS / ${product.name.toUpperCase()}`}
            statusLabel={product.status}
            headline={product.heroHeadline}
            description={product.description}
            pillars={product.pillars}
            primaryImage={product.primaryImage}
            secondaryImage={product.secondaryImage}
            layoutSide={product.layoutSide}
            ctaLabel={product.ctaLabel}
            ctaHref={product.liveUrl ?? '/contact'}
            ctaExternal={Boolean(product.liveUrl)}
            secondaryCta={
              product.liveUrl ? { label: 'Enquire with STIF AI', to: '/contact' } : undefined
            }
            disclaimer={product.disclaimer}
            eagerImage
          />
        </div>
      </section>

      {product.slug === 'safe-circle' && (
        <section className="section-block" style={{ paddingTop: 12 }}>
          <div className="container">
            <div className="qr-concept-box">
              <div className="qr-card-frame" aria-label="Safe Circle QR safety concept illustration">
                <QrCode size={118} strokeWidth={1.6} />
              </div>
              <div>
                <span className="eyebrow eyebrow--violet">QR EMERGENCY ARCHITECTURE</span>
                <h2
                  className="display-heading"
                  style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)', marginTop: 8, marginBottom: 10 }}
                >
                  Scan-ready safety communication.
                </h2>
                <p className="lead-copy" style={{ marginBottom: 18 }}>
                  Safe Circle pairs scannable QR identifiers with immediate emergency contact routing so responders or bystanders can reach designated contacts fast.
                </p>
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-pill"
                  >
                    <span>Open Live Safe Circle App</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section-block">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow">PRODUCT DIRECTION</span>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginTop: 10 }}
            >
              Key dimensions of {product.name}.
            </h2>
          </Reveal>

          <div className="detail-grid-3">
            {product.highlights.map((item, idx) => (
              <article key={item.title} className="detail-card">
                <span className="detail-card__step">0{idx + 1}</span>
                <h3 className="detail-card__title">{item.title}</h3>
                <p className="detail-card__text">{item.detail}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <Link to="/contact" className="btn-lavender">
              <span>Discuss {product.name}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
