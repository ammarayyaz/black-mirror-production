import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { PROJECTS } from '../../data/projects';

interface ProjectCarouselProps {
  onOpenReel?: (videoSrc?: string) => void;
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ onOpenReel }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    skipSnaps: false,
    duration: 35,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') scrollPrev();
      if (e.key === 'ArrowRight') scrollNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scrollPrev, scrollNext]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  };

  return (
    <div
      className="w-full select-none overflow-hidden max-w-full"
      data-carousel-container="true"
      data-testid="project-carousel"
      role="region"
      aria-label="Commercial Project Carousel"
    >
      {/* Carousel Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <div className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase mb-1.5">
            Featured Commercial Portfolio
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-white">
            Selected Commercial Works
          </h2>
        </div>

        {/* Counter and Precision Arrows */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-xs font-medium tracking-widest text-zinc-400">
            <span className="text-white font-semibold text-sm">
              0{selectedIndex + 1}
            </span>
            <span className="text-zinc-600 mx-1">/</span>
            <span>0{PROJECTS.length}</span>
          </div>

          <div className="inline-flex items-center gap-1 p-0.5 bg-zinc-950 border border-zinc-800">
            <button
              type="button"
              onClick={scrollPrev}
              data-carousel-prev="true"
              className="p-2 text-zinc-300 hover:text-white hover:bg-zinc-900 active:bg-zinc-800 transition-colors"
              aria-label="Previous Project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-zinc-800" />
            <button
              type="button"
              onClick={scrollNext}
              data-carousel-next="true"
              className="p-2 text-zinc-300 hover:text-white hover:bg-zinc-900 active:bg-zinc-800 transition-colors"
              aria-label="Next Project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Embla Carousel Viewport */}
      <div className="overflow-hidden embla__viewport w-full" ref={emblaRef}>
        <div className="flex -ml-4 sm:-ml-6 lg:-ml-8 embla__container py-4">
          {PROJECTS.map((project, index) => {
            const isActive = index === selectedIndex;
            return (
              <div
                key={project.id}
                data-carousel-card="true"
                data-active={isActive ? 'true' : 'false'}
                className={`flex-[0_0_92%] sm:flex-[0_0_82%] lg:flex-[0_0_72%] pl-4 sm:pl-6 lg:pl-8 min-w-0 embla__slide transition-all duration-500 ease-out ${
                  isActive ? 'is-selected scale-100 opacity-100 blur-none' : 'scale-[0.92] opacity-50 blur-[4px]'
                }`}
                style={{
                  filter: isActive ? 'none' : 'blur(4px)',
                  opacity: isActive ? 1 : 0.5,
                  transform: isActive ? 'scale(1)' : 'scale(0.92)',
                }}
              >
                <ProjectCard
                  project={project}
                  isActive={isActive}
                  onSelect={() => scrollTo(index)}
                  onOpenReel={onOpenReel}
                  isMuted={isMuted}
                  onToggleMute={toggleMute}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress & Navigation Indicators */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-3 border-t border-zinc-900">
        <div className="flex items-center gap-1.5">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => scrollTo(idx)}
              className={`h-1 transition-all duration-300 ${
                idx === selectedIndex
                  ? 'w-8 bg-white'
                  : 'w-3 bg-zinc-800 hover:bg-zinc-600'
              }`}
              aria-label={`Jump to ${proj.title}`}
            />
          ))}
        </div>

        <div className="text-[11px] font-normal text-zinc-500 tracking-wider">
          Drag horizontally or use arrow keys &larr; &rarr; to navigate
        </div>
      </div>
    </div>
  );
};
