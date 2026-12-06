import React, { useState, useEffect } from 'react';
import { 
  Apple, 
  Smartphone, 
  ArrowUpRight, 
  CheckCircle2, 
  Images, 
  Pause, 
  Play, 
  Sparkles,
  Maximize2,
  LayoutGrid,
  X
} from 'lucide-react';
import { projects } from '../../data/projects';
import ScreenshotModal from './ScreenshotModal';
import AppDetailModal from './AppDetailModal';

export default function HorizontalProjectsShowcase() {
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [modalProject, setModalProject] = useState(null);
  const [modalIndex, setModalIndex] = useState(0);
  const [showAllModal, setShowAllModal] = useState(false);
  const [detailProject, setDetailProject] = useState(null);

  useEffect(() => {
    if (!showAllModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowAllModal(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showAllModal]);

  // Exclude CalCounts Pro tablet app (displayed in the dedicated Web & Tablet Systems section)
  const mobileProjects = projects.filter((p) => p.id !== 'calcounts-pro');

  // Ensure each track has enough cards to cleanly fill any screen resolution before looping
  const displayProjects = mobileProjects.length > 0 && mobileProjects.length < 6
    ? [...mobileProjects, ...mobileProjects]
    : mobileProjects;

  const handleOpenModal = (project, idx = 0) => {
    setModalProject(project);
    setModalIndex(idx);
  };

  const handleCloseModal = () => {
    setModalProject(null);
  };

  const renderProjectCard = (p, uniqueKey) => {
    const primaryScreen = p.screenshots?.[0];
    const isDualStore = p.appStoreUrl && p.playStoreUrl;

    return (
      <div 
        key={uniqueKey}
        className="horizontal-project-card"
        onClick={() => primaryScreen ? handleOpenModal(p, 0) : setDetailProject(p)}
      >
        {/* Card Top Brand Info */}
        <div className="hz-card-head">
          <div className="hz-brand-group">
            {p.logo && (
              <img 
                src={p.logo} 
                alt={`${p.name} Logo`} 
                className="hz-app-logo"
                loading="lazy"
              />
            )}
            <div>
              <h4 className="hz-app-title">{p.name}</h4>
              <span className="hz-category-tag">{p.category}</span>
            </div>
          </div>

          <div className="hz-badge-wrap">
            {isDualStore ? (
              <span className="hz-verified-badge dual">
                <CheckCircle2 size={11} /> Dual Store
              </span>
            ) : (p.appStoreUrl || p.playStoreUrl) ? (
              <span className="hz-verified-badge">
                <CheckCircle2 size={11} /> Live Store
              </span>
            ) : (
              <span className="hz-verified-badge">
                <Smartphone size={11} /> Flutter App
              </span>
            )}
          </div>
        </div>

        {/* Card Phone Preview */}
        <div className="hz-device-preview-box">
          <div className="hz-phone-bezel">
            <div className="hz-phone-island" />
            {primaryScreen ? (
              <img 
                src={primaryScreen.src} 
                alt={`${p.name} Screen`} 
                className="hz-screen-img"
                loading="lazy"
              />
            ) : (
              <div className="hz-screen-placeholder">
                <Smartphone size={32} />
              </div>
            )}
            <div className="hz-hover-overlay">
              <div className="hz-hover-pill">
                <Maximize2 size={13} />
                <span>{primaryScreen ? `View Gallery (${p.screenshots.length})` : 'View Details'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card Description & Meta */}
        <div className="hz-card-content">
          <p className="hz-card-desc">{p.description}</p>

          <div className="hz-tags-row">
            {p.stack.slice(0, 4).map((tech) => (
              <span key={tech} className="hz-tech-chip">{tech}</span>
            ))}
            {p.stack.length > 4 && (
              <span className="hz-tech-chip more">+{p.stack.length - 4}</span>
            )}
          </div>
        </div>

        {/* Card Footer Store Actions */}
        <div className="hz-card-footer" onClick={(e) => e.stopPropagation()}>
          <div className="hz-store-links">
            {p.appStoreUrl && (
              <a 
                href={p.appStoreUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="hz-store-btn apple"
                title="View on Apple App Store"
              >
                <Apple size={13} /> <span>iOS</span> <ArrowUpRight size={11} />
              </a>
            )}
            {p.playStoreUrl && (
              <a 
                href={p.playStoreUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="hz-store-btn google"
                title="View on Google Play Store"
              >
                <Smartphone size={13} /> <span>Android</span> <ArrowUpRight size={11} />
              </a>
            )}
            {!p.appStoreUrl && !p.playStoreUrl && (
              <span className="hz-enterprise-label">{p.releaseLabel || 'Enterprise Deployment'}</span>
            )}
          </div>

          {primaryScreen ? (
            <button
              type="button"
              className="hz-gallery-trigger"
              onClick={() => handleOpenModal(p, 0)}
              title="View all screenshots"
            >
              <Images size={13} />
              <span>{p.screenshots.length} Screens</span>
            </button>
          ) : (
            <button
              type="button"
              className="hz-gallery-trigger"
              onClick={() => setDetailProject(p)}
              aria-label={`View ${p.name} details`}
            >
              <span>View Details</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="ed-section horizontal-work-sec" id="work">
      {/* Section Header */}
      <div className="horizontal-work-header">
        <div className="horizontal-header-left reveal-ready">
          <div className="section-eyebrow-pill">
            <Sparkles size={12} />
            <span>MOBILE PORTFOLIO</span>
            <span className="eyebrow-dot">·</span>
            <span>17 STORE RELEASES</span>
          </div>
          <h2 className="horizontal-main-title">
            Mobile Applications.
          </h2>
          <p className="horizontal-main-subtitle">
            Flutter projects and apps released on the App Store and Google Play.
          </p>
        </div>

        {/* Controls: All Apps Badge + See All + Auto-Scroll Pause/Resume */}
        <div className="horizontal-header-controls">
          <div className="horizontal-filters" role="group" aria-label="Mobile projects count">
            <span className="hz-filter-btn active">
              All Apps ({mobileProjects.length})
            </span>
          </div>

          <div className="horizontal-action-group">
            <button
              type="button"
              className="hz-ctrl-btn see-all"
              onClick={() => setShowAllModal(true)}
              title="See all mobile applications"
              aria-label="See all mobile applications"
            >
              <LayoutGrid size={14} />
              <span>See All ({mobileProjects.length})</span>
            </button>
            <button
              type="button"
              className={`hz-ctrl-btn ${isPaused ? 'paused' : ''}`}
              onClick={() => setIsPaused(!isPaused)}
              title={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
              aria-label={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
              <span>{isPaused ? 'Resume Auto-Scroll' : 'Pause Auto-Scroll'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Auto-Scroll Indicator */}
      <div className="horizontal-scroll-hint">
        <span className={`pulse-indicator ${isPaused || isHovered ? 'paused' : ''}`} />
        <span>
          {isPaused 
            ? 'Auto-scroll is paused · Click resume to start looping' 
            : isHovered 
              ? 'Hovering card: auto-scroll paused for inspection' 
              : 'Infinite continuous loop active · Hover over any card to inspect'}
        </span>
      </div>

      {/* Infinite Seamless Two-Track Marquee Wrapper */}
      <div 
        className="horizontal-marquee-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={`horizontal-marquee-row ${isPaused || isHovered ? 'is-paused' : ''}`}>
          {/* Track 1 */}
          <div className="horizontal-marquee-track">
            {displayProjects.map((p, idx) => renderProjectCard(p, `t1-${p.id}-${idx}`))}
          </div>

          {/* Track 2 (Seamless Infinite Clone: Immediately follows Track 1) */}
          <div className="horizontal-marquee-track" aria-hidden="true">
            {displayProjects.map((p, idx) => renderProjectCard(p, `t2-${p.id}-${idx}`))}
          </div>
        </div>
      </div>

      {/* See All Apps Popup Modal */}
      {showAllModal && (
        <div
          className="all-apps-modal-overlay"
          onClick={() => setShowAllModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-apps-modal-title"
        >
          <div className="all-apps-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="all-apps-modal-header">
              <div>
                <span className="all-apps-modal-kicker">MOBILE PORTFOLIO</span>
                <h3 id="all-apps-modal-title" className="all-apps-modal-title">
                  All Mobile Applications ({mobileProjects.length})
                </h3>
              </div>
              <button
                type="button"
                className="all-apps-modal-close"
                onClick={() => setShowAllModal(false)}
                aria-label="Close all apps popup"
              >
                <X size={18} />
              </button>
            </div>

            <div className="all-apps-modal-body">
              <div className="all-apps-grid">
                {mobileProjects.map((p) => {
                  const isDualStore = p.appStoreUrl && p.playStoreUrl;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className="all-apps-item"
                      onClick={() => {
                        setShowAllModal(false);
                        setDetailProject(p);
                      }}
                    >
                      <div className="all-apps-logo-wrap">
                        {p.logo ? (
                          <img
                            src={p.logo}
                            alt={`${p.name} Logo`}
                            className="all-apps-logo"
                            loading="lazy"
                          />
                        ) : (
                          <Smartphone size={22} />
                        )}
                      </div>
                      <div className="all-apps-info">
                        <span className="all-apps-name">{p.name}</span>
                        <span className="all-apps-cat">{p.category}</span>
                      </div>
                      <span className={`all-apps-badge ${isDualStore ? 'dual' : ''}`}>
                        {isDualStore ? 'Dual Store' : (p.appStoreUrl || p.playStoreUrl) ? 'Live Store' : 'Flutter App'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* App Detail Modal */}
      {detailProject && (
        <AppDetailModal
          project={detailProject}
          onClose={() => setDetailProject(null)}
          onBackToList={() => {
            setDetailProject(null);
            setShowAllModal(true);
          }}
          onOpenScreenshot={(proj, idx) => {
            setDetailProject(null);
            handleOpenModal(proj, idx);
          }}
        />
      )}

      {/* Global Screenshot Lightbox Modal */}
      {modalProject && (
        <ScreenshotModal
          project={modalProject}
          activeIndex={modalIndex}
          onIndexChange={setModalIndex}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}
