import { useEffect } from 'react';

/**
 * useGlobalScrollReveal — Sets up a single IntersectionObserver on the
 * entire document. Call once at app level to cover all .reveal-ready elements.
 */
export function useGlobalScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px 80px 0px',
        threshold: 0.01,
      }
    );

    // Initial scan — observe all .reveal-ready elements in the document
    const scan = () => {
      document.querySelectorAll('.reveal-ready:not(.reveal-visible)').forEach((el) => {
        observer.observe(el);
      });
    };

    // Scan now and also after a short delay (for lazy-rendered sections)
    scan();
    const timer = setTimeout(scan, 400);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);
}

/**
 * useScrollProgress — Returns a scroll progress value [0, 1] and
 * writes a CSS custom property --scroll-progress to the document root.
 * Also controls the .scroll-progress-bar element width via transform.
 */
export function useScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress-bar');

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

      if (bar) {
        bar.style.width = `${progress * 100}%`;
      }

      document.documentElement.style.setProperty('--scroll-progress', progress);
    };

    window.addEventListener('scroll', update, { passive: true });
    update(); // initial call
    return () => window.removeEventListener('scroll', update);
  }, []);
}

/**
 * useScrollAwareNav — Adds `is-scrolled` class to the nav header
 * once the user scrolls past a threshold.
 */
export function useScrollAwareNav(threshold = 20) {
  useEffect(() => {
    const header = document.querySelector('.ed-header');
    if (!header) return;

    const update = () => {
      if (window.scrollY > threshold) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [threshold]);
}
