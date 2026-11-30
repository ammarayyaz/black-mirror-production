import React, { useLayoutEffect, useRef, useState } from 'react';
import { InViewVideo } from '../common/InViewVideo';

interface FilmsSectionProps {
  onOpenReel?: (videoSrc?: string) => void;
}

type Category = 'commercial' | 'documentary' | 'production' | 'explainer';
type Filter = 'all' | Category;

interface Work {
  id: string;
  category: Category;
  client: string;
  title: string;
  subtitle: string;
  still: string;
  videoSrc: string;
}

const FILM_SRC = '/media/GVFH - DVC.mp4';

// Every piece of work, shown together in one showcase.
const WORKS: Work[] = [
  { client: 'Green View Farm House', id: 'expanse', category: 'commercial', title: 'Architectural Expanse', subtitle: 'Estate grounds & façade', still: '/media/project-still-1.jpg', videoSrc: FILM_SRC },
  { client: 'Green View Farm House', id: 'living', category: 'commercial', title: 'Convergence & Living', subtitle: 'Amenities & poolside', still: '/media/project-still-2.jpg', videoSrc: FILM_SRC },
  { client: 'Green View Farm House', id: 'twilight', category: 'commercial', title: 'Twilight Serenity', subtitle: 'Golden hour atmosphere', still: '/media/project-still-3.jpg', videoSrc: FILM_SRC },
  { client: 'Green View Farm House', id: 'master-suite', category: 'documentary', title: 'Master Bedroom Suite', subtitle: 'Interiors & hospitality', still: '/media/project-still-4.jpg', videoSrc: FILM_SRC },
  { client: 'Green View Farm House', id: 'poolside', category: 'production', title: 'Poolside Lifestyle', subtitle: 'Leisure & summer retreat', still: '/media/project-still-5.jpg', videoSrc: FILM_SRC },
  { client: 'Green View Farm House', id: 'identity', category: 'explainer', title: 'Brand Identity Film', subtitle: 'Pool · living · green spaces', still: '/media/project-still-6.jpg', videoSrc: FILM_SRC },
];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'commercial', label: 'DVC Commercial' },
  { id: 'documentary', label: 'Brand Documentary' },
  { id: 'production', label: 'Production Documentary' },
  { id: 'explainer', label: 'Explainer' },
];

const PlayIcon: React.FC<{ className?: string }> = ({ className = 'showcase-icon-play' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

/** Shows the still; plays a muted preview while hovered (pointer devices only). */
const WorkCard: React.FC<{ work: Work; onPlay: (src: string) => void; index: number }> = ({ work, onPlay, index }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  const startPreview = () => {
    if (!canHover || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    videoRef.current?.play().catch(() => {});
  };
  const stopPreview = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
  };

  return (
    <button
      type="button"
      className="verve-reel-card film-reel-btn work-card group"
      aria-label={`Play ${work.title} — ${work.subtitle}`}
      onClick={() => onPlay(work.videoSrc)}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <span className="verve-reel-video-wrap relative block w-full h-full">
        <video
          ref={videoRef}
          src={work.videoSrc}
          poster={work.still}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="verve-reel-top-bar">
          <span className="work-card-client">{work.client}</span>
        </span>
        <span className="verve-play-bubble-wrap">
          <span className="showcase-play-bubble">
            <PlayIcon />
          </span>
        </span>
        <span className="film-reel-caption">
          <span className="film-reel-title">{work.title}</span>
          <span className="film-reel-sub">{work.subtitle}</span>
        </span>
      </span>
    </button>
  );
};

// Showcase heading for each category: the section covers all work, not one project.
const FILTER_COPY: Record<Filter, { badge: string; title: string; text: string }> = {
  all: { badge: 'All Work', title: 'Films We Have Made', text: 'Commercials, brand stories and explainer films made for our clients.' },
  commercial: { badge: 'DVC Commercial', title: 'TV & Online Ads', text: 'Short, eye-catching adverts made for TV and social media.' },
  documentary: { badge: 'Brand Documentary', title: 'Brand Story Films', text: 'The people, places and values behind a brand, told on camera.' },
  production: { badge: 'Production Documentary', title: 'Behind-the-Scenes Films', text: 'How things are made, filmed up close and in real time.' },
  explainer: { badge: 'Explainer', title: 'Explainer Videos', text: 'Simple films that explain a product, place or service.' },
};

export const FilmsSection: React.FC<FilmsSectionProps> = ({ onOpenReel }) => {
  const [filter, setFilter] = useState<Filter>('all');
  const handlePlay = (videoSrc: string) => onOpenReel?.(videoSrc);
  const visible = WORKS.filter((w) => filter === 'all' || w.category === filter);
  const copy = FILTER_COPY[filter];

  // Sliding orange highlight that moves to the selected filter.
  const navRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const measure = () => {
      const btn = btnRefs.current[filter];
      if (!btn) return;
      setPill((p) => ({ left: btn.offsetLeft, width: btn.offsetWidth, ready: p.ready || btn.offsetWidth > 0 }));
    };
    measure();
    // Keep the active filter in view when the bar scrolls sideways on phones.
    const nav = navRef.current;
    const btn = btnRefs.current[filter];
    if (nav && btn && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
    }
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener('resize', measure);
  }, [filter]);

  return (
    <section className="section-block edge-to-edge-section unified-vertical-section" id="films" aria-labelledby="films-title">
      <div className="films-content-wrap">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">Featured Commercial &amp; Brand Campaigns</span>
            <h2 className="section-title" id="films-title">Selected Works</h2>
          </div>
        </div>

        <div
          ref={navRef}
          className="category-filter-nav filter-nav-animated"
          id="categoryFilterNav"
          role="group"
          aria-label="Filter films by type"
          data-reveal
        >
          <span
            className={`filter-pill-indicator ${pill.ready ? 'is-ready' : ''}`}
            style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
            aria-hidden="true"
          />
          {FILTERS.map((f) => (
            <button
              key={f.id}
              ref={(el) => {
                btnRefs.current[f.id] = el;
              }}
              type="button"
              className={`category-tab-btn ${filter === f.id ? 'active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="vertical-showcase-stack" id="verticalShowcaseStack">
        <article className="vertical-showcase-row project-showcase-block verve-project-showcase works-showcase" id="showcase-item-flagship">
          <div className="showcase-ambient-backdrop" aria-hidden="true">
            <InViewVideo className="showcase-ambient-video" src={FILM_SRC} poster="/media/poster-gvfh.webp" />
            <div className="showcase-ambient-scrim" />
          </div>

          <header className="works-showcase-header" key={`head-${filter}`}>
            <div className="verve-brand-badge-group">
              <span className="verve-brand-badge">{copy.badge}</span>
              <span className="verve-series-label">
                {visible.length} {visible.length === 1 ? 'film' : 'films'}
              </span>
            </div>
            <h3 className="verve-main-title">{copy.title}</h3>
            <p className="verve-main-kicker">{copy.text}</p>
          </header>

          <div className="works-grid" aria-live="polite" key={`grid-${filter}`}>
            {visible.map((work, i) => (
              <WorkCard key={work.id} work={work} onPlay={handlePlay} index={i} />
            ))}
          </div>

          <div className="works-showcase-footer">
            <button type="button" onClick={() => handlePlay(FILM_SRC)} className="film-play-btn">
              <PlayIcon className="w-3.5 h-3.5" />
              <span>Watch Full Film</span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
