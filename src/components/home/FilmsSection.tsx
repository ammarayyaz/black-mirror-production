import React, { useCallback, useEffect, useRef, useState } from 'react';
import { WORKS } from '../../data/works';

interface FilmsSectionProps {
  onOpenReel?: (videoSrc?: string) => void;
}

const N = WORKS.length;
/** Arrows, dots, swiping and the counter only make sense with two or more films. */
const MULTI = N > 1;
const HIDDEN = 3; // |offset| at which a card is fully off-stage
const DRAG_THRESHOLD = 60; // px of horizontal drag that changes the film

/** Shortest signed distance from the active card, so the carousel loops forever. */
const offsetOf = (i: number, active: number) => {
  let o = (i - active) % N;
  if (o > N / 2) o -= N;
  if (o <= -N / 2) o += N;
  return o;
};

type Pos = { o: number; instant: boolean };
const positionsFor = (active: number): Pos[] => WORKS.map((_, i) => ({ o: offsetOf(i, active), instant: false }));

/** Visual state for a card `o` steps from the centre. */
const cardStyle = (o: number, instant: boolean, dragging: boolean): React.CSSProperties => {
  const a = Math.min(Math.abs(o), HIDDEN);
  // Only the centre card and one card on each side are visible; no blur anywhere.
  const scale = [1, 0.88, 0.8, 0.7][a];
  const opacity = [1, 0.85, 0, 0][a];
  return {
    transform: `translateX(calc(${Math.sign(o) * [0, 1, 1.75, 2.4][a]} * var(--stack-shift) + var(--stack-drag, 0px))) scale(${scale})`,
    opacity,
    filter: 'none',
    zIndex: 10 - a,
    transition: instant || dragging ? 'none' : undefined,
    pointerEvents: a >= HIDDEN ? 'none' : undefined,
  };
};

