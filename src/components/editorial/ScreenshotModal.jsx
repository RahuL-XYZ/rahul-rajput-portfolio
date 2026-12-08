import React, { useEffect, useId } from 'react';
import { X, ChevronLeft, ChevronRight, Apple, Smartphone, ExternalLink } from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';

export default function ScreenshotModal({ project, activeIndex, onClose, onIndexChange }) {
  const titleId = useId();
  const total = project?.screenshots?.length || 0;
  const dialogRef = useDialog(total > 0, onClose);

  useEffect(() => {
    if (!total) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') onIndexChange((activeIndex + 1) % total);
      if (e.key === 'ArrowLeft') onIndexChange((activeIndex - 1 + total) % total);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, total, onIndexChange]);

  if (!total) return null;
  const currentScreen = project.screenshots[activeIndex] || project.screenshots[0];

  return (
    <div
      ref={dialogRef}
      className="app-detail-modal-overlay shot-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <div className="app-detail-modal-box shot-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="app-detail-header">
          <div>
            <span className="app-detail-category">{project.name}</span>
            <h3 id={titleId} className="app-detail-title shot-modal-title">{currentScreen.title}</h3>
            <p className="app-detail-type">{currentScreen.caption}</p>
          </div>
          <button type="button" className="app-detail-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="app-detail-body shot-modal-body" data-lenis-prevent>
          <div className="app-detail-viewer">
            {total > 1 && (
              <button
                type="button"
                className="app-detail-nav"
                onClick={() => onIndexChange((activeIndex - 1 + total) % total)}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            <div className="shot-img-container">
              <img
                src={currentScreen.src}
                alt={`${project.name} - ${currentScreen.title}`}
                className="shot-modal-img"
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                className="app-detail-nav"
                onClick={() => onIndexChange((activeIndex + 1) % total)}
                aria-label="Next screenshot"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>

          {total > 1 && (
            <div className="app-detail-thumbs">
              {project.screenshots.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`app-detail-thumb-btn ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => onIndexChange(idx)}
                  aria-label={`View screenshot ${idx + 1}: ${s.title}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                >
                  <img src={s.src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="app-detail-footer">
          <div className="app-detail-links">
            {project.appStoreUrl && (
              <a href={project.appStoreUrl} target="_blank" rel="noreferrer" className="app-detail-link-btn">
                <Apple size={14} /> App Store <ExternalLink size={14} />
              </a>
            )}
            {project.playStoreUrl && (
              <a href={project.playStoreUrl} target="_blank" rel="noreferrer" className="app-detail-link-btn">
                <Smartphone size={14} /> Google Play <ExternalLink size={14} />
              </a>
            )}
          </div>
          {project.packageId && (
            <span className="app-detail-package">Package: <code>{project.packageId}</code></span>
          )}
          <span className="app-detail-screen-count" aria-live="polite">{activeIndex + 1} / {total}</span>
        </div>
      </div>
    </div>
  );
}
