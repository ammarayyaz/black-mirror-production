import React, { useState } from 'react';

interface FilmsSectionProps {
  onOpenReel?: (videoSrc?: string) => void;
}

interface ProjectData {
  id: string;
  category: 'commercial' | 'documentary' | 'production' | 'explainer';
  index: string;
  client: string;
  discipline: string;
  title: string;
  kicker: string;
  aspect: string;
  camera: string;
  lens: string;
  still: string;
  videoSrc: string;
  description: string;
}

const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'gvfh',
    category: 'commercial',
    index: '01 / 04',
    client: 'GVFH ESTATES',
    discipline: 'Commercial DVC',
    title: 'Green View Farmhouse Luxury Estate',
    kicker: 'Flagship Digital Video Commercial & Architectural Cinema',
    aspect: '16:9 / 4K DCI',
    camera: 'ARRI Alexa Mini LF',
    lens: 'ARRI Master Anamorphic',
    still: '/media/project-still-1.jpg',
    videoSrc: '/media/GVFH - DVC.mp4',
    description: 'Bespoke digital video commercial capturing the architectural expanse, luxury amenities, and serene lifestyle of Green View Farmhouse estates.',
  },
  {
    id: 'master-suite',
    category: 'documentary',
    index: '02 / 04',
    client: 'GVFH ESTATES',
    discipline: 'Brand Documentary',
    title: 'Master Bedroom Suite',
    kicker: 'Luxury Interior Architecture & Ambient Hospitality Cinematography',
    aspect: '16:9 / 4K DCI',
    camera: 'ARRI Alexa Mini LF',
    lens: 'ARRI Master Anamorphic',
    still: '/media/project-still-4.jpg',
    videoSrc: '/media/GVFH - DVC.mp4',
    description: 'An intimate, cinematic study of architectural lighting, bespoke interior craft, and refined private estate living at Green View Farmhouse.',
  },
  {
    id: 'poolside-living',
    category: 'production',
    index: '03 / 04',
    client: 'GVFH ESTATES',
    discipline: 'Production Documentary',
    title: 'Poolside Lifestyle & Resort Recreation',
    kicker: 'Private Poolside Leisure & Summer Retreat Cinematography',
    aspect: '16:9 / 4K DCI',
    camera: 'Sony FX6 Cinema Line',
    lens: 'Sigma Cine High-Speed Primes',
    still: '/media/project-still-5.jpg',
    videoSrc: '/media/GVFH - DVC.mp4',
    description: 'High-energy commercial cinematography capturing refreshing poolside lifestyle, private resort recreation, and crystal-clear water leisure.',
  },
  {
    id: 'gvfh-identity',
    category: 'explainer',
    index: '04 / 04',
    client: 'GREEN VIEW FARMHOUSE',
    discipline: 'Explainer Film',
    title: 'Green View Farmhouse Brand Identity',
    kicker: 'Private Pool · Luxury Living · Green Spaces Brand Film',
    aspect: '16:9 / 4K DCI',
    camera: 'ARRI Alexa Mini LF',
    lens: 'Cooke Anamorphic /i',
    still: '/media/project-still-6.jpg',
    videoSrc: '/media/GVFH - DVC.mp4',
    description: 'Official brand identity film celebrating Eden City Multan premier luxury retreat, verdant orchards, and generational family gathering grounds.',
  },
];

