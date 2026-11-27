import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = '', delayMs = 0 }) => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

export const VioletWaveDivider: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    className="violet-wave-divider"
    viewBox="0 0 1440 48"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    style={flip ? { transform: 'scaleY(-1)' } : undefined}
  >
    <defs>
      <linearGradient id="stifVioletWave" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stopColor="#C5A3F5" stopOpacity="0" />
        <stop offset="25%" stopColor="#9461E8" stopOpacity="0.55" />
        <stop offset="50%" stopColor="#C5A3F5" stopOpacity="0.85" />
        <stop offset="75%" stopColor="#9461E8" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#C5A3F5" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M0 36 C 320 4, 540 44, 780 20 C 1020 -4, 1240 34, 1440 16"
      stroke="url(#stifVioletWave)"
      strokeWidth="1.25"
    />
  </svg>
);
