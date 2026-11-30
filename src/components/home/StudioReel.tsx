import React, { useEffect, useRef, useState } from 'react';

const REEL_SRC = '/media/bmp-studio-reel.mp4';
const REEL_POSTER = '/media/bmp-studio-reel-poster.jpg';

/**
 * Studio intro reel (20s, with voice-over) for the About section.
 * Minimal controls: a centred play/pause button and a mute toggle.
 * Never autoplays; pauses when scrolled away.
 */
export const StudioReel: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) videoRef.current?.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      if (v.ended) v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <figure ref={wrapRef} className={`studio-reel ${playing ? 'is-playing' : ''}`}>
      <video
        ref={videoRef}
        className="studio-reel-video"
        src={REEL_SRC}
        poster={REEL_POSTER}
        preload="none"
        playsInline
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onClick={togglePlay}
        aria-label="Black Mirror Production studio reel"
      />

      <button
        type="button"
        className="studio-reel-play"
        onClick={togglePlay}
        aria-label={playing ? 'Pause studio reel' : 'Play studio reel'}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg className="studio-reel-play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="7 4 20 12 7 20 7 4" />
          </svg>
        )}
      </button>

      <button
        type="button"
        className="studio-reel-mute"
        onClick={toggleMute}
        aria-label={muted ? 'Unmute studio reel' : 'Mute studio reel'}
        aria-pressed={muted}
      >
        {muted ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </button>
    </figure>
  );
};
