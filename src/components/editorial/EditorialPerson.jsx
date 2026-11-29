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

// Simplified real-world continent polygons [lon, lat] for interactive 3D dotted globe
const LAND_POLYGONS = [
  // India + South Asia
  [[68, 24], [70, 28], [74, 34], [78, 35], [81, 30], [88, 27], [92, 27], [95, 28], [93, 22], [89, 22], [86, 20], [82, 16], [80, 13], [78, 8], [76, 9], [73, 15], [72, 20], [69, 22]],
  // Arabian Peninsula
  [[35, 32], [35, 37], [40, 38], [50, 30], [56, 26], [59, 22], [53, 16], [44, 13], [40, 20], [35, 29]],
  // Eurasia
  [[-9, 39], [-5, 48], [5, 53], [15, 55], [25, 60], [32, 68], [60, 70], [95, 73], [130, 71], [160, 64], [140, 52], [130, 42], [122, 38], [120, 25], [108, 20], [105, 10], [100, 14], [96, 17], [92, 22], [88, 27], [78, 35], [70, 36], [62, 35], [52, 36], [42, 40], [28, 42], [18, 45], [10, 38], [0, 38]],
  // Africa
  [[-16, 15], [-13, 28], [0, 35], [12, 37], [32, 31], [43, 12], [51, 11], [41, -2], [40, -15], [32, -27], [20, -34], [14, -22], [12, -6], [8, 4], [-5, 5], [-14, 10]],
  // North America
  [[-165, 65], [-140, 69], [-115, 68], [-95, 62], [-80, 62], [-65, 52], [-70, 42], [-80, 32], [-82, 25], [-90, 29], [-97, 26], [-95, 19], [-85, 11], [-80, 9], [-92, 15], [-105, 20], [-115, 30], [-124, 40], [-130, 54], [-150, 60]],
  // South America
  [[-78, 9], [-72, 11], [-62, 10], [-50, 2], [-35, -6], [-39, -18], [-48, -28], [-58, -38], [-68, -52], [-73, -46], [-71, -30], [-70, -18], [-77, -12], [-81, -4]],
  // Australia
  [[114, -22], [122, -17], [131, -12], [136, -15], [142, -11], [149, -20], [153, -28], [150, -37], [140, -38], [130, -32], [116, -34], [114, -26]],
  // Southeast Asia Islands
  [[96, 5], [104, -1], [106, -6], [100, -3]],
  [[109, 1], [118, 5], [118, -3], [111, -3]],
];

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Precompute static global landmass dots once
const GLOBAL_DOTS = (() => {
  const pts = [];
  for (let lat = -60; lat <= 74; lat += 5.5) {
    const lonStep = 5.5 / Math.max(0.32, Math.cos((lat * Math.PI) / 180));
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (LAND_POLYGONS.some((poly) => pointInPoly(lon, lat, poly))) {
        const isIndia = pointInPoly(lon, lat, LAND_POLYGONS[0]);
        pts.push({ lon, lat, isIndia });
      }
    }
  }
  return pts;
})();

function projectOrtho(lon, lat, lon0, lat0, r = 108, cx = 130, cy = 128) {
  const rad = Math.PI / 180;
  const phi = lat * rad;
  const lam = (lon - lon0) * rad;
  const phi0 = lat0 * rad;
  const cosC = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lam);
  if (cosC < 0) return null;
  const x = cx + r * Math.cos(phi) * Math.sin(lam);
  const y = cy - r * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lam));
  return { x, y, cosC };
}

function DottedGlobe() {
  const [rot, setRot] = useState({ lon: 80, lat: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = React.useRef({ active: false, lastX: 0, lastY: 0 });

  // Gentle auto-rotation when not dragging
  useEffect(() => {
    if (isDragging) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frameId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      setRot((prev) => ({
        ...prev,
        lon: ((prev.lon + dt * 0.012 + 180) % 360) - 180,
      }));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isDragging]);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setRot((prev) => ({
      lon: ((prev.lon - dx * 0.45 + 180) % 360 + 360) % 360 - 180,
      lat: Math.max(-65, Math.min(65, prev.lat + dy * 0.35)),
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const korba = projectOrtho(82.7501, 22.3595, rot.lon, rot.lat);

  return (
    <div
      className={`awrs-dotted-globe-wrap ${isDragging ? 'is-dragging' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      title="Drag to rotate globe"
      aria-label="Interactive rotatable world globe pinned to Korba, Chhattisgarh"
    >
      <div className="awrs-globe-glow" />
      <svg viewBox="0 0 260 245" className="awrs-dotted-globe-svg">
        <circle cx="130" cy="128" r="108" fill="rgba(212,84,126,0.035)" stroke="var(--line-border)" strokeWidth="1" />
        <ellipse cx="130" cy="128" rx="108" ry="34" fill="none" stroke="var(--line-subtle)" strokeWidth="0.7" strokeDasharray="3 4" />
        <ellipse cx="130" cy="128" rx="46" ry="108" fill="none" stroke="var(--line-subtle)" strokeWidth="0.7" strokeDasharray="3 4" />

        {GLOBAL_DOTS.map((d, idx) => {
          const pt = projectOrtho(d.lon, d.lat, rot.lon, rot.lat);
          if (!pt) return null;
          return (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={d.isIndia ? 1.85 : 1.35}
              fill={d.isIndia ? 'var(--accent-light)' : 'var(--text-secondary)'}
              opacity={d.isIndia ? 0.55 + pt.cosC * 0.45 : 0.18 + pt.cosC * 0.45}
            />
          );
        })}

        {korba && (
          <g className="awrs-korba-pin" style={{ opacity: Math.min(1, korba.cosC * 3) }}>
            <circle cx={korba.x} cy={korba.y} r="10" fill="var(--accent)" opacity="0.25" className="awrs-pin-ping" />
            <circle cx={korba.x} cy={korba.y} r="4.5" fill="var(--accent)" stroke="#FFFFFF" strokeWidth="1.5" />
            <g transform={`translate(${korba.x}, ${korba.y - 16})`}>
              <rect x="-38" y="-12" width="76" height="17" rx="8.5" fill="var(--bg-surface-0)" stroke="var(--accent)" strokeWidth="1" />
              <text x="0" y="-0.5" textAnchor="middle" fill="var(--text-heading)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">
                Korba, CG
              </text>
            </g>
          </g>
        )}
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
              Based in Korba, Chhattisgarh,{' '}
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
