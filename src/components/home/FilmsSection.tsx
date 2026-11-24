import React, { useState } from 'react';

interface FilmsSectionProps {
  onOpenReel?: (videoSrc?: string) => void;
}

interface ComingSoonCardItem {
  id: string;
  category: 'documentary' | 'production' | 'explainer';
  discipline: string;
  client: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  aspect: string;
  camera: string;
}

const COMING_SOON_CARDS: ComingSoonCardItem[] = [
  {
    id: 'cs-doc-apex',
    category: 'documentary',
    discipline: 'Brand Documentary',
    client: 'APEX DYNAMICS',
    title: 'Apex Precision Engineering',
    tagline: 'Aerospace Metallurgy & Automated CNC Suite',
    description: 'An intimate, cinematic study of high-tolerance metallurgy and automated robotics detailing the craft of master machinists.',
    image: '/media/project-still-4.jpg',
    aspect: '2.39:1 Scope',
    camera: 'RED V-Raptor 8K VV',
  },
  {
    id: 'cs-doc-heritage',
    category: 'documentary',
    discipline: 'Brand Documentary',
    client: 'FOUNDER CHRONICLE',
    title: 'Heritage & Vision Atelier',
    tagline: 'Legacy Leadership & Archival Retrospective',
    description: 'Capturing decades of industrial innovation, generational leadership, and master craft through rare archival storytelling.',
    image: '/media/project-still-2.jpg',
    aspect: '16:9 / 4K DCI',
    camera: 'ARRI Alexa Mini LF',
  },
  {
    id: 'cs-prod-kam',
    category: 'production',
    discipline: 'Production Documentary',
    client: 'KAM GROUP & LOGISTICS',
    title: 'Kam Industrial Dynamics',
    tagline: 'Corporate Infrastructure & Logistics Chronicles',
    description: 'A multi-facility industrial production documentary revealing automated logistics corridors, supply chain velocity, and workforce excellence.',
    image: '/media/project-still-5.jpg',
    aspect: '16:9 / 4K DCI',
    camera: 'Sony FX6 Cinema Line',
  },
  {
    id: 'cs-prod-terraform',
    category: 'production',
    discipline: 'Production Documentary',
    client: 'TERRAFORM CORE',
    title: 'Terraform Scale Infrastructure',
    tagline: 'Heavy Industrial Fabrication & Assembly Suite',
    description: 'Cinematic documentation of large-scale manufacturing plant floors, robotic welding arteries, and precision assembly lines.',
    image: '/media/project-still-3.jpg',
    aspect: '2.39:1 Scope',
    camera: 'Phantom Flex4K High-Speed',
  },
  {
    id: 'cs-exp-vanguard',
    category: 'explainer',
    discipline: 'Explainer Film',
    client: 'VANGUARD ATELIER',
    title: 'Vanguard Next-Gen Robotics',
    tagline: 'Autonomous Systems & LiDAR Telemetry',
    description: 'Technical innovation rendered through fluid visual poetry. Explaining complex LiDAR sensors and spatial navigation algorithms for enterprise clients.',
    image: '/media/project-still-6.jpg',
    aspect: '16:9 / 4K DCI',
    camera: 'ARRI Alexa Mini LF',
  },
  {
    id: 'cs-exp-spatial',
    category: 'explainer',
    discipline: 'Explainer Film',
    client: 'AEROSPATIAL DYNAMICS',
    title: 'Spatial Kinetic Architecture',
    tagline: 'Acoustics & Structural Engineering Breakdown',
    description: 'Translating complex architectural acoustic mechanics and dynamic airflow thermodynamics into compelling visual narratives.',
    image: '/media/project-still-1.jpg',
    aspect: '16:9 / 4K DCI',
    camera: 'Sony FX9 Cine Line',
  },
];

export const FilmsSection: React.FC<FilmsSectionProps> = ({ onOpenReel }) => {
  const [filter, setFilter] = useState<'all' | 'commercial' | 'documentary' | 'production' | 'explainer'>('all');

  const handlePlay = (videoSrc: string) => {
    if (onOpenReel) {
      onOpenReel(videoSrc);
    }
  };

  // When 'all', display 1 representative card for each of the other 3 categories
  // When a specific category is active, display all cards belonging to that category
  const activeComingSoonCards = filter === 'all'
    ? [COMING_SOON_CARDS[0], COMING_SOON_CARDS[2], COMING_SOON_CARDS[4]]
    : COMING_SOON_CARDS.filter((c) => c.category === filter);

  const showFlagship = filter === 'all' || filter === 'commercial';
  const showComingSoon = filter !== 'commercial' && activeComingSoonCards.length > 0;

  const categoryTitles: Record<string, string> = {
    documentary: 'Brand Documentary',
    production: 'Production Documentary',
    explainer: 'Explainer Films',
  };

  return (
    <section className="section-block edge-to-edge-section unified-vertical-section" id="films">
      <div id="campaigns" style={{ position: 'absolute', top: 0, pointerEvents: 'none' }} />

      <div className="films-content-wrap">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">Featured Commercial &amp; Brand Campaigns</span>
            <h2 className="section-title">Selected Works</h2>
          </div>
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
                className="px-5 py-2.5 rounded-full bg-white text-black font-semibold tracking-wider text-xs uppercase hover:bg-zinc-200 transition-all flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>Watch Film [4K]</span>
              </button>
            </div>
          </article>
        )}

        {/* Category Cards Section - Beautiful Cards with "Coming Soon" */}
        {showComingSoon && (
          <div
            className="category-upcoming-section"
            style={{ marginTop: filter === 'all' ? '48px' : '0px' }}
          >
            <div className="category-upcoming-header">
              <div>
                <span className="section-kicker">
                  {filter === 'all' ? 'Upcoming Studio Productions' : 'Production Category'}
                </span>
                <h3 className="category-upcoming-title">
                  {filter === 'all' ? 'Categories in Production' : categoryTitles[filter] || 'Upcoming Productions'}
                </h3>
              </div>
              <span className="category-upcoming-pill">Coming Soon</span>
            </div>

            <div
              className={`coming-soon-grid ${
                filter === 'all' ? 'cols-3' : activeComingSoonCards.length === 2 ? 'cols-2' : ''
              }`}
            >
              {activeComingSoonCards.map((card) => (
                <article key={card.id} className="coming-soon-card">
                  {/* Cinema Media Frame */}
                  <div className="coming-soon-media">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="coming-soon-img"
                    />
                    <div className="coming-soon-scrim" />
                    <div className="coming-soon-top-bar">
                      <span className="coming-soon-badge">Coming Soon</span>
                      <span className="coming-soon-category-pill">{card.discipline}</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="coming-soon-body">
                    <div>
                      <span className="coming-soon-client-tag">{card.client}</span>
                      <h4 className="coming-soon-title">{card.title}</h4>
                      <p className="coming-soon-tagline">{card.tagline}</p>
                      <p className="coming-soon-desc">{card.description}</p>
                    </div>

                    <div className="coming-soon-footer">
                      <div className="flex items-center gap-2">
                        <span>{card.camera}</span>
                        <span>&middot;</span>
                        <span>{card.aspect}</span>
                      </div>
                      <span className="coming-soon-status">In Production</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
