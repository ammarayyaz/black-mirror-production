import React, { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Footer } from './components/common/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { SiteHeader } from './components/common/SiteHeader';
import { HomePage } from './pages/HomePage';

// Other pages load on demand, so the home page doesn't download their code.
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const PortalLoginPage = lazy(() => import('./pages/PortalLoginPage').then((m) => ({ default: m.PortalLoginPage })));
import { InquireModal } from './components/modals/InquireModal';
import { LightboxModal } from './components/modals/LightboxModal';
import { ToastNotification } from './components/common/ToastNotification';
import { useScrollReveal } from './lib/useScrollReveal';
import { FILM_SRC } from './data/works';

const THEME_KEY = 'bmp-theme';

// A title and description per page, so each route doesn't present itself as
// the homepage. index.html holds the homepage values for crawlers that don't
// run JavaScript.
const SITE_TITLE = 'Black Mirror Production | Commercials & Brand Films in Multan';
const SITE_DESCRIPTION =
  'Commercial production company in Multan, Pakistan. We plan, shoot and deliver TV and social commercials, brand films and brand documentaries.';
const PAGE_META: Record<string, { title: string; description: string }> = {
  '/services': {
    title: 'Video Production Services: DVCs & Documentaries | Black Mirror',
    description:
      'DVC commercials, brand documentaries, production documentaries and explainer videos, made by one production team in Multan, Pakistan.',
  },
  '/contact': {
    title: 'Contact Black Mirror Production | Book a Shoot in Multan',
    description:
      'Tell us about your commercial, brand film or documentary. Email inquiries@blackmirrorpro.com. Studio hours Monday to Saturday, 09:00 to 19:00.',
  },
  '/careers': {
    title: 'Careers at Black Mirror Production | Join the Crew',
    description:
      'Open roles and general applications at Black Mirror Production, a commercial and brand film studio in Multan, Pakistan.',
  },
  '/portal/login': {
    title: 'Client Portal Sign In | Black Mirror Production',
    description: 'Sign in to the Black Mirror Production client portal.',
  },
};
PAGE_META['/portal'] = PAGE_META['/portal/login'];

const applyPageMeta = (pathname: string) => {
  const meta = PAGE_META[pathname] ?? { title: SITE_TITLE, description: SITE_DESCRIPTION };
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
};
const DEFAULT_REEL = FILM_SRC;

const readInitialTheme = (): boolean => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light') return false;
  } catch {
    /* storage unavailable */
  }
  return true; // Dark is the studio default.
};

const applyTheme = (dark: boolean) => {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.body.classList.toggle('dark-mode', dark);
};

const isTypingTarget = (el: EventTarget | null) => {
  const node = el as HTMLElement | null;
  if (!node) return false;
  return node.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(node.tagName);
};

const AppContent: React.FC = () => {
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<string>(DEFAULT_REEL);
  const [isInquireOpen, setIsInquireOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Hero tries to play with sound on landing
  const [isDark, setIsDark] = useState(readInitialTheme);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const location = useLocation();
  const isHome = location.pathname === '/';
  useScrollReveal(location.pathname);

  useEffect(() => {
    applyPageMeta(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    applyTheme(isDark);
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => setIsDark((prev) => !prev), []);
  const handleToggleSound = useCallback(() => setIsMuted((prev) => !prev), []);

  // Close modals on route changes
  useEffect(() => {
    setIsReelOpen(false);
    setIsInquireOpen(false);
  }, [location.pathname]);

  const handleOpenReel = useCallback((videoSrc?: string) => {
    setCurrentVideo(videoSrc || DEFAULT_REEL);
    setIsReelOpen(true);
  }, []);

  const handleCloseReel = useCallback(() => setIsReelOpen(false), []);
  const handleOpenInquire = useCallback(() => setIsInquireOpen(true), []);
  const handleCloseInquire = useCallback(() => setIsInquireOpen(false), []);

  const handleShowToast = useCallback((msg: string) => {
    window.clearTimeout(toastTimer.current);
    setToastMessage(msg);
    toastTimer.current = window.setTimeout(() => setToastMessage(null), 4000);
  }, []);

  // Keyboard shortcuts: Escape closes modals; M / T toggle sound / theme
  // (ignored while typing or when a modifier key is held).
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isReelOpen) handleCloseReel();
        if (isInquireOpen) handleCloseInquire();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      if ((e.key === 'm' || e.key === 'M') && isHome) {
        handleToggleSound();
      } else if (e.key === 't' || e.key === 'T') {
        handleToggleTheme();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isReelOpen, isInquireOpen, isHome, handleCloseReel, handleCloseInquire, handleToggleSound, handleToggleTheme]);

  return (
    // overflow-x: clip (not hidden): hidden would make this a scroll container
    // and break position: sticky (used by the pinned camera intro).
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] flex flex-col font-sans overflow-x-clip w-full max-w-full">
      <SiteHeader
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenInquire={handleOpenInquire}
        sound={isHome ? { isMuted, onToggle: handleToggleSound } : undefined}
      />

      <div className="flex-1 w-full route-enter" id="main-content" tabIndex={-1} key={location.pathname}>
        {/* Full-height placeholder while a page's code loads, so the footer doesn't jump up. */}
        <Suspense fallback={<div className="min-h-[100dvh]" aria-busy="true" />}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenReel={handleOpenReel}
                isMuted={isMuted}
                onToggleSound={handleToggleSound}
                onOpenInquire={handleOpenInquire}
                onShowToast={handleShowToast}
                isReelModalOpen={isReelOpen}
              />
            }
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage onShowToast={handleShowToast} />} />
          <Route path="/careers" element={<CareersPage onShowToast={handleShowToast} />} />
          <Route path="/portal" element={<PortalLoginPage />} />
          <Route path="/portal/login" element={<PortalLoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </div>

      {/* The client portal is a full-screen page with no footer. */}
      {!location.pathname.startsWith('/portal') && <Footer />}

      <InquireModal isOpen={isInquireOpen} onClose={handleCloseInquire} onShowToast={handleShowToast} />

      <LightboxModal
        isOpen={isReelOpen}
        videoSrc={currentVideo}
        caption="Black Mirror Production · Master Cinema Showreel"
        onClose={handleCloseReel}
      />

      <ToastNotification message={toastMessage} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
