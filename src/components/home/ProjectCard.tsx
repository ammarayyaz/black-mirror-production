import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Maximize2, Play, Pause } from 'lucide-react';
import { ProjectItem } from '../../types';

interface ProjectCardProps {
  project: ProjectItem;
  isActive: boolean;
  onSelect: () => void;
  onOpenReel?: (videoSrc?: string) => void;
  isMuted: boolean;
  onToggleMute: (e: React.MouseEvent) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  isActive,
  onSelect,
  onOpenReel,
  isMuted,
  onToggleMute,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Synchronize playback with active state (single-active-decoder policy)
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (isActive && project.videoSrc) {
      vid.currentTime = 0;
      vid.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, [isActive, project.videoSrc]);

  // Video scrubber progress
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !isActive) return;

    const handleTimeUpdate = () => {
      if (vid.duration) {
        setProgress((vid.currentTime / vid.duration) * 100);
      }
    };

    vid.addEventListener('timeupdate', handleTimeUpdate);
    return () => vid.removeEventListener('timeupdate', handleTimeUpdate);
  }, [isActive]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <article
      data-carousel-card="true"
      data-active={isActive ? 'true' : 'false'}
      onClick={() => {
        if (!isActive) onSelect();
      }}
      className={`relative w-full rounded-none transition-all duration-500 ease-out cursor-pointer hardware-accelerated ${
        isActive
          ? 'scale-100 opacity-100 blur-none z-20'
          : 'scale-[0.92] opacity-50 blur-[4px] hover:opacity-75 hover:blur-[1px] hover:scale-[0.94] z-10'
      }`}
      style={{
        filter: isActive ? 'none' : 'blur(4px)',
        opacity: isActive ? 1 : 0.5,
        transform: isActive ? 'scale(1)' : 'scale(0.92)',
      }}
    >
      <div className="relative border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl ring-1 ring-white/10 group">
        {/* Media Frame (16:9) */}
        <div className="relative aspect-video w-full bg-black overflow-hidden">
          {isActive && project.videoSrc ? (
            <>
              <video
                ref={videoRef}
                key={project.videoSrc}
                src={project.videoSrc}
                poster={project.posterSrc}
                playsInline
                muted={isMuted}
                autoPlay
                loop
                className="w-full h-full object-cover"
                onClick={togglePlay}
              />

              {/* Discreet gradient scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/40 pointer-events-none" />

              {/* Status Bar */}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between z-30">
                <div className="px-2.5 py-1 bg-black/85 backdrop-blur-md border border-zinc-800 text-[10px] font-medium tracking-wider uppercase text-zinc-300">
                  <span>{project.category}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Sound Toggle */}
                  <button
                    type="button"
                    onClick={onToggleMute}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-black/85 backdrop-blur-md border border-zinc-800 text-[10px] font-medium tracking-wider text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors"
                    aria-label={isMuted ? 'Turn Sound On' : 'Mute Sound'}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-3 h-3" />
                        <span className="hidden sm:inline uppercase">Muted</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3 h-3 text-white" />
                        <span className="hidden sm:inline uppercase text-white">Sound On</span>
                      </>
                    )}
                  </button>

                  {/* Theater Mode */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenReel?.(project.videoSrc);
                    }}
                    className="p-1 sm:px-2.5 sm:py-1 bg-black/85 backdrop-blur-md border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors inline-flex items-center gap-1"
                    aria-label="Expand Theater Showreel"
                    title="Open Fullscreen Theater"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span className="hidden sm:inline text-[10px] font-medium tracking-wider uppercase">
                      Theater
                    </span>
                  </button>
                </div>
              </div>

              {/* Gentle Center Play/Pause Indicator */}
              <div
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center z-20 cursor-pointer"
              >
                <button
                  type="button"
                  onClick={togglePlay}
                  className={`w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-zinc-700 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 ${
                    isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                  }`}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
              </div>

              {/* Video Progress Line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-900 z-30">
                <div
                  className="h-full bg-white transition-all duration-150 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          ) : (
            /* High-Resolution Production Still */
            <div className="relative w-full h-full">
              <img
                src={project.posterSrc}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35" />

              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-20">
                <div className="px-2.5 py-1 bg-black/85 backdrop-blur-md border border-zinc-800 text-[10px] font-medium tracking-wider uppercase text-zinc-300">
                  <span>{project.category}</span>
                </div>
              </div>

              <div className="absolute bottom-3 left-3 z-20">
                <span className="text-[10px] font-medium tracking-wider uppercase text-zinc-400 bg-black/85 px-2.5 py-1 border border-zinc-800">
                  {project.duration} &middot; Cinema Master
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Project Metadata */}
        <div className="p-4 sm:p-5 space-y-3 bg-zinc-950">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-900 pb-3">
            <div className="flex items-center gap-2.5 text-[11px] font-medium text-zinc-400 tracking-wider uppercase">
              <span>Client: <span className="text-white">{project.client}</span></span>
              <span className="text-zinc-600">&middot;</span>
              <span>Year: <span className="text-white">{project.year}</span></span>
            </div>
            <div className="text-[11px] font-medium text-zinc-400 tracking-wider">
              Duration: <span className="text-white">{project.duration}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-display font-medium tracking-tight text-white">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.cameraInfo && (
            <div
              className="pt-2 border-t border-zinc-900/80 flex items-center gap-2 text-[11px] text-zinc-500 tracking-wide font-normal"
              dangerouslySetInnerHTML={{ __html: `Optics &amp; Pipeline: ${project.cameraInfo}` }}
            />
          )}
        </div>
      </div>
    </article>
  );
};
