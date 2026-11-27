import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { AssetSpec } from '../data/assets';
import './SplitShowcase.css';

interface SplitShowcaseProps {
  breadcrumb: string;
  statusLabel?: string;
  headline: string;
  description: string;
  pillars: string[];
  primaryImage: AssetSpec;
  secondaryImage?: AssetSpec;
  layoutSide?: 'image-right' | 'image-left';
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
  secondaryCta?: { label: string; to: string };
  disclaimer?: string;
  eagerImage?: boolean;
}

export const SplitShowcase: React.FC<SplitShowcaseProps> = ({
  breadcrumb,
  statusLabel,
  headline,
  description,
  pillars,
  primaryImage,
  secondaryImage,
  layoutSide = 'image-right',
  ctaLabel,
  ctaHref,
  ctaExternal = false,
  secondaryCta,
  disclaimer,
  eagerImage = false,
}) => {
  const isImageLeft = layoutSide === 'image-left';

  return (
    <div className={`split-showcase ${isImageLeft ? 'split-showcase--image-left' : ''}`}>
      <div className="split-showcase__content">
        <span className="eyebrow split-showcase__eyebrow">{breadcrumb}</span>
        {statusLabel && <span className="split-showcase__status">{statusLabel}</span>}

        <h1 className="split-showcase__headline">{headline}</h1>
        <p className="lead-copy split-showcase__desc">{description}</p>

        <ul className="pillar-list">
          {pillars.map((item, idx) => (
            <li key={item} className="pillar-list__item">
              <span className="pillar-list__num">0{idx + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="split-showcase__actions">
          {ctaExternal ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lavender"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <Link to={ctaHref} className="btn-lavender">
              <span>{ctaLabel}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}

          {secondaryCta && (
            <Link to={secondaryCta.to} className="btn-ghost-pill">
              <span>{secondaryCta.label}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>

        {disclaimer && <p className="split-showcase__disclaimer">{disclaimer}</p>}
      </div>

      <div className="split-showcase__media">
        {secondaryImage ? (
          <div className="split-media-pair">
            <div className="image-frame split-media-pair__primary">
              <img
                src={primaryImage.src}
                alt={primaryImage.alt}
                width={primaryImage.width}
                height={primaryImage.height}
                loading={eagerImage ? 'eager' : 'lazy'}
                style={{ objectPosition: primaryImage.objectPosition ?? '50% 35%' }}
              />
            </div>
            <div className="image-frame split-media-pair__secondary">
              <img
                src={secondaryImage.src}
                alt={secondaryImage.alt}
                width={secondaryImage.width}
                height={secondaryImage.height}
                loading={eagerImage ? 'eager' : 'lazy'}
                style={{ objectPosition: secondaryImage.objectPosition ?? '50% 35%' }}
              />
            </div>
          </div>
        ) : (
          <div className="image-frame split-media-single">
            <img
              src={primaryImage.src}
              alt={primaryImage.alt}
              width={primaryImage.width}
              height={primaryImage.height}
              loading={eagerImage ? 'eager' : 'lazy'}
              style={{ objectPosition: primaryImage.objectPosition ?? '50% 45%' }}
            />
          </div>
        )}
        <div className="artwork-caption">Illustrative Artwork / User-Supplied Imagery</div>
      </div>
    </div>
  );
};
