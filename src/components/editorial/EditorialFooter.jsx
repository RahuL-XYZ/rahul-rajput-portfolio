import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import FlutterLogo from '../common/FlutterLogo';

export default function EditorialFooter() {
  return (
    <footer className="ed-footer awrs-footer">
      <div className="awrs-footer-glow-line" aria-hidden="true" />

      <div className="awrs-footer-grid">
        <div className="awrs-footer-brand">
          <div className="awrs-footer-logo">
            <FlutterLogo size={18} />
            <span>Rahul Rajput</span>
          </div>
          <p className="awrs-footer-quote">
            The codebase decides who a mobile product is actually for. Small, fast, and measured in production.
          </p>
        </div>

        <div className="awrs-footer-col">
          <p className="awrs-footer-col-title">Navigation</p>
          <div className="awrs-footer-links">
            <a href="#hero">Home</a>
            <a href="#work">Mobile Apps</a>
            <a href="#web-projects">Web &amp; Tablet</a>
            <a href="#skills">Skills</a>
            <a href="#person">About</a>
            <a href="#misc">Misc</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="awrs-footer-col">
          <p className="awrs-footer-col-title">Connect</p>
          <div className="awrs-footer-links">
            <a href="https://github.com/RahuL-XYZ" target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={12} />
            </a>
            <a href="https://www.linkedin.com/in/rahul-rajput-155616188" target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={12} />
            </a>
            <a href="mailto:rahul77478@gmail.com">
              rahul77478@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="footer-meta-row awrs-footer-bottom">
        <span>© 2026 Rahul Rajput</span>
        <span>Built with <FlutterLogo size={12} className="inline-logo" /> Flutter &amp; React Craft</span>
        <span>9 Play Store · 8 App Store Releases</span>
      </div>
    </footer>
  );
}
