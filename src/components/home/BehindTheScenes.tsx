import React, { useCallback, useEffect, useRef, useState } from 'react';

// Photos from Assets/BTS Images, resized to public/media/bts. Ordered as a shoot day.
const BTS_PHOTOS = [
  { src: '/media/bts/bts-01.jpg', w: 1778, h: 1000, alt: 'Pre-production briefing in front of the green screen' },
  { src: '/media/bts/bts-02.jpg', w: 741, h: 1000, alt: 'Crew setting up lights and the green screen on set' },
  { src: '/media/bts/bts-03.jpg', w: 562, h: 1000, alt: 'Script on a laptop beside camera gear on the production table' },
  { src: '/media/bts/bts-04.jpg', w: 751, h: 1000, alt: 'Kit bags and cases packed for the shoot' },
  { src: '/media/bts/bts-05.jpg', w: 751, h: 1000, alt: 'Crew members holding their production passes' },
  { src: '/media/bts/bts-06.jpg', w: 1156, h: 868, alt: 'The Black Mirror Production team together on set' },
  { src: '/media/bts/bts-07.jpg', w: 1156, h: 868, alt: 'The full production team after the shoot' },
];

export const BehindTheScenes: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEnds = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 4);
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEnds();
    window.addEventListener('resize', updateEnds);
    return () => window.removeEventListener('resize', updateEnds);
  }, [updateEnds]);

  const scrollByPage = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    t.scrollBy({ left: dir * t.clientWidth * 0.75, behavior: 'smooth' });
  };

  return (
    <section className="section-block" id="bts" aria-labelledby="bts-title">
      <div className="section-header-row">
        <div>
          <span className="section-kicker">Behind the Scenes</span>
          <h2 className="section-title" id="bts-title">On set with the team</h2>
        </div>
        <div className="bts-nav">
          <button type="button" className="bts-arrow" aria-label="Previous photos" onClick={() => scrollByPage(-1)} disabled={atStart}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button type="button" className="bts-arrow" aria-label="Next photos" onClick={() => scrollByPage(1)} disabled={atEnd}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="bts-track"
        onScroll={updateEnds}
        tabIndex={0}
        role="region"
        aria-label="Behind the scenes photos (scroll sideways)"
      >
        {BTS_PHOTOS.map((p) => (
          <figure key={p.src} className="bts-photo" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
            <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" draggable={false} />
          </figure>
        ))}
      </div>
    </section>
  );
};
