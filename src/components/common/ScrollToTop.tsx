import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { HEADER_OFFSET, smoothScrollToId } from '../../lib/smoothScroll';

const jumpTo = (y: number) => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });

const jumpToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  jumpTo(el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
};

/**
 * - New page without a hash: start at the top.
 * - New page with a hash (e.g. Services -> "About"): land directly on the section,
 *   so the visitor doesn't watch the page travel down from the hero.
 * - Same page, hash change: glide to the section.
 */
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const prevPath = useRef<string | null>(null);

  useEffect(() => {
    const pageChanged = prevPath.current !== null && prevPath.current !== pathname;
    const firstLoad = prevPath.current === null;
    prevPath.current = pathname;

    if (!hash) {
      jumpTo(0);
      return;
    }
    const id = hash.replace('#', '');

    if (pageChanged || firstLoad) {
      // Jump now, then re-align once images/fonts have settled the layout.
      jumpToSection(id);
      const t1 = window.setTimeout(() => jumpToSection(id), 120);
      const t2 = window.setTimeout(() => jumpToSection(id), 450);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const t = window.setTimeout(() => smoothScrollToId(id, false), 30);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return null;
};
