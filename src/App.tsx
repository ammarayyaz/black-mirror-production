import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LeftNavbar } from './components/navigation/LeftNavbar';
import { Footer } from './components/common/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { InquireModal } from './components/modals/InquireModal';
import { LightboxModal } from './components/modals/LightboxModal';
import { ToastNotification } from './components/common/ToastNotification';

const AppContent: React.FC = () => {
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<string>('/media/GVFH - DVC.mp4');
  const [isInquireOpen, setIsInquireOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Unmuted by default so hero audio plays automatically on landing
  const [isDark, setIsDark] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const location = useLocation();

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.body.classList.add('dark-mode');
  }, []);

  // Theme toggle
  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      const themeStr = next ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', themeStr);
      if (next) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
      return next;
    });
  }, []);

  // Sound toggle
  const handleToggleSound = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  // Close modals on route changes
  useEffect(() => {
    setIsReelOpen(false);
    setIsInquireOpen(false);
  }, [location.pathname]);

  const handleOpenReel = useCallback((videoSrc?: string) => {
    if (videoSrc) {
      setCurrentVideo(videoSrc);
    } else {
      setCurrentVideo('/media/GVFH - DVC.mp4');
    }
    setIsReelOpen(true);
  }, []);

  const handleCloseReel = useCallback(() => {
    setIsReelOpen(false);
  }, []);

  const handleOpenInquire = useCallback(() => {
    setIsInquireOpen(true);
  }, []);

  const handleCloseInquire = useCallback(() => {
    setIsInquireOpen(false);
  }, []);

  const handleShowToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  // Keyboard navigation: Escape key closes active modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isReelOpen) handleCloseReel();
        if (isInquireOpen) handleCloseInquire();
      } else if (e.key === 'm' || e.key === 'M') {
        handleToggleSound();
      } else if (e.key === 't' || e.key === 'T') {
        handleToggleTheme();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isReelOpen, isInquireOpen, handleCloseReel, handleCloseInquire, handleToggleSound, handleToggleTheme]);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] flex flex-col font-sans overflow-x-hidden w-full max-w-full">
      {/* Minimal Left Dock Navigation Bar */}
      <LeftNavbar
        isMuted={isMuted}
        onToggleSound={handleToggleSound}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenInquire={handleOpenInquire}
      />

      {/* Main Dynamic Route Content */}
      <div className="flex-1 w-full">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenReel={handleOpenReel}
                isMuted={isMuted}
                onToggleSound={handleToggleSound}
                isDark={isDark}
                onToggleTheme={handleToggleTheme}
                onOpenInquire={handleOpenInquire}
                onShowToast={handleShowToast}
                isReelModalOpen={isReelOpen}
              />
            }
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      {/* Studio Minimal Footer */}
      <Footer />

      {/* Global Inquire Modal */}
      <InquireModal
        isOpen={isInquireOpen}
        onClose={handleCloseInquire}
        onShowToast={handleShowToast}
      />

      {/* Global Lightbox / Showreel Modal */}
      <LightboxModal
        isOpen={isReelOpen}
        videoSrc={currentVideo}
        caption="Black Mirror Production &middot; Master Cinema Showreel"
        onClose={handleCloseReel}
      />

      {/* Global Toast Notification */}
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
