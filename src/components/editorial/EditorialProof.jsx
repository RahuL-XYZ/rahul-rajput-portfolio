import React, { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function EditorialProof() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll('.proof-card').forEach(c => c.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    el.querySelectorAll('.proof-card').forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="ed-proof-band" id="proof" ref={ref}>
      <div className="proof-inner">
        <div className="proof-head reveal-ready">
          <span className="proof-kicker">PUBLIC PROOF</span>
          <h2>This work is measured in production, not Figma mockups.</h2>
          <p className="proof-dek">
            Every application listed in this portfolio is accessible directly through official store listings, verifiable by bundle package ID, and running in production.
          </p>
        </div>

        <div className="proof-metrics-grid">
          <div className="proof-card">
            <strong className="proof-number">17</strong>
            <span className="proof-label">Store Releases</span>
            <p className="proof-sub">9 on Google Play Store, 8 on Apple App Store</p>
          </div>

          <div className="proof-card">
            <strong className="proof-number">3.8+</strong>
            <span className="proof-label">Years of Dart Craft</span>
            <p className="proof-sub">Hands-on production Flutter architecture since 2022</p>
          </div>

          <div className="proof-card">
            <strong className="proof-number">100%</strong>
            <span className="proof-label">Unified Codebase</span>
            <p className="proof-sub">Shared business logic, state, and assets with platform-adaptive navigation</p>
          </div>

          <div className="proof-card">
            <strong className="proof-number">&lt; 300 KB</strong>
            <span className="proof-label">Web Bundle Weight</span>
            <p className="proof-sub">Instant load time on any mobile device or weak 3G</p>
          </div>
        </div>

        <div className="proof-verifications reveal-ready reveal-delay-2">
          <div className="verify-pill">
            <CheckCircle2 size={16} />
            <span>Google Play Store Verified</span>
          </div>
          <div className="verify-pill">
            <CheckCircle2 size={16} />
            <span>Apple App Store Verified</span>
          </div>
          <div className="verify-pill">
            <CheckCircle2 size={16} />
            <span>Stripe Payments Production Ready</span>
          </div>
          <div className="verify-pill">
            <CheckCircle2 size={16} />
            <span>Firebase Real-time Sync Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
