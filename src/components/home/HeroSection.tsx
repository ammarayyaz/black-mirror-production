import React from 'react';
import { Play, ArrowRight, ArrowUpRight, Film, Clapperboard, Video, Camera, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  onOpenReel?: (videoSrc?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenReel }) => {
  return (
    <section className="relative min-h-[75vh] sm:min-h-[80vh] flex items-center justify-center border-b border-zinc-900 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black select-none">
      {/* Static Subtle Monochrome Framing Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />

      {/* Precision Viewfinder Framing Marks */}
      <div className="absolute top-6 left-6 w-4 h-4 border-t border-l border-zinc-800 pointer-events-none hidden sm:block" />
      <div className="absolute top-6 right-6 w-4 h-4 border-t border-r border-zinc-800 pointer-events-none hidden sm:block" />
      <div className="absolute bottom-6 left-6 w-4 h-4 border-b border-l border-zinc-800 pointer-events-none hidden sm:block" />
      <div className="absolute bottom-6 right-6 w-4 h-4 border-b border-r border-zinc-800 pointer-events-none hidden sm:block" />

      {/* Main Content Block */}
      <div className="relative max-w-4xl mx-auto text-center space-y-6 py-16 sm:py-20">
        {/* Studio Brand Descriptor */}
        <div className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
          Black Mirror Production &middot; Commercial Cinema
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight text-white leading-[1.1]">
          Cinematic Precision for Modern Brands.
        </h1>

        {/* Narrative Description */}
        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
          High-impact digital video commercials, brand documentaries, and industrial narratives directed with cinema cameras, master anamorphic lenses, and uncompromising craftsmanship.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          {/* Primary CTA: Watch Showreel */}
          <button
            type="button"
            onClick={() => onOpenReel?.('/media/GVFH - DVC.mp4')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black hover:bg-zinc-200 transition-colors duration-200 active:scale-[0.98] text-xs font-semibold tracking-wider uppercase"
            aria-label="Watch DVC Reel"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Watch Reel</span>
          </button>

          {/* Secondary CTA: Explore Works */}
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent text-zinc-300 border border-zinc-800 hover:border-zinc-500 hover:text-white transition-colors duration-200 active:scale-[0.98] text-xs font-medium tracking-wider uppercase"
          >
            <Film className="w-3.5 h-3.5 text-zinc-400" />
            <span>Explore Works</span>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 ml-0.5" />
          </a>

          {/* Tertiary CTA: Commission a Film */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent text-zinc-400 border border-zinc-800/80 hover:border-zinc-600 hover:text-white transition-colors duration-200 active:scale-[0.98] text-xs font-medium tracking-wider uppercase"
          >
            <Clapperboard className="w-3.5 h-3.5 text-zinc-500" />
            <span>Commission a Film</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 ml-0.5" />
          </Link>
        </div>

        {/* Studio Standards Telemetry Bar */}
        <div className="pt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-t border-zinc-900/80 text-[11px] font-medium tracking-wider text-zinc-400">
          <div className="flex items-center gap-2 group cursor-default">
            <Camera className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">ARRI &amp; RED 8K SENSORS</span>
          </div>
          <div className="flex items-center gap-2 group cursor-default">
            <Video className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">4K PRORES &amp; RAW WORKFLOW</span>
          </div>
          <div className="flex items-center gap-2 group cursor-default">
            <Award className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">FULL-SUITE IN-HOUSE POST</span>
          </div>
        </div>
      </div>
    </section>
  );
};
