import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Pause, Play } from 'lucide-react';
import { HERO_CLEAN_BACKGROUND_PATH } from '../data/assets';
import { COMPANY } from '../data/company';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { VioletWaveDivider } from './Motion';
import './HeroSection.css';

const HERO_IMG_W = 1672;
const HERO_IMG_H = 746;
const BUBBLE_SIZE = 90;
const BUBBLE_HALF = BUBBLE_SIZE / 2;
const BUBBLE_ZOOM = 1.48;

export const HeroSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgMediaRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const bubbleMagRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [hotspotOpen, setHotspotOpen] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    scale: 1,
    targetScale: 1,
    active: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: coarse)');
    setIsTouchDevice(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || isTouchDevice) return;

    let rafId = 0;

    const tick = () => {
      const p = pointerRef.current;

      if (p.active && stageRef.current && bubbleRef.current && bubbleMagRef.current) {
        const dx = p.targetX - p.currentX;
        const dy = p.targetY - p.currentY;
        p.currentX += dx * 0.18;
        p.currentY += dy * 0.18;
        p.scale += (p.targetScale - p.scale) * 0.16;

        // Subtle fluid stretch aligned with cursor velocity
        const speed = Math.min(Math.hypot(dx, dy), 48);
        const angle = Math.atan2(dy, dx);
        const stretch = 1 + speed * 0.0032;
        const squash = 1 / Math.sqrt(stretch);

        bubbleRef.current.style.transform =
          `translate3d(${p.currentX}px, ${p.currentY}px, 0) ` +
          `scale(${p.scale}) ` +
          `rotate(${angle}rad) scale(${stretch}, ${squash}) rotate(${-angle}rad)`;

        // Exact object-fit: cover coordinate mapping for 1:1 optical magnification
        const rect = stageRef.current.getBoundingClientRect();
        const localX = p.currentX - rect.left;
        const localY = p.currentY - rect.top;

        // Parallax offset on background media (-1.5%..+1.5%)
        const relX = localX / rect.width - 0.5;
        const relY = localY / rect.height - 0.5;
        const px = relX * -14;
        const py = relY * -10;

        if (bgMediaRef.current) {
          bgMediaRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        }

        const mediaW = rect.width * 1.04;
        const mediaH = rect.height * 1.04;
        const coverScale = Math.max(mediaW / HERO_IMG_W, mediaH / HERO_IMG_H);
        const renderedW = HERO_IMG_W * coverScale;
        const renderedH = HERO_IMG_H * coverScale;

        // Matches CSS object-position: 62% 38% (responsive fallback handled cleanly)
        const objPosX = window.innerWidth <= 768 ? 0.78 : window.innerWidth <= 1024 ? 0.72 : 0.62;
        const objPosY = window.innerWidth <= 768 ? 0.35 : 0.38;

        const mediaLeft = -rect.width * 0.02 + px;
        const mediaTop = -rect.height * 0.02 + py;
        const imgOffsetX = mediaLeft + (mediaW - renderedW) * objPosX;
        const imgOffsetY = mediaTop + (mediaH - renderedH) * objPosY;

        const magW = renderedW * BUBBLE_ZOOM;
        const magH = renderedH * BUBBLE_ZOOM;
        const bgX = BUBBLE_HALF - (localX - imgOffsetX) * BUBBLE_ZOOM;
        const bgY = BUBBLE_HALF - (localY - imgOffsetY) * BUBBLE_ZOOM;

        bubbleMagRef.current.style.backgroundSize = `${magW}px ${magH}px`;
        bubbleMagRef.current.style.backgroundPosition = `${bgX}px ${bgY}px`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, isTouchDevice]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouchDevice) return;
    pointerRef.current.targetX = e.clientX;
    pointerRef.current.targetY = e.clientY;
    pointerRef.current.currentX = e.clientX;
    pointerRef.current.currentY = e.clientY;
    pointerRef.current.active = true;
    setBubbleVisible(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouchDevice) return;
    const target = e.target as HTMLElement | null;
    const isInteractive = Boolean(target?.closest('a, button'));
    if (!pointerRef.current.active) {
      pointerRef.current.currentX = e.clientX;
      pointerRef.current.currentY = e.clientY;
      pointerRef.current.active = true;
      setBubbleVisible(true);
    }
    pointerRef.current.targetX = e.clientX;
    pointerRef.current.targetY = e.clientY;
    pointerRef.current.targetScale = isInteractive ? 1.24 : 1;
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.targetScale = 1;
    setBubbleVisible(false);
    if (bgMediaRef.current) {
      bgMediaRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <section className="hero-section" aria-labelledby="hero-headline">
      <div
        ref={stageRef}
        className="hero-bg-stage"
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div ref={bgMediaRef} className="hero-bg-media">
          <img
            src={HERO_CLEAN_BACKGROUND_PATH}
            alt="Reflective silver fashion-tech portrait beside a futuristic metallic train, wet tracks, and green leaves"
            width={HERO_IMG_W}
            height={HERO_IMG_H}
            className="hero-bg-media__img"
            loading="eager"
          />
        </div>

        <div className="hero-bg-scrim" aria-hidden="true" />

        <div className="hero-content-rail">
          <h1 id="hero-headline" className="hero-headline">
            <span className="hero-headline__serif">Where business</span>
            <span className="hero-headline__serif">meets the</span>
            <span className="hero-headline__sans">
              intelligence<span className="text-violet">.</span>
            </span>
          </h1>

          <p className="hero-subcopy">
            We build autonomous AI solutions that replace repetitive manual tasks.
          </p>

          <div className="hero-ctas">
            <Link to="/contact" className="btn-lavender hero-demo-btn">
              <span>Get Demo</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <Link to="/work" className="hero-secondary-link">
              <span className="hero-secondary-link__circle">
                <Compass size={17} aria-hidden="true" />
              </span>
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>

        <div className="hero-optical-arc-wrap" aria-hidden="true">
          <svg className="hero-optical-arc-svg" viewBox="0 0 180 340">
            <path
              d="M 170 12 C 30 70, 6 200, 128 326"
              fill="none"
              stroke="rgba(197, 163, 245, 0.72)"
              strokeWidth="1.6"
              strokeDasharray="4 7"
            />
          </svg>
        </div>

        <button
          type="button"
          className="hero-hotspot"
          aria-expanded={hotspotOpen}
          aria-label="Inspect STIF AI optical intelligence note"
          onClick={() => setHotspotOpen((prev) => !prev)}
        />

        {hotspotOpen && (
          <div className="hero-hotspot-popover" role="status">
            <strong>Autonomous Core</strong>
            Purpose-built AI agents engineered to replace repetitive workflows across Service, Work, and Process.
          </div>
        )}

        {!reducedMotion && !isTouchDevice && (
          <div
            ref={bubbleRef}
            className={`hero-bubble-cursor ${bubbleVisible ? 'hero-bubble-cursor--visible' : ''}`}
            aria-hidden="true"
          >
            <div
              ref={bubbleMagRef}
              className="hero-bubble-cursor__magnifier"
              style={{ backgroundImage: `url(${HERO_CLEAN_BACKGROUND_PATH})` }}
            />
            <div className="hero-bubble-cursor__glass" />
          </div>
        )}
      </div>

      <div className="trusted-strip">
        <div className="trusted-wave-top">
          <VioletWaveDivider />
        </div>
        <div className="trusted-strip__inner">
          <h2 className="trusted-strip__heading">
            Trusted by Most
            <br />
            Innovative Business
          </h2>

          <div className="trusted-marquee-viewport" aria-label="Selected client and product references">
            <div
              className={`trusted-marquee-track ${marqueePaused ? 'trusted-marquee-track--paused' : ''}`}
            >
              {(reducedMotion
                ? COMPANY.trustedBusinesses
                : [...COMPANY.trustedBusinesses, ...COMPANY.trustedBusinesses]
              ).map((item, idx) => (
                <Link
                  key={`${item.name}-${idx}`}
                  to={item.href}
                  className="trusted-item"
                  title={`${item.name} — ${item.category}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="marquee-toggle-btn"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={marqueePaused ? 'Resume business marquee animation' : 'Pause business marquee animation'}
            title={marqueePaused ? 'Resume marquee' : 'Pause marquee'}
          >
            {marqueePaused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
        <VioletWaveDivider flip />
      </div>
    </section>
  );
};
