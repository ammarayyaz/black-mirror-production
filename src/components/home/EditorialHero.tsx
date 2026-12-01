import React, { useRef, useState, useEffect, useCallback } from 'react';
import { SOCIAL_LINKS } from '../../data/studio';
import { smoothScrollToId } from '../../lib/smoothScroll';
import { FILM_SRC } from '../../data/works';
interface EditorialHeroProps {
  onOpenReel?: (videoSrc?: string) => void;
  isMuted: boolean;
  onToggleSound: () => void;
  isReelModalOpen?: boolean;
}

const HERO_SRC = FILM_SRC;
// Only real user activations can unlock audio. Scroll/wheel are not activations,
// and unmuting on them makes Chrome pause the film instead.
const ACTIVATION_EVENTS = ['pointerdown', 'keydown', 'touchend'] as const;

const formatTime = (t: number) => {
  const mins = Math.floor(t / 60);
  const secs = Math.floor(t % 60);
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  onOpenReel,
  isMuted,
  onToggleSound,
  isReelModalOpen = false,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);
  const userPaused = useRef(false);
  const mutedRef = useRef(isMuted);
  mutedRef.current = isMuted;

  // Start playback; fall back to muted autoplay if the browser blocks sound,
  // then restore sound on the visitor's first real interaction.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = 1.0;

    const unlock = () => {
      if (mutedRef.current) return cleanup();
      video.muted = false;
      video.play().catch(() => {});
      setAudioBlocked(false);
      cleanup();
    };
    const cleanup = () => {
      ACTIVATION_EVENTS.forEach((evt) => window.removeEventListener(evt, unlock, true));
    };

    const start = async () => {
      if (!mutedRef.current) {
        video.muted = false;
        try {
          await video.play();
          setIsPlaying(true);
          return;
        } catch {
          setAudioBlocked(true);
        }
      }
      video.muted = true;
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      if (!mutedRef.current) {
        ACTIVATION_EVENTS.forEach((evt) => window.addEventListener(evt, unlock, { capture: true, passive: true }));
      }
    };

    start();
    return cleanup;
  }, []);

  // Keep the element in sync with the global mute toggle.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
    if (!isMuted) {
      video.volume = 1.0;
      setAudioBlocked(false);
    }
  }, [isMuted]);

  // Pause when scrolled away or when the showreel modal is open; resume otherwise.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isReelModalOpen || !isOnScreen) {
      video.pause();
    } else if (!userPaused.current) {
      video.muted = isMuted;
      video.play().catch(() => {
        // Sound blocked: keep the picture moving.
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, [isReelModalOpen, isOnScreen, isMuted]);

  // Cinema mode hides all interface chrome (including the global header).
  useEffect(() => {
    document.body.classList.toggle('cinema-mode', isCinemaMode);
    if (!isCinemaMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCinemaMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('cinema-mode');
    };
  }, [isCinemaMode]);

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const d = v.duration || 0;
    setCurrentTime(v.currentTime);
    setDuration(d);
    setProgress(d ? (v.currentTime / d) * 100 : 0);
  };

  const handlePlayPause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const handleFullscreen = () => {
    videoRef.current?.requestFullscreen?.().catch(() => {});
  };

  const seekTo = useCallback((ratio: number) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    v.currentTime = Math.min(Math.max(ratio, 0), 1) * v.duration;
  }, []);

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seekTo((e.clientX - rect.left) / rect.width);
  };

  const handleScrubKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const step = 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      v.currentTime = Math.min(v.currentTime + step, v.duration);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      v.currentTime = Math.max(v.currentTime - step, 0);
    } else if (e.key === 'Home') {
      e.preventDefault();
      seekTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      seekTo(0.999);
    }
  };

  const enableSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.volume = 1.0;
    v.play().catch(() => {});
    setAudioBlocked(false);
    if (isMuted) onToggleSound();
  };

  const scrollToFilms = () => {
    smoothScrollToId('films');
  };

  return (
    <div ref={stageRef} className={`frame-canvas-stage ${isCinemaMode ? 'cinema-active' : ''}`}>
      <section className="ui-frame-card" id="heroFrame" aria-label="Black Mirror Production showreel">
        {/* Clicking the film turns its sound on (pointer convenience; the header button is the accessible control). */}
        <div className="frame-video-viewport cursor-pointer" id="heroVideoWrapper" style={{ pointerEvents: 'auto' }} onClick={enableSound}>
          <video
            ref={videoRef}
            id="heroVideo"
            className="frame-video-main"
            src={HERO_SRC}
            poster="/media/poster-gvfh.webp"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            aria-hidden="true"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
          <div className="frame-video-scrim" />
        </div>

        {audioBlocked && isPlaying && !isMuted && (
          <button
            type="button"
            id="heroSoundHint"
            onClick={enableSound}
            className="hero-sound-hint"
            aria-label="Turn on sound"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
            <span>Tap for sound</span>
          </button>
        )}

        <div className="frame-center-content" id="frameCenterContent">
          <span className="frame-kicker-tag">DIGITAL VIDEO COMMERCIALS / CINEMATOGRAPHY</span>
          {/* Both visible lines form the heading, so search engines read
              "Black Mirror Production Studio", not just "Black Mirror". */}
          <h1 className="frame-title-wrap" id="frameHeadline">
            <span className="frame-title-discover font-display font-semibold tracking-tight">BLACK MIRROR</span>{' '}
            <span className="frame-author-name">PRODUCTION STUDIO</span>
          </h1>
        </div>

        <div className="frame-bottom-bar">
          <div className="frame-bottom-left" />

          <div className="frame-bottom-center flex items-center gap-2.5">
            <button type="button" className="frame-start-btn" id="frameStartBtn" onClick={scrollToFilms}>
              <span>Explore Films</span>
            </button>
            <button type="button" className="frame-start-btn frame-start-btn--solid" onClick={() => onOpenReel?.(HERO_SRC)}>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
              <span>Watch Reel</span>
            </button>
          </div>

          <div className="frame-bottom-right">
            <div className="frame-social-row">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="frame-social-link"
                    title={s.name}
                    aria-label={`${s.label} (opens in a new tab)`}
                  >
                    <Icon className="svg-icon" strokeWidth={2} aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="frame-aux-controls">
              <button
                type="button"
                className="frame-aux-btn"
                id="playPauseBtn"
                title={isPlaying ? 'Pause' : 'Play'}
                aria-label={isPlaying ? 'Pause hero film' : 'Play hero film'}
                onClick={handlePlayPause}
              >
                {isPlaying ? (
                  <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <rect height="16" width="4" x="6" y="4" />
                    <rect height="16" width="4" x="14" y="4" />
                  </svg>
                ) : (
                  <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                className="frame-aux-btn"
                id="cinemaModeBtn"
                title="Cinema mode (hide interface)"
                aria-label="Cinema mode"
                aria-pressed={isCinemaMode}
                onClick={() => setIsCinemaMode((v) => !v)}
              >
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="2" />
                  <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
                </svg>
              </button>

              <button
                type="button"
                className="frame-aux-btn"
                id="fullscreenBtn"
                title="Fullscreen"
                aria-label="Play hero film fullscreen"
                onClick={handleFullscreen}
              >
                <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" x2="14" y1="3" y2="10" />
                  <line x1="3" x2="10" y1="21" y2="14" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {isCinemaMode && (
          <button type="button" className="exit-cinema-btn" id="exitCinemaBtn" onClick={() => setIsCinemaMode(false)}>
            <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </svg>
            <span>Exit Cinema</span>
          </button>
        )}

        <div
          className="video-progress-container"
          id="progressContainer"
          role="slider"
          tabIndex={0}
          aria-label="Hero film position"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
          onClick={handleScrub}
          onKeyDown={handleScrubKey}
        >
          <div className="video-progress-bar" id="progressBar" style={{ transform: `scaleX(${Math.min(Math.max(progress, 0), 100) / 100})` }} />
          <span className="video-time-bubble" id="timeBubble">{formatTime(currentTime)}</span>
        </div>
      </section>
    </div>
  );
};