const PlayIcon: React.FC<{ className?: string }> = ({ className = 'showcase-icon-play' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

const ArrowIcon: React.FC<{ dir: 'left' | 'right' }> = ({ dir }) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    {dir === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
  </svg>
);

export const FilmsSection: React.FC<FilmsSectionProps> = ({ onOpenReel }) => {
  const [active, setActive] = useState(0);
  const [positions, setPositions] = useState<Pos[]>(() => positionsFor(0));
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const positionsRef = useRef(positions);
  positionsRef.current = positions;
  const frame = useRef(0);
  const drag = useRef<{ x: number; id: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  // Move to a film. A card that wraps round the loop first jumps (invisibly)
  // to the off-stage edge it should enter from, then animates in.
  const goTo = useCallback((target: number) => {
    const next = ((target % N) + N) % N;
    const prev = positionsRef.current;
    const final = positionsFor(next);
    const staged = final.map((p, i) =>
      Math.abs(p.o - prev[i].o) > N / 2 ? { o: Math.sign(p.o || 1) * HIDDEN, instant: true } : p
    );
    setActive(next);
    cancelAnimationFrame(frame.current);
    if (staged.some((p) => p.instant)) {
      setPositions(staged);
      frame.current = requestAnimationFrame(() => {
        frame.current = requestAnimationFrame(() => setPositions(final));
      });
    } else {
      setPositions(final);
    }
  }, []);

  const step = useCallback((dir: 1 | -1) => goTo(active + dir), [active, goTo]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Only play while the carousel is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Centre card plays; every other card is paused on its still.
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && inView) {
        v.muted = true;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active, inView]);

  // Arrow keys move the carousel while it's on screen (not while typing or in a dialog).
  useEffect(() => {
    if (!inView || !MULTI) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName))) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inView, step]);

  // Drag / swipe.
  const onPointerDown = (e: React.PointerEvent) => {
    if (!MULTI || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag.current = { x: e.clientX, id: e.pointerId, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) setDragX(dx);
  };
  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved) {
      suppressClick.current = true;
      window.setTimeout(() => (suppressClick.current = false), 0);
      const dx = e.clientX - d.x;
      setDragging(false);
      setDragX(0);
      if (dx <= -DRAG_THRESHOLD) step(1);
      else if (dx >= DRAG_THRESHOLD) step(-1);
    }
  };

  const onCardClick = (i: number) => {
    if (suppressClick.current) return;
    if (i === active) onOpenReel?.(WORKS[i].videoSrc);
    else goTo(i);
  };

  const current = WORKS[active];

  return (
    <section className="section-block edge-to-edge-section" id="films" aria-labelledby="films-title">
      <div className="films-content-wrap">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">Featured Commercial &amp; Brand Campaigns</span>
            <h2 className="section-title" id="films-title">Selected Works</h2>
          </div>
        </div>
      </div>

      <div
        ref={rootRef}
        className={MULTI ? 'stack-carousel' : 'stack-carousel is-single'}
        data-carousel-container="true"
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected works carousel"
      >
        <div
          className={`stack-viewport embla__viewport ${dragging ? 'is-dragging' : ''}`}
          style={{ ['--stack-drag' as string]: `${dragX}px` }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {WORKS.map((work, i) => {
            const pos = positions[i];
            const isActive = i === active;
            const hidden = Math.abs(pos.o) >= HIDDEN;
            return (
              <article
                key={work.id}
                className={`stack-card ${isActive ? 'is-active' : ''}`}
                data-carousel-card="true"
                data-active={isActive ? 'true' : 'false'}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${N}: ${work.title}`}
                aria-hidden={hidden || undefined}
                style={cardStyle(pos.o, pos.instant, dragging)}
              >
                <button
                  type="button"
                  className="stack-card-hit"
                  tabIndex={hidden ? -1 : 0}
                  aria-label={isActive ? `Play ${work.title} full screen` : `Show ${work.title}`}
                  onClick={() => onCardClick(i)}
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    className="stack-card-video"
                    src={work.videoSrc}
                    poster={work.still}
                    muted
                    loop
                    playsInline
                    preload={isActive && inView ? 'auto' : 'none'}
                    aria-hidden="true"
                    draggable={false}
                  />
                  <span className="stack-card-shade" aria-hidden="true" />
                  <span className="stack-card-client">{work.client}</span>
                  <span className="stack-card-play" aria-hidden="true">
                    <span className="showcase-play-bubble">
                      <PlayIcon />
                    </span>
                  </span>
                  <span className="stack-card-caption">
                    <span className="stack-card-title">{work.title}</span>
                    <span className="stack-card-sub">{work.subtitle}</span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        {MULTI && (<>
        <button
          type="button"
          className="stack-arrow stack-arrow--prev"
          data-carousel-prev="true"
          aria-label="Previous film"
          onClick={() => step(-1)}
        >
          <ArrowIcon dir="left" />
        </button>
        <button
          type="button"
          className="stack-arrow stack-arrow--next"
          data-carousel-next="true"
          aria-label="Next film"
          onClick={() => step(1)}
        >
          <ArrowIcon dir="right" />
        </button>
        </>)}
      </div>

      <div className="stack-info">
        {MULTI && (
        <div className="stack-info-text" key={current.id} aria-live="polite">
          <span className="stack-counter">
            {String(active + 1).padStart(2, '0')} <span aria-hidden="true">/</span> {String(N).padStart(2, '0')}
          </span>
          <span className="sr-only">Now showing: {current.title}, {current.subtitle}</span>
        </div>
        )}

        {MULTI && (
        <div className="stack-dots" role="group" aria-label="Choose a film">
          {WORKS.map((w, i) => (
            <button
              key={w.id}
              type="button"
              className={`stack-dot ${i === active ? 'is-active' : ''}`}
              aria-label={`Show ${w.title}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        )}

        <button type="button" onClick={() => onOpenReel?.(current.videoSrc)} className="film-play-btn">
          <PlayIcon className="w-3.5 h-3.5" />
          <span>Watch Full Film</span>
        </button>
      </div>
    </section>
  );
};
