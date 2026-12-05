import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Apple,
  Smartphone,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Award,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

export default function AppDetailModal({
  project,
  onClose,
  onBackToList,
  onOpenScreenshot
}) {
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  useEffect(() => {
    setActiveScreenIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const screens = project.screenshots || [];
  const currentScreen = screens[activeScreenIdx] || screens[0];
  const isDualStore = project.appStoreUrl && project.playStoreUrl;
  const hasAnyStore = project.appStoreUrl || project.playStoreUrl;

  return (
    <div
      className="app-detail-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-detail-title"
    >
      <div className="app-detail-modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Top Bar */}
        <div className="app-detail-header">
          <div className="app-detail-header-left">
            {onBackToList && (
              <button
                type="button"
                className="app-detail-back-btn"
                onClick={onBackToList}
                aria-label="Back to all apps"
              >
                <ArrowLeft size={16} />
                <span>All Apps</span>
              </button>
            )}

            <div className="app-detail-brand">
              <div className="app-detail-logo-wrap">
                {project.logo ? (
                  <img
                    src={project.logo}
                    alt={`${project.name} Logo`}
                    className="app-detail-logo"
                  />
                ) : (
                  <Smartphone size={26} />
                )}
              </div>
              <div>
                <div className="app-detail-meta-row">
                  <span className="app-detail-category">{project.category}</span>
                  <span className={`app-detail-badge ${isDualStore ? 'dual' : ''}`}>
                    {isDualStore ? (
                      <>
                        <CheckCircle2 size={11} /> Dual Store
                      </>
                    ) : hasAnyStore ? (
                      <>
                        <CheckCircle2 size={11} /> Live Store
                      </>
                    ) : (
                      <>
                        <Smartphone size={11} /> Flutter App
                      </>
                    )}
                  </span>
                </div>
                <h3 id="app-detail-title" className="app-detail-title">
                  {project.name}
                </h3>
                {project.type && (
                  <p className="app-detail-type">{project.type}</p>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="app-detail-close-btn"
            onClick={onClose}
            aria-label="Close app details"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="app-detail-body">
          {/* Screenshots Gallery Section */}
          {screens.length > 0 && (
            <div className="app-detail-gallery">
              <div className="app-detail-viewer">
                {screens.length > 1 && (
                  <button
                    type="button"
                    className="app-detail-nav prev"
                    onClick={() =>
                      setActiveScreenIdx((activeScreenIdx - 1 + screens.length) % screens.length)
                    }
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}

                <div
                  className="app-detail-screen-stage"
                  onClick={() => onOpenScreenshot && onOpenScreenshot(project, activeScreenIdx)}
                  title={onOpenScreenshot ? 'Click to open full-screen gallery' : undefined}
                >
                  <img
                    src={currentScreen.src}
                    alt={`${project.name} - ${currentScreen.title}`}
                    className="app-detail-screen-img"
                  />
                  {onOpenScreenshot && (
                    <span className="app-detail-expand-pill">
                      <Maximize2 size={12} /> Full View
                    </span>
                  )}
                </div>

                {screens.length > 1 && (
                  <button
                    type="button"
                    className="app-detail-nav next"
                    onClick={() => setActiveScreenIdx((activeScreenIdx + 1) % screens.length)}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>

              <div className="app-detail-screen-caption">
                <div>
                  <strong>{currentScreen.title}</strong>
                  {currentScreen.caption && <span> — {currentScreen.caption}</span>}
                </div>
                <span className="app-detail-screen-count">
                  {activeScreenIdx + 1} / {screens.length}
                </span>
              </div>

              {screens.length > 1 && (
                <div className="app-detail-thumbs">
                  {screens.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`app-detail-thumb-btn ${idx === activeScreenIdx ? 'active' : ''}`}
                      onClick={() => setActiveScreenIdx(idx)}
                      aria-label={`View screenshot ${idx + 1}: ${s.title}`}
                    >
                      <img src={s.src} alt={s.title || ''} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Overview */}
          {project.description && (
            <div className="app-detail-section">
              <h4 className="app-detail-section-label">Overview</h4>
              <p className="app-detail-description">{project.description}</p>
            </div>
          )}

          {/* Role, Impact & Metrics Grid */}
          {(project.role || project.impact || project.metrics) && (
            <div className="app-detail-info-grid">
              {project.role && (
                <div className="app-detail-info-card">
                  <div className="app-detail-card-head">
                    <Briefcase size={14} />
                    <span>Role & Ownership</span>
                  </div>
                  <p>{project.role}</p>
                </div>
              )}

              {project.impact && (
                <div className="app-detail-info-card">
                  <div className="app-detail-card-head">
                    <TrendingUp size={14} />
                    <span>Product Impact</span>
                  </div>
                  <p>{project.impact}</p>
                </div>
              )}

              {project.metrics && (
                <div className="app-detail-info-card full">
                  <div className="app-detail-card-head">
                    <Award size={14} />
                    <span>Key Highlights</span>
                  </div>
                  <p>{project.metrics}</p>
                </div>
              )}
            </div>
          )}

          {/* Tech Stack */}
          {project.stack && project.stack.length > 0 && (
            <div className="app-detail-section">
              <h4 className="app-detail-section-label">
                <Layers size={13} /> Tech Stack & Architecture
              </h4>
              <div className="app-detail-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="app-detail-tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Links & Package ID */}
        <div className="app-detail-footer">
          <div className="app-detail-links">
            {project.appStoreUrl && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="app-detail-link-btn primary"
              >
                <Apple size={14} />
                <span>App Store</span>
                <ExternalLink size={12} />
              </a>
            )}
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="app-detail-link-btn primary"
              >
                <Smartphone size={14} />
                <span>Google Play</span>
                <ExternalLink size={12} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="app-detail-link-btn"
              >
                <Globe size={14} />
                <span>Live Site</span>
                <ExternalLink size={12} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="app-detail-link-btn"
              >
                <Github size={14} />
                <span>Source</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>

          {project.packageId && (
            <span className="app-detail-package">
              Package: <code>{project.packageId}</code>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
