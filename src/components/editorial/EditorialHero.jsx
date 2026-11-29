import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { usePortfolioMode } from '../../context/PortfolioModeContext';

const HERO_NAME = 'Rahul Rajput';

const MARQUEE_ITEMS_A = [
  'Software Engineer',
  'Flutter Specialist',
  'Mobile App Architect',
  'Cross-Platform Builder',
  '17 Store Releases',
  'Performance Optimizer',
];

const MARQUEE_ITEMS_B = [
  'Dart & Riverpod',
  'Firebase Real-Time',
  'Stripe & In-App Pay',
  'Clean Architecture',
  'iOS & Android Native',
  '3.8+ Years Production',
];

function MarqueeTrack({ items, reverse = false }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className={reverse ? 'hero-marquee-track-reverse' : 'hero-marquee-track'}>
      {repeated.map((label, idx) => (
        <span key={idx} className="hero-marquee-item">
          <span className="hero-marquee-text">{label}</span>
          <span className="hero-marquee-diamond" aria-hidden="true">◆</span>
        </span>
      ))}
    </div>
  );
}

export default function EditorialHero() {
  const { switchToSpiderVerse } = usePortfolioMode();

  return (
    <section className="ed-hero awrs-hero" id="hero">
      {/* Subtle radial glow & grid backdrop */}
      <div className="awrs-hero-bg" aria-hidden="true" />

      {/* Two Diagonal Crossing Marquee Ribbons (awrs.me signature) */}
      <div className="hero-marquee-layer" aria-hidden="true">
        <div className="hero-marquee-strip strip-a">
          <MarqueeTrack items={MARQUEE_ITEMS_A} />
        </div>
        <div className="hero-marquee-strip strip-b">
          <MarqueeTrack items={MARQUEE_ITEMS_B} reverse />
        </div>
      </div>

      {/* Centered Hero Name & Role Stage */}
      <div className="awrs-hero-inner awrs-hero-stage">
        <p className="hero-greeting">Hi, I&apos;m</p>
        <span className="hero-greeting-line" aria-hidden="true" />

        <h1 className="hero-name" aria-label={HERO_NAME}>
          {HERO_NAME.split('').map((char, i) => (
            <span
              key={i}
              className="hero-char"
              style={{ animationDelay: `${0.18 + i * 0.045}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <p className="hero-tagline">
          Software Engineer &amp; Flutter Mobile Developer
        </p>

        <p className="hero-sub awrs-hero-sub">
          3.8+ years building &amp; shipping production mobile apps — 9 on Google Play and 8 on the Apple App Store with Clean Architecture, Riverpod, and Firebase.
        </p>

        <div className="hero-ctas awrs-hero-ctas">
          <a href="#work" className="btn-primary">
            Explore Shipped Apps <ArrowDown size={15} />
          </a>
          <a href="#contact" className="btn-secondary">
            Get in touch
          </a>
          <button
            type="button"
            onClick={switchToSpiderVerse}
            className="btn-secondary awrs-lab-btn"
            title="Explore Interactive 3D Multiverse Mode"
          >
            <Sparkles size={14} /> <span>3D Lab</span>
          </button>
        </div>
      </div>
    </section>
  );
}
