import React from 'react';
import { Film, Video, Briefcase, PlayCircle } from 'lucide-react';

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  icon: React.ReactNode;
  synopsis: string;
  deliverables: string[];
}

const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'dvc',
    num: '01',
    title: 'DVC Commercials',
    icon: <Film className="w-5 h-5 text-amber-500" />,
    synopsis: 'Flagship television and digital video commercials designed to captivate audiences, commanding premium brand authority with cinematic grandeur.',
    deliverables: ['16:9 4K DCI Television Cut', '9:16 Vertical Social Cut', 'High-Impact Sound Design', 'Color Master for Broadcast'],
  },
  {
    id: 'brand-doc',
    num: '02',
    title: 'Brand Documentary',
    icon: <Briefcase className="w-5 h-5 text-amber-500" />,
    synopsis: 'Deep-dive corporate storytelling that captures founding origins, core values, and executive leadership through intimate cinematic portraiture.',
    deliverables: ['Long-Form Director Cut', 'Executive Spotlight Edits', 'Historical Archive Restoration', 'Bespoke Musical Score'],
  },
  {
    id: 'production-doc',
    num: '03',
    title: 'Production Documentary',
    icon: <Video className="w-5 h-5 text-amber-500" />,
    synopsis: 'Industrial and factory chronicles capturing advanced robotics, precision metallurgy, automated logistics, and authentic human craftsmanship.',
    deliverables: ['Factory Corridors Reel', 'Worker Craft Portraits', 'Industrial Telemetry Visuals', 'Investor Relations Master'],
  },
  {
    id: 'explainer',
    num: '04',
    title: 'Explainer Videos',
    icon: <PlayCircle className="w-5 h-5 text-amber-500" />,
    synopsis: 'Crystal-clear technical breakdown films that distill complex technologies, enterprise platforms, and industrial architectures into intuitive visual clarity.',
    deliverables: ['3D Motion Graphics Overlay', 'Voiceover in Native Dialects', 'Kinetic Typography', 'Social Micro-Cuts'],
  },
];

export const AboutPhilosophySection: React.FC = () => {
  return (
    <section className="section-block cine-panel" id="about">
      <div className="section-header-row">
        <div>
          <span className="section-kicker">PROFILE / DISCIPLINE</span>
          <h2 className="section-title">Background &amp; Philosophy</h2>
        </div>
        <div className="header-meta-badge">
          <span className="section-counter">03 / 04</span>
        </div>
      </div>

      <div className="about-editorial-grid">
        {/* Narrative Column */}
        <div className="about-narrative-col">
          <p className="editorial-lead">
            Black Mirror Production is a commercial cinematography studio based in Multan, Pakistan, producing television commercials, brand documentaries, and high-impact digital films for visionary enterprises.
          </p>
          <p className="editorial-body">
            Founded on the principle that commercial film must merge optical precision with visceral emotion, our directors and cinematographers craft visual narratives that elevate brands from commodity into legacy. Every frame is architected with intentional light, chiaroscuro contrast, and deliberate pacing.
          </p>
          <p className="editorial-body">
            From the expansive grounds of <strong>Green View Farmhouse</strong> to industrial automation facilities and high-fashion editorial releases, we oversee the full filmmaking arc: creative development, principal photography, DaVinci Resolve color mastering, and broadcast delivery.
          </p>

          {/* Academic & Studio Honor Strip */}
          <div className="academic-strip">
            <div className="academic-item">
              <span className="academic-tag">STUDIO ORIGIN</span>
              <span className="academic-degree">Multan &middot; Worldwide Production</span>
              <span className="academic-school">Broadcast Master Suites &middot; DVC Specialists</span>
            </div>
            <div className="academic-item">
              <span className="academic-tag">STANDARD</span>
              <span className="academic-degree">4K DCI &middot; ProRes 4444 XQ</span>
              <span className="academic-school">ACEScc 1.3 Color Science Pipeline</span>
            </div>
          </div>
        </div>

        {/* Metrics Column */}
        <div className="about-metrics-col">
          <div className="metric-box metric-box-1">
            <span className="metric-tag">EXP / 01</span>
            <span className="metric-num">5+</span>
            <span className="metric-desc">Years in Commercial Production</span>
          </div>
          <div className="metric-box metric-box-2">
            <span className="metric-tag">PROJ / 02</span>
            <span className="metric-num">100+</span>
            <span className="metric-desc">Studio &amp; Film Projects Delivered</span>
          </div>
          <div className="metric-box metric-box-3">
            <span className="metric-tag">MASTERS / 03</span>
            <span className="metric-num">4K</span>
            <span className="metric-desc">DCI Broadcast &amp; Cinema Masters</span>
          </div>
          <div className="metric-box metric-box-4">
            <span className="metric-tag">RELIABILITY / 04</span>
            <span className="metric-num">100%</span>
            <span className="metric-desc">On-Schedule Delivery Record</span>
          </div>
        </div>
      </div>

      {/* Core Services Breakdown */}
      <div className="mt-16 pt-12 border-t border-white/10">
        <div className="mb-8">
          <span className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">Production Disciplines</span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">What We Engineer</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((srv) => (
            <div
              key={srv.id}
              className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 hover:border-amber-500/50 hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
                  <span className="text-xs font-mono font-bold text-amber-500">{srv.num}</span>
                  <div className="p-2 rounded-lg bg-white/5 group-hover:bg-amber-500/10 transition-colors">
                    {srv.icon}
                  </div>
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{srv.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">{srv.synopsis}</p>
              </div>

              <div className="pt-3 border-t border-white/5 space-y-1">
                {srv.deliverables.map((del, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] text-zinc-400">
                    <span className="w-1 h-1 rounded-full bg-amber-500/60" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
