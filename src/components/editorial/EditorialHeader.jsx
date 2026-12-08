import React, { useState, useEffect } from 'react';
import { Sun, Moon, Github, Menu, X } from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';

const NAV_LINKS = [
  { href: '#hero', id: 'hero', label: 'Home' },
  { href: '#work', id: 'work', label: 'Projects' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#person', id: 'person', label: 'About' },
  { href: '#misc', id: 'misc', label: 'Misc' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { emoji: '☀️', text: 'Good Morning' };
  if (hour >= 12 && hour < 17) return { emoji: '🌤️', text: 'Good Afternoon' };
  if (hour >= 17 && hour < 21) return { emoji: '🌆', text: 'Good Evening' };
  return { emoji: '🌙', text: 'Good Night' };
}

export default function EditorialHeader({ isDark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeDrawer = () => setMobileOpen(false);
  const drawerRef = useDialog(mobileOpen, closeDrawer);
  const [activeId, setActiveId] = useState('hero');
  const [expanded, setExpanded] = useState(false);
  const greeting = getTimeGreeting();

  useEffect(() => {
    const timer = setTimeout(() => setExpanded(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Floating Pill Navbar (awrs.me style with greeting morph) */}
      <header className={`ed-header awrs-floating-header ${expanded ? 'is-expanded' : 'is-greeting'}`}>
        <div className="awrs-nav-glow-beam" aria-hidden="true" />
        <div className="awrs-nav-glow-core" aria-hidden="true" />

        {!expanded ? (
          <button
            type="button"
            className="awrs-greeting-pill"
            onClick={() => setExpanded(true)}
            aria-label="Expand navigation menu"
          >
            <span className="awrs-greeting-emoji">{greeting.emoji}</span>
            <span className="awrs-greeting-text">{greeting.text}</span>
          </button>
        ) : (
          <div className="awrs-nav-inner awrs-nav-fade-in">
            <nav className="awrs-nav-links" aria-label="Main Navigation">
              {NAV_LINKS.map(({ href, id, label }) => (
                <a
                  key={href}
                  href={href}
                  className={`awrs-nav-item ${activeId === id ? 'is-active' : ''}`}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="awrs-nav-actions">
              <a
                href="https://github.com/RahuL-XYZ"
                target="_blank"
                rel="noreferrer"
                className="awrs-icon-btn"
                title="GitHub / RahuL-XYZ"
                aria-label="Rahul Rajput GitHub Profile"
              >
                <Github size={15} />
              </a>

              <button
                type="button"
                className="awrs-icon-btn"
                onClick={onToggleTheme}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle light and dark theme"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <button
                type="button"
                className="nav-mobile-toggle awrs-mobile-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
              >
                <Menu size={16} />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Full-screen mobile drawer */}
      <nav
        ref={drawerRef}
        className={`nav-mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-label="Mobile Navigation"
        aria-modal={mobileOpen || undefined}
        aria-hidden={!mobileOpen}
        inert={mobileOpen ? undefined : ''}
        tabIndex={-1}
      >
        <button
          type="button"
          className="nav-drawer-close"
          onClick={closeDrawer}
          aria-label="Close navigation menu"
        >
          <X size={18} />
        </button>

        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="nav-drawer-link"
            onClick={closeDrawer}
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
