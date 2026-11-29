import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Download,
  Smartphone,
  Clock,
  Layers,
  Code2,
  Quote,
} from 'lucide-react';
import { education } from '../../data/experience';
import rahulImg from '../../assets/rahul_rajput.jpg';

function handleSpotlightMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
  card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
}

function DottedGlobe() {
  // Generate clean latitude/longitude dot-matrix globe points
  const dots = [];
  const cx = 130;
  const cy = 130;
  const r = 112;
  for (let lat = -75; lat <= 75; lat += 12) {
    const phi = (lat * Math.PI) / 180;
    const ringR = r * Math.cos(phi);
    const y = cy + r * Math.sin(phi);
    const count = Math.max(4, Math.round(24 * Math.cos(phi)));
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const x = cx + ringR * Math.sin(theta);
      const z = Math.cos(theta);
      if (z > -0.15) {
        const opacity = 0.15 + Math.max(0, z) * 0.55;
        dots.push({ x, y, opacity, isAccent: (i + lat) % 7 === 0 && z > 0.35 });
      }
    }
  }

  return (
    <div className="awrs-dotted-globe-wrap" aria-hidden="true">
      <div className="awrs-globe-glow" />
      <svg viewBox="0 0 260 260" className="awrs-dotted-globe-svg">
        <circle cx="130" cy="130" r="113" fill="rgba(212,84,126,0.03)" stroke="var(--line-subtle)" strokeWidth="1" />
        {dots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.x}
            cy={d.y}
            r={d.isAccent ? 1.8 : 1.3}
            fill={d.isAccent ? 'var(--accent)' : 'var(--text-secondary)'}
            opacity={d.opacity}
          />
        ))}
      </svg>
    </div>
  );
}

function OrbitalWatchClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const istParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    day: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const getPart = (type) => Number(istParts.find((p) => p.type === type)?.value || 0);
  const hours = getPart('hour') % 12;
  const minutes = getPart('minute');
  const seconds = getPart('second');
  const day = getPart('day') || now.getDate();

  const secAngle = seconds * 6;
  const minAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = hours * 30 + minutes * 0.5;

  return (
    <div className="orbital-clock-cell" aria-label="Live IST Analog Clock">
      <div className="clock-halo" />
      <svg className="clock-face" viewBox="0 0 240 240" width="210" height="210" fill="none">
        {/* Outer brushed metallic bezel */}
        <circle cx="120" cy="120" r="116" fill="#0B0B0E" stroke="url(#watchRim)" strokeWidth="3.5" />
        <circle cx="120" cy="120" r="108" fill="#070709" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        <defs>
          <linearGradient id="watchRim" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4E4E7" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#3F3F46" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#D4D4D8" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* 60 minute ticks + 12 luminous hour batons/triangles */}
        {Array.from({ length: 60 }).map((_, i) => {
          const angle = i * 6;
          if (i === 0) {
            // Double baton at 12
            return (
              <g key={i} transform={`rotate(${angle} 120 120)`}>
                <rect x="115.5" y="18" width="3.5" height="14" rx="1.5" fill="#F4F4F5" />
                <rect x="121" y="18" width="3.5" height="14" rx="1.5" fill="#F4F4F5" />
              </g>
            );
          }
          if (i % 5 === 0) {
            // Triangular lume hour markers
            return (
              <polygon
                key={i}
                points="120,28 115.5,18 124.5,18"
                fill="#F4F4F5"
                transform={`rotate(${angle} 120 120)`}
              />
            );
          }
          return (
            <line
              key={i}
              x1="120"
              y1="16"
              x2="120"
              y2="20"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1"
              transform={`rotate(${angle} 120 120)`}
            />
          );
        })}

        {/* Subtle 9 o'clock sub-dial */}
        <circle cx="72" cy="120" r="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <path d="M72 108 A12 12 0 1 0 72 132 A9 9 0 1 1 72 108 Z" fill="rgba(255,255,255,0.32)" />

        {/* Subtle 3 o'clock date window */}
        <rect x="155" y="112" width="20" height="16" rx="3" fill="#18181B" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <text x="165" y="123.5" textAnchor="middle" fill="#F4F4F5" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          {day}
        </text>

        {/* Hour Hand */}
        <line
          x1="120"
          y1="128"
          x2="120"
          y2="64"
          stroke="#F4F4F5"
          strokeWidth="4.2"
          strokeLinecap="round"
          transform={`rotate(${hourAngle} 120 120)`}
        />

        {/* Minute Hand */}
        <line
          x1="120"
          y1="130"
          x2="120"
          y2="42"
          stroke="#F4F4F5"
          strokeWidth="2.8"
          strokeLinecap="round"
          transform={`rotate(${minAngle} 120 120)`}
        />

        {/* Second Hand */}
        <g transform={`rotate(${secAngle} 120 120)`} className="clock-second-hand">
          <line x1="120" y1="142" x2="120" y2="30" stroke="#D4D4D8" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="120" cy="120" r="4" fill="#F4F4F5" />
        </g>

        <circle cx="120" cy="120" r="1.8" fill="#09090B" />
      </svg>
    </div>
  );
}

