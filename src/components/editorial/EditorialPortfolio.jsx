import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import { useGlobalScrollReveal, useScrollProgress, useScrollAwareNav } from '../../hooks/useScrollReveal';

import EditorialHeader from './EditorialHeader';
import EditorialHero from './EditorialHero';
import HorizontalProjectsShowcase from './HorizontalProjectsShowcase';
import EditorialWebShowcase from './EditorialWebShowcase';
import EditorialSkills from './EditorialSkills';
import EditorialProof from './EditorialProof';
import EditorialPerson from './EditorialPerson';
import EditorialMisc from './EditorialMisc';
import EditorialContact from './EditorialContact';
import EditorialFooter from './EditorialFooter';

export default function EditorialPortfolio() {
  const { theme, isDark, toggleTheme } = useTheme();

  // Wire up awrs.me-style scroll animations globally
  useGlobalScrollReveal();
  useScrollProgress();
  useScrollAwareNav(24);

  return (
    <div className="editorial-shell" data-theme={theme}>
      {/* Scroll progress bar — 2px accent line at top */}
      <div id="scroll-progress-bar" className="scroll-progress-bar" aria-hidden="true" />

      <a href="#hero" className="sv-skip-link">
        Skip to main content
      </a>

      <EditorialHeader
        theme={theme}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main id="content" className="editorial-main">
        <EditorialHero />
        <HorizontalProjectsShowcase />
        <EditorialWebShowcase />
        <EditorialSkills />
        <EditorialProof />
        <EditorialPerson />
        <EditorialMisc />
        <EditorialContact />
      </main>

      <EditorialFooter />
    </div>
  );
}
