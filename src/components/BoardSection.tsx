import React from 'react';
import { COMPANY } from '../data/company';
import './BoardSection.css';

interface BoardSectionProps {
  showBio?: boolean;
  headingLevel?: 'h1' | 'h2';
  eyebrow?: string;
}

export const BoardSection: React.FC<BoardSectionProps> = ({
  showBio = false,
  headingLevel = 'h2',
  eyebrow = 'COMPANY / BOARD OF DIRECTORS',
}) => {
  const HeadingTag = headingLevel;

  return (
    <section className="section-block" aria-labelledby="board-heading">
      <div className="container">
        <div className="section-header-split">
          <span className="eyebrow">{eyebrow}</span>
          <HeadingTag
            id="board-heading"
            className="display-heading"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', marginTop: 12, marginBottom: 12 }}
          >
            The minds behind the intelligence.
          </HeadingTag>
          <p className="lead-copy">
            Meet the leadership of STIF AI. Official photographs to follow.
          </p>
        </div>

        <div className="board-grid">
          {COMPANY.leadership.map((leader) => (
            <article key={leader.id} className="board-card">
              <div className="board-portrait-frame">
                {leader.portraitPath ? (
                  <img
                    src={leader.portraitPath}
                    alt={`${leader.name} — ${leader.role}`}
                    className="board-portrait-img"
                    loading="lazy"
                  />
                ) : (
                  <>
                    <svg className="board-rings" viewBox="0 0 320 320" aria-hidden="true">
                      <circle cx="160" cy="160" r="68" fill="none" stroke="rgba(197,163,245,0.22)" />
                      <circle cx="160" cy="160" r="96" fill="none" stroke="rgba(197,163,245,0.16)" />
                      <circle cx="160" cy="160" r="124" fill="none" stroke="rgba(197,163,245,0.11)" />
                      <circle cx="160" cy="160" r="152" fill="none" stroke="rgba(197,163,245,0.06)" />
                    </svg>
                    <span className="board-initials" aria-hidden="true">
                      {leader.initials}
                    </span>
                    <span className="board-placeholder-note">Portrait to be added</span>
                  </>
                )}
              </div>

              <div className="board-meta">
                <h3 className="board-meta__name">{leader.name}</h3>
                <p className="board-meta__role">{leader.role}</p>
                {showBio && <p className="board-meta__bio">{leader.bio}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