export const FilmsSection: React.FC<FilmsSectionProps> = ({ onOpenReel }) => {
  const [filter, setFilter] = useState<'all' | 'commercial' | 'documentary' | 'production' | 'explainer'>('all');

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const handlePlay = (videoSrc: string) => {
    if (onOpenReel) {
      onOpenReel(videoSrc);
    }
  };

  const showFlagship = filter === 'all' || filter === 'commercial';
  const showSecondary = filter === 'all' || filter !== 'commercial';

  return (
    <section className="section-block edge-to-edge-section unified-vertical-section" id="films">
      <div id="campaigns" style={{ position: 'absolute', top: 0, pointerEvents: 'none' }} />

      <div className="films-content-wrap">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">Featured Commercial &amp; Brand Campaigns</span>
            <h2 className="section-title">Selected Works</h2>
          </div>
          <span className="section-counter">02 / 04</span>
        </div>

        {/* Category Filter Navigation Bar */}
        <div className="category-filter-nav" id="categoryFilterNav">
          <button
            type="button"
            className={`category-tab-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Works
          </button>
          <button
            type="button"
            className={`category-tab-btn ${filter === 'commercial' ? 'active' : ''}`}
            onClick={() => setFilter('commercial')}
          >
            DVC Commercial
          </button>
          <button
            type="button"
            className={`category-tab-btn ${filter === 'documentary' ? 'active' : ''}`}
            onClick={() => setFilter('documentary')}
          >
            Brand Documentary
          </button>
          <button
            type="button"
            className={`category-tab-btn ${filter === 'production' ? 'active' : ''}`}
            onClick={() => setFilter('production')}
          >
            Production Documentary
          </button>
          <button
            type="button"
            className={`category-tab-btn ${filter === 'explainer' ? 'active' : ''}`}
            onClick={() => setFilter('explainer')}
          >
            Explainer
          </button>
        </div>
      </div>

      {/* Flagship Project Showcase Block: GVFH Motion Trilogy */}
      <div className="vertical-showcase-stack" id="verticalShowcaseStack">
        {showFlagship && (
          <article
            className="vertical-showcase-row project-showcase-block verve-project-showcase"
            id="showcase-item-flagship"
          >
            {/* Ambient Synchronized Video Backdrop */}
            <div className="showcase-ambient-backdrop">
              <video
                className="showcase-ambient-video"
                src="/media/GVFH - DVC.mp4"
                poster="/media/poster-gvfh.webp"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
              <div className="showcase-ambient-scrim" />
            </div>

            {/* Project Header - Minimal without extra numbers */}
            <div className="verve-project-header">
              <div className="verve-meta-top">
                <div className="verve-brand-badge-group">
                  <span className="verve-brand-badge">GVFH ESTATES</span>
                  <span className="verve-series-label">Commercial DVC &amp; Campaign</span>
                </div>
              </div>
              <div className="verve-title-desc-wrap">
                <div className="verve-title-group">
                  <h3 className="verve-main-title">Green View Farmhouse Luxury Estate</h3>
                  <p className="verve-main-kicker">Flagship Digital Video Commercial &amp; Architectural Cinema</p>
                </div>
              </div>
            </div>

            {/* 3 Reels in a Single Row - Full Unobstructed Video View */}
            <div className="verve-reels-row" id="verveReelsRow">
              {/* Reel 01 */}
              <div
                className="verve-reel-card cursor-pointer group relative overflow-hidden"
                onClick={() => handlePlay('/media/GVFH - DVC.mp4')}
              >
                <div className="verve-reel-video-wrap relative w-full h-full">
                  <video
                    src="/media/GVFH - DVC.mp4"
                    poster="/media/project-still-1.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Minimal Top Brand Bar */}
                  <div className="verve-reel-top-bar">
                    <span className="verve-top-brand">GVFH</span>
                  </div>

                  {/* Center Play Bubble on Hover */}
                  <div className="verve-play-bubble-wrap">
                    <div className="showcase-play-bubble">
                      <svg className="showcase-icon-play" fill="currentColor" viewBox="0 0 24 24">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                  </div>

                  {/* Minimalist Bottom Bar */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10">
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-tight drop-shadow-md">
                      Architectural Expanse
                    </h4>
                    <p className="text-[11px] text-zinc-300 font-medium drop-shadow-sm">
                      Estate Grounds &amp; Façade
                    </p>
                  </div>
                </div>
              </div>

              {/* Reel 02: Convergence & Living */}
              <div
                className="verve-reel-card cursor-pointer group relative overflow-hidden"
                onClick={() => handlePlay('/media/GVFH - DVC.mp4')}
              >
                <div className="verve-reel-video-wrap relative w-full h-full">
                  <video
                    src="/media/GVFH - DVC.mp4"
                    poster="/media/project-still-2.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Minimal Top Brand Bar */}
                  <div className="verve-reel-top-bar">
                    <span className="verve-top-brand">GVFH</span>
                  </div>

                  {/* Center Play Bubble on Hover */}
                  <div className="verve-play-bubble-wrap">
                    <div className="showcase-play-bubble">
                      <svg className="showcase-icon-play" fill="currentColor" viewBox="0 0 24 24">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                  </div>

                  {/* Minimalist Bottom Bar */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10">
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-tight drop-shadow-md">
                      Convergence &amp; Living
                    </h4>
                    <p className="text-[11px] text-zinc-300 font-medium drop-shadow-sm">
                      Luxury Amenities &amp; Poolside
                    </p>
                  </div>
                </div>
              </div>

              {/* Reel 03: Twilight Serenity */}
              <div
                className="verve-reel-card cursor-pointer group relative overflow-hidden"
                onClick={() => handlePlay('/media/GVFH - DVC.mp4')}
              >
                <div className="verve-reel-video-wrap relative w-full h-full">
                  <video
                    src="/media/GVFH - DVC.mp4"
                    poster="/media/project-still-3.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Minimal Top Brand Bar */}
                  <div className="verve-reel-top-bar">
                    <span className="verve-top-brand">GVFH</span>
                  </div>

                  {/* Center Play Bubble on Hover */}
                  <div className="verve-play-bubble-wrap">
                    <div className="showcase-play-bubble">
                      <svg className="showcase-icon-play" fill="currentColor" viewBox="0 0 24 24">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                  </div>

                  {/* Minimalist Bottom Bar */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10">
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-tight drop-shadow-md">
                      Twilight Serenity
                    </h4>
                    <p className="text-[11px] text-zinc-300 font-medium drop-shadow-sm">
                      Golden Hour Atmosphere
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Footer Meta */}
            <div className="p-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-4 text-zinc-400">
                <span>Aspect: 16:9 / 4K DCI</span>
                <span>&middot;</span>
                <span>Camera: ARRI Alexa Mini LF</span>
                <span>&middot;</span>
                <span>Optics: Master Anamorphic</span>
              </div>
              <button
                type="button"
                onClick={() => handlePlay('/media/GVFH - DVC.mp4')}
                className="px-5 py-2.5 rounded-full bg-white text-black font-semibold tracking-wider text-xs uppercase hover:bg-zinc-200 transition-all flex items-center gap-2 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>Watch Film [4K]</span>
              </button>
            </div>
          </article>
        )}

        {/* Secondary Works Showcase: Clean, Unobstructed Wide Cinema Row */}
        {showSecondary &&
          filteredProjects
            .filter((p) => p.id !== 'gvfh')
            .map((proj) => (
              <article
                key={proj.id}
                className="vertical-showcase-row project-showcase-block"
                style={{ marginTop: '28px' }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8">
                  {/* Large 16:9 Cinema Video Container */}
                  <div
                    className="lg:col-span-8 relative group cursor-pointer overflow-hidden rounded-2xl"
                    onClick={() => handlePlay(proj.videoSrc)}
                  >
                    <div className="aspect-video w-full bg-black/60 relative overflow-hidden">
                      <img
                        src={proj.still}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-95"
                      />
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <div className="showcase-play-bubble">
                          <svg className="showcase-icon-play" fill="currentColor" viewBox="0 0 24 24">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Corrected & Refined Minimalist Project Info */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="showcase-index-pill">{proj.index}</span>
                      <span className="verve-brand-badge">{proj.client}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-zinc-300 font-medium">
                      {proj.kicker}
                    </p>
                    <div className="pt-1 flex flex-wrap gap-2 text-[10px] text-zinc-400">
                      <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">{proj.camera}</span>
                      <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">{proj.aspect}</span>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handlePlay(proj.videoSrc)}
                        className="px-5 py-2.5 rounded-full bg-white text-black font-semibold tracking-wider text-xs uppercase hover:bg-zinc-200 transition-all inline-flex items-center gap-2 cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        <span>Play Cinema Reel</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
      </div>
    </section>
  );
};
