import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, ShieldCheck, Aperture } from 'lucide-react';
import { SERVICES } from '../data/services';

export const ServicesPage: React.FC = () => {
  return (
    <div className="subpage">
      <header className="subpage-hero">
        <span className="section-kicker">Production Capabilities · Black Mirror</span>
        <h1 className="subpage-title">Production Disciplines &amp; Commercial Services</h1>
        <p className="subpage-lead">
          Four specialized production pillars built on large-format cinema cameras, lighting, spatial sound architecture, and master color timing.
        </p>
        <nav className="subpage-jump" aria-label="Jump to a discipline">
          {SERVICES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="subpage-jump-link">
              <span className="subpage-jump-num">{s.number}</span>
              {s.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="space-y-6">
        {SERVICES.map((s) => (
          <article key={s.id} id={s.id} className="subpage-card" aria-labelledby={`${s.id}-title`}>
            <div className="subpage-card-top">
              <div className="space-y-1">
                <span className="subpage-eyebrow">Discipline {s.number}</span>
                <h2 className="subpage-card-title" id={`${s.id}-title`}>{s.title}</h2>
                <p className="subpage-eyebrow subpage-eyebrow--muted">{s.tagline}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="subpage-chip">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {s.timeline}
                </span>
                <Link
                  to={`/contact?service=${encodeURIComponent(s.title)}`}
                  className="film-play-btn"
                  aria-label={`Inquire about ${s.title}`}
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-4">
                <p className="subpage-body">{s.description}</p>
                <div className="subpage-inset">
                  <span className="subpage-eyebrow">Ideal for</span>
                  <p className="subpage-body subpage-body--strong">{s.idealFor}</p>
                </div>
                {s.optics && (
                  <p className="subpage-meta">
                    <Aperture className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{s.optics}</span>
                  </p>
                )}
              </div>

              <div className="lg:col-span-7 subpage-inset">
                <span className="subpage-eyebrow block pb-3 mb-3 border-b border-[var(--border-subtle)]">
                  Standard deliverables included
                </span>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {s.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 subpage-body subpage-body--strong">
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-blue)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="subpage-card subpage-cta">
        <div className="flex items-center gap-4">
          <span className="subpage-cta-icon">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="subpage-cta-title">The Black Mirror Production Standard</h2>
            <p className="subpage-body">
              Every frame color-graded on calibrated Flanders Scientific monitors. Zero synthetic AI generation.
            </p>
          </div>
        </div>
        <Link to="/contact" className="primary-editorial-btn whitespace-nowrap">
          <span>Consult with Lead Director</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
};
