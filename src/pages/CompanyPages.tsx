import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { COMPANY } from '../data/company';
import { BoardSection } from '../components/BoardSection';
import { ContactSection } from '../components/ContactSection';
import { usePageMeta } from '../hooks/usePageMeta';
import './HomePage.css';
import './InternalPages.css';

export const AboutPage: React.FC = () => {
  usePageMeta({
    title: 'About Us — STIF AI',
    description: COMPANY.about,
  });

  return (
    <div>
      <section className="page-hero-section">
        <div className="container">
          <div className="vision-split">
            <div>
              <span className="eyebrow">COMPANY / ABOUT</span>
              <span className="split-showcase__status" style={{ display: 'block', marginTop: 10 }}>
                WHY STIF AI
              </span>
              <h1
                className="display-heading"
                style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)', marginBottom: 16 }}
              >
                Practical intelligence.
                <br />
                <span className="text-violet">Real impact.</span>
              </h1>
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
                EST. {COMPANY.established} / {COMPANY.operatingModel.toUpperCase()} / BENGALURU, INDIA — PLANNED FUTURE OFFICE
              </div>
            </div>

            <div className="image-frame vision-media">
              <img
                src={ASSETS.visionMission.src}
                alt={ASSETS.visionMission.alt}
                width={ASSETS.visionMission.width}
                height={ASSETS.visionMission.height}
                loading="eager"
                style={{ objectPosition: ASSETS.visionMission.objectPosition }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header-split">
            <span className="eyebrow eyebrow--violet">OPERATING PRINCIPLES</span>
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.7rem)', marginTop: 10 }}
            >
              How we work with every client.
            </h2>
          </div>

          <div className="why-grid">
            {COMPANY.whyStifAi.map((item) => (
              <article key={item.number} className="why-item">
                <span className="why-item__num">{item.number}</span>
                <h3 className="why-item__title">{item.title}</h3>
                <p className="why-item__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BoardSection />
    </div>
  );
};

export const BoardPage: React.FC = () => {
  usePageMeta({
    title: 'Board of Directors — STIF AI',
    description: 'Meet the leadership of STIF AI: P Guru Reddy, P Surendra, and V Surendra.',
  });

  return <BoardSection showBio headingLevel="h1" />;
};

export const CareersPage: React.FC = () => {
  usePageMeta({
    title: 'Careers — STIF AI',
    description: 'Build what comes next with STIF AI. Express interest in working on practical AI solutions.',
  });

  const mailSubject = encodeURIComponent('STIF AI Careers — Expression of Interest');
  const mailBody = encodeURIComponent(
    'Hello STIF AI Team,\n\nI would like to express interest in collaborating or working with STIF AI.\n\nName:\nArea of expertise:\nPortfolio / LinkedIn:\nBrief introduction:'
  );

  return (
    <section className="page-hero-section">
      <div className="container">
        <div className="vision-split">
          <div>
            <span className="eyebrow">COMPANY / CAREERS</span>
            <h1
              className="display-heading"
              style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.6rem)', marginTop: 12, marginBottom: 16 }}
            >
              Build what
              <br />
              <span className="text-violet">comes next.</span>
            </h1>
            <p className="lead-copy" style={{ maxWidth: 480, marginBottom: 28 }}>
              Interested in working on practical AI solutions? Tell us about yourself and the work you want to do.
            </p>

            <a
              href={`mailto:${COMPANY.email}?subject=${mailSubject}&body=${mailBody}`}
              className="btn-lavender"
            >
              <Mail size={15} aria-hidden="true" />
              <span>Express interest by email</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <p style={{ marginTop: 18, fontSize: '0.84rem', color: 'var(--color-muted-text)' }}>
              No vacancies are currently advertised. Operating model: {COMPANY.operatingModel} ({COMPANY.plannedOffice}).
            </p>
          </div>

          <div className="image-frame vision-media">
            <img
              src={ASSETS.visionMission.src}
              alt={ASSETS.visionMission.alt}
              width={ASSETS.visionMission.width}
              height={ASSETS.visionMission.height}
              loading="eager"
              style={{ objectPosition: ASSETS.visionMission.objectPosition }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export const ContactPage: React.FC = () => {
  usePageMeta({
    title: 'Contact & Project Enquiry — STIF AI',
    description: "Let's build what comes next. Reach STIF AI via email, phone, or WhatsApp.",
  });

  return <ContactSection headingLevel="h1" />;
};

export const PrivacyPage: React.FC = () => {
  usePageMeta({
    title: 'Privacy Policy — STIF AI',
    description: 'Privacy Policy for the STIF AI corporate website.',
  });

  return (
    <section className="page-hero-section">
      <div className="container legal-article">
        <span className="eyebrow">LEGAL / PRIVACY POLICY</span>
        <h1
          className="display-heading"
          style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', marginTop: 12, marginBottom: 12 }}
        >
          Privacy Policy
        </h1>

        <div className="legal-notice-banner">
          Review Notice: This policy reflects the current static corporate website architecture and should undergo formal legal review prior to commercial publication.
        </div>

        <h2>1. Information You Choose to Share</h2>
        <p>
          This website does not store form submissions on a backend server or database. When you use the project enquiry form on our Contact page, your browser opens your local email client (mailto:{COMPANY.email}) or WhatsApp ({COMPANY.phone}) with the details you entered so you can review and send them directly.
        </p>

        <h2>2. Cookies &amp; Client-Side Storage</h2>
        <p>
          This website does not deploy third-party advertising trackers or behavioral cookies. Standard server access logs or font delivery requests (Google Fonts) may record technical connection metadata such as IP address and browser user agent.
        </p>

        <h2>3. External Links</h2>
        <p>
          Pages on this site link to external products and platforms including Safe Circle, FIT LOOP, LinkedIn, Instagram, WhatsApp, and Google Drive project references. Those external properties operate under their own privacy practices.
        </p>

        <h2>4. Contact for Privacy Questions</h2>
        <p>
          For any privacy-related questions regarding STIF AI, contact{' '}
          <a href={COMPANY.emailHref} className="text-violet">
            {COMPANY.email}
          </a>{' '}
          or{' '}
          <a href={COMPANY.phoneHref} className="text-violet">
            {COMPANY.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export const TermsPage: React.FC = () => {
  usePageMeta({
    title: 'Terms of Use — STIF AI',
    description: 'Terms of Use for the STIF AI corporate website.',
  });

  return (
    <section className="page-hero-section">
      <div className="container legal-article">
        <span className="eyebrow">LEGAL / TERMS OF USE</span>
        <h1
          className="display-heading"
          style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', marginTop: 12, marginBottom: 12 }}
        >
          Terms of Use
        </h1>

        <div className="legal-notice-banner">
          Review Notice: This document is tailored to the current STIF AI website scope and should be reviewed by legal counsel before final commercial launch.
        </div>

        <h2>1. Informational &amp; Concept Showcase Scope</h2>
        <p>
          Content on this website describes STIF AI&rsquo;s AI solutions, active products (Safe Circle, FIT LOOP), and initiatives in development (FASHION LOOP, TTD). Descriptions of developing products and industry concepts are informational and do not constitute binding service guarantees.
        </p>

        <h2>2. Illustrative Imagery &amp; Third-Party References</h2>
        <p>
          Portfolio references (including TONES FASHION, Fast Track Car Care, and SVCE) and developing product pages use illustrative user-supplied visuals where official client photography or publication approvals are pending.
        </p>

        <h2>3. No Regulated Advisory or Official Affiliation</h2>
        <p>
          Nothing on this website constitutes regulated financial, investment, medical, or legal advice. The TTD developing initiative is an independent STIF AI concept and implies no official authorization from Tirumala Tirupati Devasthanams or any government body.
        </p>

        <h2>4. Governing Contact</h2>
        <p>
          STIF AI (Established 2026; Remote; Bengaluru, India planned) can be reached at{' '}
          <a href={COMPANY.emailHref} className="text-violet">
            {COMPANY.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export const NotFoundPage: React.FC = () => {
  usePageMeta({
    title: 'Page Not Found — STIF AI',
    description: 'The requested STIF AI page could not be found.',
  });

  return (
    <section className="container not-found-box">
      <span className="eyebrow eyebrow--violet">404 / ROUTE NOT FOUND</span>
      <h1
        className="display-heading"
        style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginTop: 12, marginBottom: 14 }}
      >
        This route doesn&rsquo;t exist.
      </h1>
      <p className="lead-copy" style={{ maxWidth: 500, marginBottom: 28 }}>
        The page you requested may have moved or does not exist. Explore STIF AI solutions, products, or return to the homepage.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <Link to="/" className="btn-lavender">
          <span>Back to Home</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link to="/contact" className="btn-ghost-pill">
          <span>Get in Touch</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};
