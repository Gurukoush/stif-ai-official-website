import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { COMPANY } from '../data/company';
import { NAV_GROUPS } from '../data/navigation';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-hero-band">
          <div>
            <h2 className="footer-hero-band__heading">
              Let&rsquo;s build what
              <br />
              <span className="text-violet">comes next.</span>
            </h2>
            <p className="footer-hero-band__sub">
              {COMPANY.about}
            </p>
            <Link to="/contact" className="btn-lavender">
              <span>Get in Touch</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="footer-visual-panel">
            <img
              src={ASSETS.contact.src}
              alt={ASSETS.contact.alt}
              loading="lazy"
              style={{ objectPosition: ASSETS.contact.objectPosition }}
            />
          </div>
        </div>

        <div className="footer-directory">
          {NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="footer-col__title">{group.label}</h3>
              <ul className="footer-col__list">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="footer-col__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
                {group.id === 'company' && (
                  <li>
                    <Link to="/contact" className="footer-col__link">
                      Contact
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <div>
            <Link to="/" className="footer-brand-large" aria-label="STIF AI">
              <span className="brand-wordmark__stif">STIF </span>
              <span className="brand-wordmark__ai">AI</span>
            </Link>
            <div className="footer-copyright">
              &copy; {COMPANY.established} {COMPANY.name} &middot; {COMPANY.operatingModel} &middot; {COMPANY.plannedOffice}
            </div>
          </div>

          <div className="footer-contact-center">
            <a href={COMPANY.emailHref}>{COMPANY.email}</a>
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </div>

          <div className="footer-meta-right">
            <div className="footer-inline-links">
              <a href={COMPANY.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <span aria-hidden="true">&middot;</span>
              <a href={COMPANY.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <span aria-hidden="true">&middot;</span>
              <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
            <div className="footer-inline-links">
              <Link to="/privacy">Privacy Policy</Link>
              <span aria-hidden="true">&middot;</span>
              <Link to="/terms">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
