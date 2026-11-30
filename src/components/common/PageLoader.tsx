import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface PageLoaderProps {
  /** How long the loader stays before fading out (ms). */
  duration?: number;
  label?: string;
}

/**
 * Full-screen branded loading screen shown when a page opens.
 * Covers the whole viewport (header included), then fades away.
 */
export const PageLoader: React.FC<PageLoaderProps> = ({ duration = 900, label = 'Loading' }) => {
  const [phase, setPhase] = useState<'in' | 'out' | 'done'>('in');

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const out = window.setTimeout(() => setPhase('out'), duration);
    const done = window.setTimeout(() => setPhase('done'), duration + 450);
    return () => {
      window.clearTimeout(out);
      window.clearTimeout(done);
      document.body.style.overflow = prev;
    };
  }, [duration]);

  useEffect(() => {
    if (phase === 'done') document.body.style.overflow = '';
  }, [phase]);

  if (phase === 'done') return null;

  // Portal to <body> so it always covers the whole screen, even while the
  // page content below is mid-animation.
  return createPortal(
    <div
      className={`page-loader ${phase === 'out' ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      style={{ ['--loader-duration' as string]: `${duration}ms` }}
    >
      <div className="page-loader-inner">
        <img src="/brand/logo-white.png" alt="" className="page-loader-logo logo-on-dark" />
        <img src="/brand/logo-black.png" alt="" className="page-loader-logo logo-on-light" />
        <span className="page-loader-track" aria-hidden="true">
          <span className="page-loader-bar" />
        </span>
        <span className="sr-only">{label}…</span>
      </div>
    </div>,
    document.body
  );
};
