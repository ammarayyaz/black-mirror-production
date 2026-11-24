import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface EditorialHeroProps {
  onOpenReel?: (videoSrc?: string) => void;
  isMuted?: boolean;
  onToggleSound?: () => void;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onOpenInquire?: () => void;
  isReelModalOpen?: boolean;
}

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  onOpenReel,
  isMuted: propIsMuted,
  onToggleSound: propOnToggleSound,
  isDark = true,
  onToggleTheme,
  onOpenInquire,
  isReelModalOpen = false,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [internalMuted, setInternalMuted] = useState(false); // Default unmuted so hero sound automatically plays on landing!
  const isMuted = propIsMuted !== undefined ? propIsMuted : internalMuted;
  const onToggleSound = propOnToggleSound || (() => setInternalMuted((prev) => !prev));

  const [isPlaying, setIsPlaying] = useState(true);
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeText, setTimeText] = useState('00:00');
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Fast, hardware-accelerated scroll detection for instant glass blur
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 15);
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Autoplay video with sound automatically on landing
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = 1.0;

    const playWithAudio = async () => {
      // If unmuted (default), attempt direct unmuted playback
      if (!isMuted) {
        video.muted = false;
        try {
          await video.play();
          setIsPlaying(true);
          setAudioBlocked(false);
          return;
        } catch (err) {
          console.warn('Direct unmuted autoplay prevented by browser policy without user gesture:', err);
          setAudioBlocked(true);
        }
      }

      // If browser policy blocked unmuted autoplay, immediately start playing muted
      // so the video runs smoothly and is never frozen:
      video.muted = true;
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        // Fallback
      }

      // If user intended audio to play (!isMuted), listen for first user interaction anywhere on the window
      if (!isMuted) {
        const enableAudioOnFirstGesture = () => {
          if (!video) return;
          video.muted = false;
          video.volume = 1.0;
          video.play().catch(() => {});
          setAudioBlocked(false);
          removeGestureListeners();
        };

        const removeGestureListeners = () => {
          ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'scroll', 'wheel'].forEach((event) => {
            window.removeEventListener(event, enableAudioOnFirstGesture, true);
          });
        };

        ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'scroll', 'wheel'].forEach((event) => {
          window.addEventListener(event, enableAudioOnFirstGesture, { capture: true, once: true, passive: true });
        });
      }
    };

    playWithAudio();
  }, []);

  // Synchronize mute state when toggled
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    if (!isMuted) {
      video.volume = 1.0;
      video.play().catch(() => {});
      setAudioBlocked(false);
    }
  }, [isMuted]);

  // Pause hero video when global reel modal is open to avoid overlapping audio
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isReelModalOpen) {
      video.pause();
    } else {
      video.muted = isMuted;
      video.play().catch(() => {});
    }
  }, [isReelModalOpen, isMuted]);

  // Video time update
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || 1;
    setProgress((current / duration) * 100);

    const mins = Math.floor(current / 60);
    const secs = Math.floor(current % 60);
    setTimeText(`${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`);
  };

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = pos * (videoRef.current.duration || 1);
  };

  const handleVideoWrapperClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.muted || isMuted) {
      video.muted = false;
      video.volume = 1.0;
      video.play().catch(() => {});
      setAudioBlocked(false);
      if (isMuted) {
        onToggleSound();
      }
    }
  };

  const scrollToFilms = () => {
    if (videoRef.current && videoRef.current.muted) {
      videoRef.current.muted = false;
      videoRef.current.volume = 1.0;
      videoRef.current.play().catch(() => {});
      setAudioBlocked(false);
      if (isMuted) onToggleSound();
    }
    const el = document.getElementById('films');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`frame-canvas-stage ${isCinemaMode ? 'cinema-active' : ''}`}>
      {/* Floating Elevated UI Card */}
      <div
        className="ui-frame-card"
        id="heroFrame"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target && !target.closest('button, a, input, [role="button"], .video-progress-container')) {
            handleVideoWrapperClick();
          }
        }}
      >
        {/* Inner Frame Header Bar */}
        <header className={`frame-header-bar ${isScrolled ? 'scrolled' : ''}`}>
          <div className="frame-header-left flex items-center gap-6">
            <a href="#heroFrame" className="frame-brand-link flex items-center gap-3">
              <img
                src={
                  isDark
                    ? '/brand/logo-white.png'
                    : isScrolled
                    ? '/brand/logo-black.png'
                    : '/brand/logo-white.png'
                }
                alt="Black Mirror Production"
                className="h-7 w-auto object-contain transition-opacity duration-150"
              />
            </a>
            <nav className="frame-nav-menu">
              <a href="#films" className="frame-nav-link">Films</a>
              <a href="#about" className="frame-nav-link">About</a>
              <a href="#gear" className="frame-nav-link">Gear</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); onOpenInquire?.(); }} className="frame-nav-link">Contact</a>
              <Link to="/services" className="frame-nav-link">Services</Link>
            </nav>
          </div>

          <div className="frame-header-right">
            {/* Theme Toggle Button */}
            <button
              type="button"
              id="themeToggleBtn"
              className="frame-action-btn"
              title="Toggle Light / Dark Mode (T)"
              aria-label="Toggle Theme"
              onClick={onToggleTheme}
            >
              {isDark ? (
                <svg className="svg-icon icon-theme-sun" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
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
                <svg className="svg-icon icon-theme-moon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              <span className="frame-btn-text" id="themeLabel">{isDark ? 'Dark' : 'Light'}</span>
            </button>

            {/* Sound Toggle Button */}
            <button
              type="button"
              id="soundToggleBtn"
              className="frame-action-btn"
              title="Toggle Audio (M)"
              aria-label="Toggle Sound"
              onClick={onToggleSound}
            >
              {isMuted ? (
                <svg className="svg-icon icon-muted" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <line x1="1" x2="23" y1="1" y2="23" />
                  <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
                  <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
                  <line x1="12" x2="12" y1="19" y2="23" />
                  <line x1="8" x2="16" y1="23" y2="23" />
                </svg>
              ) : (
                <div className="nav-sound-wave" style={{ display: 'flex' }}>
                  <span className="wave-bar bar-1" />
                  <span className="wave-bar bar-2" />
                  <span className="wave-bar bar-3" />
                </div>
              )}
              <span className="frame-btn-text" id="soundLabel">{isMuted ? 'Muted' : 'Sound'}</span>
            </button>

            {/* Contact Pill Button */}
            <button
              type="button"
              id="openInquireHeaderBtn"
              className="frame-inquire-pill"
              onClick={onOpenInquire}
            >
              <span>Contact</span>
            </button>
          </div>
        </header>

        {/* Video Viewport inside Frame */}
        <div
          className="frame-video-viewport cursor-pointer relative"
          id="heroVideoWrapper"
          style={{ pointerEvents: 'auto' }}
          onClick={handleVideoWrapperClick}
        >
          <video
            ref={videoRef}
            id="heroVideo"
            className="frame-video-main"
            src="/media/GVFH - DVC.mp4"
            poster="/media/poster-gvfh.webp"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
          />
          <div className="frame-video-scrim" />

          {/* Fallback Unmute Indicator if browser policy held audio before first user touch */}
          {audioBlocked && isPlaying && (
            <button
              type="button"
              id="heroSoundHint"
              onClick={(e) => {
                e.stopPropagation();
                handleVideoWrapperClick();
              }}
              className="absolute bottom-6 right-6 z-20 px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-white text-[11px] font-medium tracking-wider uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-all cursor-pointer shadow-xl animate-pulse"
              aria-label="Turn on Audio"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
              <span>Turn on Sound [M]</span>
            </button>
          )}
        </div>

        {/* Center Architectural Headline (Unslop & Static) */}
        <div className="frame-center-content" id="frameCenterContent">
          <span className="frame-kicker-tag">DIGITAL VIDEO COMMERCIALS / CINEMATOGRAPHY</span>
          <h1 className="frame-title-discover font-display font-semibold tracking-tight" id="frameHeadline">
            BLACK MIRROR
          </h1>
          <span className="frame-author-name">PRODUCTION STUDIO</span>
        </div>

        {/* Frame Bottom Bar */}
        <div className="frame-bottom-bar">
          {/* Left: Spacer to maintain 3-column grid alignment */}
          <div className="frame-bottom-left" />

          {/* Center: Outlined Glassmorphic Button */}
          <div className="frame-bottom-center flex items-center gap-2.5">
            <button
              type="button"
              className="frame-start-btn"
              id="frameStartBtn"
              onClick={scrollToFilms}
            >
              <span>EXPLORE FILMS</span>
            </button>
            <button
              type="button"
              className="frame-start-btn"
              onClick={() => onOpenReel?.('/media/GVFH - DVC.mp4')}
            >
              <span>WATCH REEL</span>
            </button>
          </div>

          {/* Right: Social Media Icons + Aux Controls */}
          <div className="frame-bottom-right">
            <div className="frame-social-row">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="frame-social-link"
                title="YouTube Channel"
                aria-label="YouTube"
              >
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="frame-social-link"
                title="Instagram Profile"
                aria-label="Instagram"
              >
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <rect height="20" rx="5" ry="5" width="20" x="2" y="2" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="frame-social-link"
                title="LinkedIn Profile"
                aria-label="LinkedIn"
              >
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect height="12" width="4" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>

            {/* Video Aux Controls */}
            <div className="frame-aux-controls">
              <button
                type="button"
                className="frame-aux-btn"
                id="playPauseBtn"
                title="Play / Pause"
                aria-label="Play or Pause"
                onClick={handlePlayPause}
              >
                {isPlaying ? (
                  <svg className="svg-icon icon-pause" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                    <rect height="16" width="4" x="6" y="4" />
                    <rect height="16" width="4" x="14" y="4" />
                  </svg>
                ) : (
                  <svg className="svg-icon icon-play" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                className="frame-aux-btn"
                id="cinemaModeBtn"
                title="Toggle Cinema Mode"
                aria-label="Cinema Mode"
                onClick={() => setIsCinemaMode(!isCinemaMode)}
              >
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="2" />
                  <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
                </svg>
              </button>

              <button
                type="button"
                className="frame-aux-btn"
                id="fullscreenBtn"
                title="Fullscreen"
                aria-label="Fullscreen"
                onClick={handleFullscreen}
              >
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" x2="14" y1="3" y2="10" />
                  <line x1="3" x2="10" y1="21" y2="14" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Exit Cinema Button */}
        {isCinemaMode && (
          <button
            type="button"
            className="exit-cinema-btn"
            id="exitCinemaBtn"
            onClick={() => setIsCinemaMode(false)}
          >
            <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </svg>
            <span>Exit Cinema</span>
          </button>
        )}

        {/* Video Progress Scrubber Bar */}
        <div
          className="video-progress-container"
          id="progressContainer"
          title="Click to scrub playback"
          onClick={handleScrub}
        >
          <div className="video-progress-bar" id="progressBar" style={{ width: `${progress}%` }} />
          <span className="video-time-bubble" id="timeBubble">{timeText}</span>
        </div>
      </div>
    </div>
  );
};
