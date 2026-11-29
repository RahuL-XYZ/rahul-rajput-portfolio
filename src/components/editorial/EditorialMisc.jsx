import React from 'react';
import { MapPin, Sparkles, Terminal, Layers, Smartphone, Coffee, ShieldCheck } from 'lucide-react';
import FlutterLogo from '../common/FlutterLogo';
import { usePortfolioMode } from '../../context/PortfolioModeContext';

export default function EditorialMisc() {
  const { switchToSpiderVerse } = usePortfolioMode();

  return (
    <section className="ed-section awrs-misc-sec" id="misc">
      <div className="awrs-section-header reveal-ready">
        <h2 className="awrs-section-title">Misc</h2>
        <div className="awrs-section-bar" aria-hidden="true" />
      </div>

      <div className="misc-board-dots reveal-ready reveal-delay-1">
        <div className="misc-board-canvas">
          {/* Card 1: Engineering Quote */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '-2.5deg', '--item-scale': 1, left: '6%', top: '10%', zIndex: 2 }}
          >
            <div className="misc-card-note">
              <span className="misc-pin" aria-hidden="true" />
              <p className="misc-quote-text">
                “The codebase decides who a mobile product is actually for.”
              </p>
              <span className="misc-quote-meta">— Clean Dart Craft</span>
            </div>
          </div>

          {/* Card 2: Dual-Store Stamp */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '4deg', '--item-scale': 1, left: '34%', top: '7%', zIndex: 3 }}
          >
            <div className="misc-sticker-badge">
              <Smartphone size={18} className="misc-accent-icon" />
              <div>
                <strong>17 Store Releases</strong>
                <span>9 Play Store · 8 App Store</span>
              </div>
            </div>
          </div>

          {/* Card 3: Flutter Sticker */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '-4deg', '--item-scale': 1.05, left: '64%', top: '9%', zIndex: 2 }}
          >
            <div className="misc-flutter-sticker">
              <FlutterLogo size={26} />
              <span>60fps Native Feel</span>
            </div>
          </div>

          {/* Card 4: Location Coordinates */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '2.5deg', '--item-scale': 1, left: '74%', top: '34%', zIndex: 2 }}
          >
            <div className="misc-card-note misc-coord-card">
              <div className="misc-coord-head">
                <MapPin size={14} className="misc-accent-icon" />
                <span>Korba, India</span>
              </div>
              <code>22.3595° N, 82.7501° E</code>
              <span className="misc-coord-sub">Remote &amp; Relocation Ready</span>
            </div>
          </div>

          {/* Card 5: Clean Architecture Stack */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '-1.5deg', '--item-scale': 1, left: '36%', top: '36%', zIndex: 4 }}
          >
            <div className="misc-card-note misc-arch-card">
              <div className="misc-coord-head">
                <Layers size={14} className="misc-accent-icon" />
                <span>Architecture Stack</span>
              </div>
              <div className="misc-layer-pills">
                <span>Presentation (Flutter + Riverpod)</span>
                <span>Domain (UseCases &amp; Entities)</span>
                <span>Data (Dio + Firestore + Hive)</span>
              </div>
            </div>
          </div>

          {/* Card 6: Terminal Command */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '3deg', '--item-scale': 1, left: '8%', top: '46%', zIndex: 3 }}
          >
            <div className="misc-terminal-sticker">
              <div className="misc-term-dots">
                <span /><span /><span />
              </div>
              <code>$ flutter build ipa --release</code>
              <code>$ flutter build appbundle</code>
              <span className="misc-term-ok">
                <ShieldCheck size={12} /> Zero-warning production builds
              </span>
            </div>
          </div>

          {/* Card 7: Interactive Multiverse Mode Easter Egg */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '-3deg', '--item-scale': 1, left: '56%', top: '66%', zIndex: 5 }}
          >
            <button
              type="button"
              onClick={switchToSpiderVerse}
              className="misc-easter-sticker"
              title="Launch Interactive 3D Multiverse Portfolio Mode"
            >
              <Sparkles size={16} className="misc-accent-icon" />
              <div>
                <strong>Enter 3D Multiverse Lab</strong>
                <span>Click to switch portfolio dimension</span>
              </div>
            </button>
          </div>

          {/* Card 8: Daily Fuel */}
          <div
            className="misc-item"
            style={{ '--item-rotation': '2deg', '--item-scale': 1, left: '16%', top: '74%', zIndex: 2 }}
          >
            <div className="misc-sticker-badge">
              <Coffee size={16} className="misc-accent-icon" />
              <div>
                <strong>3.8+ Years in Dart</strong>
                <span>B.E. CS · MBA HR &amp; Finance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
