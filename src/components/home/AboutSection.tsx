import React from 'react';
import { Target, Compass, Film, Sliders, Award, Layers } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <div className="w-full space-y-10 sm:space-y-12">
      {/* Section Header */}
      <div className="max-w-2xl space-y-2">
        <div className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
          Studio Origin &amp; Philosophy
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-white">
          About Black Mirror Production
        </h2>
        <p className="mt-2 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
          We are an independent commercial cinematography house dedicated to the art of high-impact visual storytelling. Based in Multan, Pakistan, we direct and produce digital video commercials, brand documentaries, and industrial narratives for premier enterprises across Pakistan and internationally.
        </p>
      </div>

      {/* Dual Cards: Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Mission */}
        <div className="p-6 sm:p-7 bg-zinc-950 border border-zinc-800 ring-1 ring-white/5 space-y-4">
          <div className="w-9 h-9 border border-zinc-800 bg-black flex items-center justify-center text-white">
            <Target className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-medium tracking-widest text-zinc-400 uppercase">
              Our Mission
            </span>
            <h3 className="text-lg sm:text-xl font-display font-medium text-white tracking-tight">
              Cinematic Impact Without Compromise
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
            To craft commercially transformative digital video content that bridges artistic cinematography with clear commercial messaging. We eliminate superficial visual clutter in favor of intentional lighting, deliberate composition, and sound design that commands audience attention.
          </p>
          <div className="pt-3 border-t border-zinc-900/80 flex items-center gap-2.5 text-[11px] text-zinc-500 font-normal">
            <span>DVC Commercials</span>
            <span>&middot;</span>
            <span>High Conversion</span>
            <span>&middot;</span>
            <span>Broadcast Grade</span>
          </div>
        </div>

        {/* Vision */}
        <div className="p-6 sm:p-7 bg-zinc-950 border border-zinc-800 ring-1 ring-white/5 space-y-4">
          <div className="w-9 h-9 border border-zinc-800 bg-black flex items-center justify-center text-white">
            <Compass className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-medium tracking-widest text-zinc-400 uppercase">
              Our Vision
            </span>
            <h3 className="text-lg sm:text-xl font-display font-medium text-white tracking-tight">
              Redefining Regional &amp; Global Commercial Cinema
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
            To establish a benchmark for commercial film production where authentic human narratives meet high-end cinema equipment. We believe regional brands deserve world-class storytelling that can stand shoulder to shoulder with the finest international campaigns.
          </p>
          <div className="pt-3 border-t border-zinc-900/80 flex items-center gap-2.5 text-[11px] text-zinc-500 font-normal">
            <span>Anamorphic Glass</span>
            <span>&middot;</span>
            <span>True 4K/8K Pipeline</span>
            <span>&middot;</span>
            <span>DaVinci Color</span>
          </div>
        </div>
      </div>

      {/* Craft Pillars / Standards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-1">
        <div className="p-4 border border-zinc-900 bg-black/60 space-y-2">
          <div className="flex items-center gap-2 text-zinc-300">
            <Layers className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-[11px] font-medium tracking-wider uppercase">01. Concept &amp; Story</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">
            Meticulous storyboarding, shot-lists, and narrative pacing mapped to brand marketing objectives.
          </p>
        </div>

        <div className="p-4 border border-zinc-900 bg-black/60 space-y-2">
          <div className="flex items-center gap-2 text-zinc-300">
            <Film className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-[11px] font-medium tracking-wider uppercase">02. Cinema Optics</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">
            Filmed on large format cinema sensors (ARRI / RED / Sony Cine) with premium prime and anamorphic glass.
          </p>
        </div>

        <div className="p-4 border border-zinc-900 bg-black/60 space-y-2">
          <div className="flex items-center gap-2 text-zinc-300">
            <Sliders className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-[11px] font-medium tracking-wider uppercase">03. DaVinci Grading</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">
            Bespoke color science and tailored LUT development designed for television, cinema, and mobile screens.
          </p>
        </div>

        <div className="p-4 border border-zinc-900 bg-black/60 space-y-2">
          <div className="flex items-center gap-2 text-zinc-300">
            <Award className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-[11px] font-medium tracking-wider uppercase">04. Audio Mastery</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">
            Custom sound design, spatial audio mixing, voiceover mastering, and licensed orchestral scores.
          </p>
        </div>
      </div>
    </div>
  );
};
