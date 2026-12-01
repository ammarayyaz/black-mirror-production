import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { smoothScrollToId, smoothScrollToY } from '../../lib/smoothScroll';
import { useNotchMorph } from '../../lib/useNotchMorph';

interface SiteHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenInquire: () => void;
  /** Sound control is only shown where there is hero audio (home page). */
  sound?: { isMuted: boolean; onToggle: () => void };
}

const SECTION_LINKS = [
  { id: 'films', label: 'Films' },
  { id: 'about', label: 'About' },
  { id: 'vision', label: 'Vision' },
  { id: 'faqs', label: 'FAQ' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ isDark, onToggleTheme, onOpenInquire, sound }) => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNotch, setIsNotch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLSpanElement>(null);
  useNotchMorph(headerRef, shellRef);

  // Solid glass bar once the page scrolls (always solid away from the hero).
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsScrolled(y > 15);
        // Past this point the bar shrinks into the top "notch". The gap between
        // the enter and exit points stops it flickering when scrolling slowly
        // around the threshold.
        setIsNotch((prev) => (prev ? y > 8 : y > 20));
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view on the home page.
  useEffect(() => {
    if (!isHome) {
      setActiveId(null);
      return;
    }
    const targets = SECTION_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [isHome]);

  // Close the mobile sheet on navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Mobile sheet: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const firstLink = sheetRef.current?.querySelector<HTMLElement>('a, button');
    firstLink?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  // Home and the client portal open on a full-bleed image, so the bar starts clear there.
  const isPortal = pathname.startsWith('/portal');
  // On those pages the clear bar morphs straight into the notch: no
  // full-width glass bar in between.
  const solid = !(isHome || isPortal) || isNotch || menuOpen;
  const logoSrc = isDark || !solid ? '/brand/logo-white.png' : '/brand/logo-black.png';

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    // Wait a frame so the mobile sheet's scroll lock is released first.
    requestAnimationFrame(() => smoothScrollToId(id));
  };

  const renderSectionLink = (l: { id: string; label: string }, className: string) =>
    isHome ? (
      <a
        key={l.id}
        href={`#${l.id}`}
        className={`${className} ${activeId === l.id ? 'is-active' : ''}`}
        aria-current={activeId === l.id ? 'location' : undefined}
        onClick={(e) => handleSectionClick(e, l.id)}
      >
        {l.label}
      </a>
    ) : (
      <Link key={l.id} to={sectionHref(l.id)} className={className} onClick={() => setMenuOpen(false)}>
        {l.label}
      </Link>
    );

  // Home: on the home page scroll back to the top, elsewhere navigate there.
  const goHome = (e: React.MouseEvent) => {
    setMenuOpen(false);
    if (!isHome) return;
    e.preventDefault();
    // Wait a frame so the mobile sheet's scroll lock is released first.
    requestAnimationFrame(() => smoothScrollToY(0));
    history.replaceState(history.state, '', '/');
  };

  // Highlighted while the home page is at the top (above the sections).
  const homeActive = isHome && !isScrolled;

  const openInquire = () => {
    setMenuOpen(false);
    onOpenInquire();
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={`frame-header-bar site-header ${solid ? 'scrolled' : ''} ${isNotch && !menuOpen ? 'is-notch' : ''}`}
      >
        {/* The bar's visible backdrop; sized by a spring in useNotchMorph. */}
        <span ref={shellRef} className="site-header-shell" aria-hidden="true" />
        <Link
          to="/"
          className="frame-brand-link site-header-logo"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              setMenuOpen(false);
              smoothScrollToY(0);
              history.replaceState(history.state, '', '/');
            }
          }}
        >
          {/* The logo is the first big paint on most pages: size it and fetch it first. */}
          <img
            src={logoSrc}
            alt="Black Mirror Production"
            className="h-7 w-auto object-contain"
            width={97}
            height={28}
            fetchPriority="high"
            decoding="async"
          />
        </Link>

        <nav className="frame-nav-menu site-header-nav" aria-label="Primary">
            <Link
              to="/"
              className={`frame-nav-link ${homeActive ? 'is-active' : ''}`}
              aria-current={isHome ? 'page' : undefined}
              onClick={goHome}
            >
              Home
            </Link>
            {SECTION_LINKS.map((l) => renderSectionLink(l, 'frame-nav-link'))}
            {[
              { to: '/services', label: 'Services' },
              { to: '/careers', label: 'Careers' },
              { to: '/contact', label: 'Contact' },
            ].map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className={`frame-nav-link ${pathname === p.to ? 'is-active' : ''}`}
                aria-current={pathname === p.to ? 'page' : undefined}
              >
                {p.label}
              </Link>
            ))}
        </nav>

        <div className="frame-header-right">
          <button
            type="button"
            id="themeToggleBtn"
            className="frame-action-btn"
            title="Switch theme (T)"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={onToggleTheme}
          >
            {isDark ? (
              <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" x2="12" y1="1" y2="3" />
                <line x1="12" x2="12" y1="21" y2="23" />
                <line x1="4.22" x2="5.64" y1="4.22" y2="5.64" />
                <line x1="18.36" x2="19.78" y1="18.36" y2="19.78" />
                <line x1="1" x2="3" y1="12" y2="12" />
                <line x1="21" x2="23" y1="12" y2="12" />
                <line x1="4.22" x2="5.64" y1="19.78" y2="18.36" />
                <line x1="18.36" x2="19.78" y1="5.64" y2="4.22" />
              </svg>
            ) : (
              <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span className="frame-btn-text" id="themeLabel">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          {sound && (
            <button
              type="button"
              id="soundToggleBtn"
              className="frame-action-btn"
              title="Toggle audio (M)"
              aria-label={sound.isMuted ? 'Unmute hero film' : 'Mute hero film'}
              aria-pressed={!sound.isMuted}
              onClick={sound.onToggle}
            >
              {sound.isMuted ? (
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" x2="17" y1="9" y2="15" />
                  <line x1="17" x2="23" y1="9" y2="15" />
                </svg>
              ) : (
                <span className="nav-sound-wave" aria-hidden="true">
                  <span className="wave-bar bar-1" />
                  <span className="wave-bar bar-2" />
                  <span className="wave-bar bar-3" />
                </span>
              )}
              <span className="frame-btn-text" id="soundLabel">{sound.isMuted ? 'Muted' : 'Sound'}</span>
            </button>
          )}

          <Link
            to="/portal/login"
            className="frame-action-btn"
            title="Client portal login"
            aria-label="Client portal login"
            aria-current={pathname.startsWith('/portal') ? 'page' : undefined}
          >
            <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="frame-btn-text">Client login</span>
          </Link>

          <button type="button" id="openInquireHeaderBtn" className="frame-inquire-pill header-cta" onClick={openInquire}>
            <span>Book a Shoot</span>
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className={`site-menu-btn ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="site-menu-bar" />
            <span className="site-menu-bar" />
          </button>
        </div>
      </header>

      {/* Mobile navigation sheet: mounted only while open */}
      {menuOpen && (
      <div
        id="site-mobile-menu"
        ref={sheetRef}
        className="site-mobile-sheet is-open"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <nav className="site-mobile-links" aria-label="Mobile">
          <Link to="/" className="site-mobile-link" onClick={(e) => { goHome(e); }}>
            Home
          </Link>
          {SECTION_LINKS.map((l, i) => (
            <React.Fragment key={l.id}>
              {renderSectionLink(l, 'site-mobile-link')}
              {i === SECTION_LINKS.length - 1 && (
                <Link to="/services" className="site-mobile-link" onClick={() => setMenuOpen(false)}>
                  Services
                </Link>
              )}
            </React.Fragment>
          ))}
          <Link to="/careers" className="site-mobile-link" onClick={() => setMenuOpen(false)}>
            Careers
          </Link>
          <Link to="/contact" className="site-mobile-link" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </nav>
        <div className="site-mobile-footer">
          <Link to="/portal/login" className="ghost-editorial-btn subpage-ghost w-full justify-center mb-3" onClick={() => setMenuOpen(false)}>
            <span>Client login</span>
          </Link>
          <button type="button" className="primary-editorial-btn w-full justify-center" onClick={openInquire}>
            <span>Book a Consultation</span>
          </button>
        </div>
      </div>
      )}
    </>
  );
};
