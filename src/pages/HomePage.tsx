import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { Reveal, VioletWaveDivider } from '../components/Motion';
import { BoardSection } from '../components/BoardSection';
import { ContactSection } from '../components/ContactSection';
import { SOLUTIONS } from '../data/solutions';
import { PRODUCTS } from '../data/products';
import { INDUSTRIES } from '../data/industries';
import { WORK_PROJECTS } from '../data/work';
import { STRATEGY_STEPS } from '../data/strategy';
import { COMPANY } from '../data/company';
import { ASSETS } from '../data/assets';
import { usePageMeta } from '../hooks/usePageMeta';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const [activeStrategyIdx, setActiveStrategyIdx] = useState(0);

  usePageMeta({
    title: 'STIF AI — Autonomous AI Solutions, Agents & Products',
    description: COMPANY.about,
  });

  return (
    <div>
      {/* 01 & 02: Cinematic Hero + Animated Trusted Businesses Strip */}
      <HeroSection />

      {/* 03: AI Agents and Workflows */}
      <section className="section-block" aria-labelledby="solutions-heading">
        <div className="container solutions-overview">
          <Reveal>
            <h2 id="solutions-heading" className="solutions-overview__heading">
              We build what hasn&rsquo;t
              <br />
              been built <span className="text-violet">yet.</span>
            </h2>
            <p className="lead-copy solutions-overview__sub">
              Intelligent automations that transform how everybody operates into seamless and efficient processes.
            </p>
          </Reveal>

          <div className="solutions-cards-grid">
            {SOLUTIONS.map((sol, idx) => (
              <Reveal key={sol.slug} delayMs={idx * 90}>
                <Link to={sol.route} className="solution-card">
                  <img
                    src={sol.image.src}
                    alt={sol.image.alt}
                    className="solution-card__img"
                    loading="lazy"
                    style={{ objectPosition: sol.image.objectPosition }}
                  />
                  <div className="solution-card__scrim" aria-hidden="true" />
                  <div className="solution-card__body">
                    <h3 className="solution-card__title">{sol.title}</h3>
                    <div className="solution-card__rule" aria-hidden="true" />
                    <p className="solution-card__desc">{sol.shortDescription}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VioletWaveDivider flip />

      {/* 04: Products Showcase (Frame 07) */}
      <section className="section-block" aria-labelledby="products-heading">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow">HOME / PRODUCTS</span>
            <h2
              id="products-heading"
              className="display-heading"
              style={{ fontSize: 'clamp(2.05rem, 4vw, 3.2rem)', marginTop: 10, marginBottom: 10 }}
            >
              Intelligence. Built into products.
            </h2>
            <p className="lead-copy">Purpose-built ideas, from safety to fitness and beyond.</p>
          </Reveal>

          <div className="products-grid">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delayMs={idx * 80}>
                <Link to={product.route} className="product-card">
                  <img
                    src={product.primaryImage.src}
                    alt={product.primaryImage.alt}
                    className="product-card__img"
                    loading="lazy"
                    style={{ objectPosition: product.primaryImage.objectPosition }}
                  />
                  <div className="product-card__scrim" aria-hidden="true" />
                  <div className="product-card__body">
                    <span className="product-card__status">{product.status}</span>
                    <h3 className="product-card__title">{product.name}</h3>
                    <span className="product-card__cta">
                      <span>Explore product</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05: Industries Showcase (Frame 12) */}
      <section className="section-block" aria-labelledby="industries-heading">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow">HOME / INDUSTRIES</span>
            <h2
              id="industries-heading"
              className="display-heading"
              style={{ fontSize: 'clamp(2.05rem, 4vw, 3.2rem)', marginTop: 10, marginBottom: 10 }}
            >
              Intelligence across industries.
            </h2>
            <p className="lead-copy">Different challenges. One practical approach to AI.</p>
          </Reveal>

          <div className="industries-bento">
            {INDUSTRIES.map((industry, idx) => {
              const isWide = idx >= 4;
              return (
                <Link
                  key={industry.slug}
                  to={industry.route}
                  className={`industry-tile ${isWide ? 'industry-tile--wide' : ''}`}
                >
                  <img
                    src={industry.primaryImage.src}
                    alt={industry.primaryImage.alt}
                    className="industry-tile__img"
                    loading="lazy"
                    style={{ objectPosition: industry.primaryImage.objectPosition }}
                  />
                  <div className="industry-tile__scrim" aria-hidden="true" />
                  <div className="industry-tile__footer">
                    <span className="industry-tile__name">{industry.name}</span>
                    <ArrowUpRight size={16} className="text-violet" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06: Selected Work & Portfolio (Frame 20) */}
      <section className="section-block" aria-labelledby="work-heading">
        <div className="container">
          <Reveal className="section-header-split">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
              <div>
                <span className="eyebrow">HOME / OUR WORK</span>
                <h2
                  id="work-heading"
                  className="display-heading"
                  style={{ fontSize: 'clamp(2.05rem, 4vw, 3.2rem)', marginTop: 10, marginBottom: 10 }}
                >
                  Built for the real world.
                </h2>
                <p className="lead-copy">
                  Selected project references. Actual client visuals and publication permission pending.
                </p>
              </div>
              <Link to="/work" className="btn-ghost-pill">
                <span>View all work</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="work-grid-3">
            {WORK_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 90}>
                <Link to={project.route} className="work-card">
                  <img
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    className="work-card__img"
                    loading="lazy"
                    style={{ objectPosition: project.primaryImage.objectPosition }}
                  />
                  <div className="work-card__scrim" aria-hidden="true" />
                  <div className="work-card__body">
                    <span className="work-card__eyebrow">{project.eyebrow}</span>
                    <h3 className="work-card__title">{project.name}</h3>
                    <span className="product-card__cta">
                      <span>Project overview</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07: Our Strategy (Frame 24) */}
      <section className="section-block" aria-labelledby="strategy-heading">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow">HOME / STRATEGY</span>
            <h2
              id="strategy-heading"
              className="display-heading"
              style={{ fontSize: 'clamp(2.05rem, 4vw, 3.2rem)', marginTop: 10, marginBottom: 10 }}
            >
              From intelligence to impact.
            </h2>
            <p className="lead-copy">A practical process, designed around your business.</p>
          </Reveal>

          <div className="strategy-timeline-bar">
            {STRATEGY_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={`strategy-step ${activeStrategyIdx === idx ? 'strategy-step--active' : ''}`}
                onMouseEnter={() => setActiveStrategyIdx(idx)}
              >
                <div className="strategy-node">
                  <span className="strategy-node__dot" aria-hidden="true" />
                  <span className="strategy-node__num">{step.number}</span>
                </div>

                <div className="image-frame strategy-card-img">
                  <img
                    src={step.image.src}
                    alt={step.image.alt}
                    loading="lazy"
                    style={{ objectPosition: step.image.objectPosition }}
                  />
                </div>

                <h3 className="strategy-step__title">{step.title}</h3>
                <p className="strategy-step__short">{step.shortLine}</p>
                <p className="strategy-step__desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08: Why STIF AI */}
      <section className="section-block" aria-labelledby="why-heading">
        <div className="container">
          <Reveal className="section-header-split">
            <span className="eyebrow eyebrow--violet">WHY STIF AI</span>
            <h2
              id="why-heading"
              className="display-heading"
              style={{ fontSize: 'clamp(2.05rem, 4vw, 3.2rem)', marginTop: 10, marginBottom: 10 }}
            >
              Practical intelligence.{' '}
              <span className="text-violet">Real impact.</span>
            </h2>
            <p className="lead-copy">
              Honest engineering focused on client-specific automation that delivers measurable utility.
            </p>
          </Reveal>

          <div className="why-grid">
            {COMPANY.whyStifAi.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 60}>
                <article className="why-item">
                  <span className="why-item__num">{item.number}</span>
                  <h3 className="why-item__title">{item.title}</h3>
                  <p className="why-item__desc">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 09: Vision and Mission (Frame 25) */}
      <section className="section-block" aria-labelledby="vision-heading">
        <div className="container">
          <div className="vision-split">
            <Reveal>
              <span className="eyebrow">COMPANY / ABOUT</span>
              <h2
                id="vision-heading"
                className="display-heading"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginTop: 10, marginBottom: 16 }}
              >
                Practical intelligence.
                <br />
                <span className="text-violet">Real impact.</span>
              </h2>
              <p className="lead-copy">{COMPANY.about}</p>

              <div className="vision-block">
                <span className="vision-block__label">Vision</span>
                <p className="vision-block__text">{COMPANY.vision}</p>
              </div>

              <div className="vision-block">
                <span className="vision-block__label">Mission</span>
                <p className="vision-block__text">{COMPANY.mission}</p>
              </div>

              <div className="vision-meta-footer">
                EST. {COMPANY.established} / {COMPANY.operatingModel.toUpperCase()} / BENGALURU PLANNED
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="image-frame vision-media">
                <img
                  src={ASSETS.visionMission.src}
                  alt={ASSETS.visionMission.alt}
                  width={ASSETS.visionMission.width}
                  height={ASSETS.visionMission.height}
                  loading="lazy"
                  style={{ objectPosition: ASSETS.visionMission.objectPosition }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10: Board of Directors (Frame 26) */}
      <BoardSection />

      {/* 11: Contact & Project Enquiry (Frame 29) */}
      <ContactSection />
    </div>
  );
};
