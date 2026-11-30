import { useEffect } from 'react';

// Blocks that fade up gently the first time they scroll into view.
const AUTO_SELECTORS = [
  '[data-reveal]',
  '.section-header-row',
  '.about-narrative-col',
  '.metric-box',
  '.discipline-card',
  '.vm-card',
  '.vm-promise',
  '.vm-promise-item',
  '.faq-accordion-item',
  '.faq-inquiry-callout',
  '.contact-glass-card',
  '.subpage-hero',
  '.subpage-card',
  '.site-footer-inner > *',
].join(',');

/**
 * Subtle scroll-reveal for the current page. Uses the CSS `translate` property
 * (not `transform`) so it never fights with hover transforms on cards.
 */
export function useScrollReveal(routeKey: string) {
  useEffect(() => {
    // Reduced-motion visitors still get the reveal, as a plain fade (see CSS).
    let observer: IntersectionObserver | null = null;

    const frame = requestAnimationFrame(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(AUTO_SELECTORS)).filter(
        (el) => !el.classList.contains('reveal-done')
      );
      // Stagger siblings that share a parent (e.g. a row of cards).
      const counts = new Map<Element | null, number>();
      els.forEach((el) => {
        const n = counts.get(el.parentElement) ?? 0;
        counts.set(el.parentElement, n + 1);
        if (!el.style.transitionDelay) el.style.transitionDelay = `${Math.min(n, 5) * 80}ms`;
        el.classList.add('reveal-init');
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.classList.add('reveal-done');
            observer?.unobserve(el);
            // Afterwards, hand transitions back to the element's own styles
            // so hover effects keep their normal timing.
            window.setTimeout(() => {
              el.style.transitionDelay = '';
              el.classList.remove('reveal-init');
            }, 1300);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      els.forEach((el) => observer!.observe(el));
    });

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [routeKey]);
}
