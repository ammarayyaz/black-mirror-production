import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/services';

export const ServicesPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      {/* Page Header */}
      <div className="max-w-3xl space-y-2.5">
        <div className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
          Production Capabilities &middot; Black Mirror
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-white">
          Production Disciplines &amp; Commercial Services
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
          Four specialized production pillars built on large-format cinema cameras, lighting, spatial sound architecture, and master color timing.
        </p>
      </div>

      {/* Services List */}
      <div className="space-y-8">
        {SERVICES.map((s) => (
          <div
            key={s.id}
            id={s.id}
            className="p-6 sm:p-8 border border-zinc-800 bg-zinc-950 ring-1 ring-white/5 space-y-6 hover:border-zinc-700 transition-colors"
          >
            {/* Service Top Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-900">
              <div className="space-y-0.5">
                <span className="text-[11px] font-medium text-zinc-400 tracking-wider uppercase">
                  Discipline {s.number}
                </span>
                <h2 className="text-xl sm:text-2xl font-display font-medium text-white tracking-tight">
                  {s.title}
                </h2>
                <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                  {s.tagline}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{s.timeline}</span>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-all active:scale-[0.98]"
                >
                  <span>Inquire Scope</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Description & Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3.5">
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  {s.description}
                </p>
                <div className="p-3.5 border border-zinc-900 bg-black/60 space-y-1 text-xs">
                  <span className="font-medium text-zinc-400 uppercase tracking-wider block text-[10px]">
                    Ideal Client Application:
                  </span>
                  <p className="text-zinc-300 font-normal text-xs">{s.idealFor}</p>
                </div>
                {s.optics && (
                  <div
                    className="flex items-center gap-2 text-[11px] text-zinc-400 font-normal"
                    dangerouslySetInnerHTML={{ __html: `Optics &amp; Sensors: ${s.optics}` }}
                  />
                )}
              </div>

              {/* Deliverables Column */}
              <div className="lg:col-span-7 bg-black border border-zinc-900 p-4 sm:p-6 space-y-3">
                <span className="text-[11px] font-medium tracking-wider uppercase text-zinc-400 block pb-2 border-b border-zinc-900">
                  Standard Deliverables Included:
                </span>
                <ul className="space-y-2">
                  {s.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-300 font-normal">
                      <Check className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Production Standard Guarantee Box */}
      <div className="p-5 sm:p-6 border border-zinc-800 bg-black flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 text-white">
          <ShieldCheck className="w-6 h-6 text-zinc-400 shrink-0" />
          <div>
            <h4 className="text-xs sm:text-sm font-display font-medium text-white uppercase tracking-wider">
              THE BLACK MIRROR PRODUCTION STANDARD
            </h4>
            <p className="text-zinc-400 text-xs font-normal">
              Every frame color-graded on calibrated Flanders Scientific monitors. Zero synthetic AI generation.
            </p>
          </div>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium uppercase tracking-wider bg-zinc-900 text-white border border-zinc-800 hover:border-zinc-500 transition-colors whitespace-nowrap"
        >
          <span>Consult with Lead Director</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};