export default function EditorialPerson() {
  const downloadResume = () => {
    const text = `RAHUL RAJPUT — Flutter Developer
Korba, Chhattisgarh | rahul77478@gmail.com | +91 7000036929
LinkedIn: https://www.linkedin.com/in/rahul-rajput-155616188

PROFESSIONAL SUMMARY
Flutter Developer with 3.8+ years of production experience building and shipping cross-platform mobile apps for iOS and Android. Delivered 9 apps on Google Play Store and 8 on Apple App Store with clean architecture, Riverpod, and Firebase.

EXPERIENCE
- Codiant (A YASH Technologies Company) — Associate Software Engineer (Apr 2023 – Jun 2026)
  Baurow, CalCounts Pro, HireGroww, Fitterloop, Glowpeer
- Imaginar Technologies — Associate Software Engineer (May 2022 – Nov 2022)
  FoodIngram App

EDUCATION
- MBA: RKDF University, Bhopal (2020-2022)
- B.E. in Computer Science: SISTec, Bhopal (2016-2020)`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Rahul_Rajput_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="ed-section awrs-about-sec" id="person">
      <div className="awrs-section-header reveal-ready">
        <h2 className="awrs-section-title">About Me</h2>
        <div className="awrs-section-bar" aria-hidden="true" />
      </div>

      <div className="awrs-about-bento">
        {/* ROW 1 — 3 Equal Cards */}
        <div
          className="spotlight-card awrs-about-card span-4 reveal-ready"
          onMouseMove={handleSpotlightMove}
        >
          <div className="spotlight-inner">
            <div className="awrs-about-profile-row">
              <div className="awrs-avatar-ring">
                <img src={rahulImg} alt="Rahul Rajput" className="awrs-about-avatar" />
              </div>
              <div>
                <h3 className="awrs-about-name gradient-text">Rahul Rajput</h3>
                <p className="awrs-about-role">Software Engineer &amp; Flutter Developer</p>
              </div>
            </div>
            <p className="awrs-about-bio">
              I&apos;m a Flutter Developer with 3.8+ years of production experience building beautiful, high-stability mobile and web applications. I specialize in Clean Architecture, Riverpod, and real-time Firebase backends.
            </p>
          </div>
        </div>

        <div
          className="spotlight-card awrs-about-card awrs-globe-card span-4 reveal-ready reveal-delay-1"
          onMouseMove={handleSpotlightMove}
        >
          <div className="spotlight-inner awrs-globe-inner">
            <span className="awrs-micro-kicker">FLEXIBLE WITH TIMEZONES</span>
            <h3 className="awrs-globe-title">
              Based in Korba, India,{' '}
              <span className="awrs-muted-span">available globally</span>
            </h3>
            <DottedGlobe />
          </div>
        </div>

        <div
          className="spotlight-card awrs-about-card span-4 reveal-ready reveal-delay-2"
          onMouseMove={handleSpotlightMove}
        >
          <div className="spotlight-inner">
            <div className="awrs-edu-head">
              <div className="awrs-edu-icon">
                <GraduationCap size={18} />
              </div>
              <span className="awrs-edu-kicker">EDUCATION</span>
            </div>

            <div className="awrs-edu-stack">
              {education.slice(0, 2).map((edu, idx) => (
                <div key={idx} className="awrs-edu-box">
                  <div className="awrs-edu-top">
                    <div>
                      <p className="awrs-edu-school">{edu.institution}</p>
                      <p className="awrs-edu-deg">{edu.degree}</p>
                    </div>
                    <span className="awrs-grad-badge">Graduate</span>
                  </div>
                  <span className="awrs-edu-years">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ROW 2 — Orbital Grid: Available Card + Center Overlapping Watch + Quote Card */}
        <div className="awrs-orbital-row span-12 reveal-ready reveal-delay-1">
          <div
            className="spotlight-card awrs-about-card awrs-available-card orbital-card-start"
            onMouseMove={handleSpotlightMove}
          >
            <div className="awrs-available-bg" aria-hidden="true" />
            <div className="spotlight-inner awrs-available-inner">
              <div className="awrs-avail-status">
                <span className="awrs-avail-dot-wrap">
                  <span className="awrs-avail-ping" />
                  <span className="awrs-avail-dot" />
                </span>
                <span>AVAILABLE FOR WORK</span>
              </div>

              <div className="awrs-avail-body">
                <p className="awrs-cta-vision">
                  <span className="line-1">HAVE A VISION?</span>
                  <span className="line-2 gradient-text">LET&apos;S BUILD IT</span>
                  <span className="line-3">together.</span>
                </p>

                <button type="button" onClick={downloadResume} className="awrs-cv-btn">
                  <Download size={14} />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>

          <OrbitalWatchClock />

          <div
            className="spotlight-card awrs-about-card orbital-card-end"
            onMouseMove={handleSpotlightMove}
          >
            <div className="spotlight-inner awrs-quote-card-inner">
              <Quote size={26} className="awrs-quote-mark" aria-hidden="true" />
              <div className="awrs-quote-content">
                <p className="awrs-quote-highlight">Real artists ship.</p>
                <span className="awrs-quote-author">— STEVE JOBS</span>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 3 — 4 Colored Stat Boxes Inside Full-Width Bento Card */}
        <div
          className="spotlight-card awrs-about-card span-12 reveal-ready reveal-delay-2"
          onMouseMove={handleSpotlightMove}
        >
          <div className="spotlight-inner">
            <div className="awrs-stats-bento-grid">
              <div className="awrs-stat-tile" style={{ '--stat-color': '#D4547E' }}>
                <strong className="awrs-stat-num">17+</strong>
                <span className="awrs-stat-lbl">
                  <Smartphone size={13} /> Store Releases
                </span>
              </div>

              <div className="awrs-stat-tile" style={{ '--stat-color': '#38BDF8' }}>
                <strong className="awrs-stat-num">3.8+</strong>
                <span className="awrs-stat-lbl">
                  <Clock size={13} /> Years of Experience
                </span>
              </div>

              <div className="awrs-stat-tile" style={{ '--stat-color': '#10B981' }}>
                <strong className="awrs-stat-num">2</strong>
                <span className="awrs-stat-lbl">
                  <Layers size={13} /> Published Platforms
                </span>
              </div>

              <div className="awrs-stat-tile" style={{ '--stat-color': '#F59E0B' }}>
                <strong className="awrs-stat-num">18+</strong>
                <span className="awrs-stat-lbl">
                  <Code2 size={13} /> Technical Skills
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
