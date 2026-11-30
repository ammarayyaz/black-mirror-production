import React from 'react';

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  synopsis: string;
  deliverables: string[];
}

// Plain-language summary of each service, written for clients rather than crew.
const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'dvc',
    num: '01',
    title: 'TV & Online Ads',
    synopsis: 'Short, eye-catching adverts for TV and social media that make people stop, watch and remember your brand.',
    deliverables: ['Wide version for TV & YouTube', 'Vertical version for Reels & TikTok', 'Music and sound effects', 'Colour-corrected final video'],
  },
  {
    id: 'brand-doc',
    num: '02',
    title: 'Brand Story Films',
    synopsis: 'The story of your company on camera: how it started, what it stands for, and the people who run it.',
    deliverables: ['Full-length story film', 'Short clips of your team', 'Old photos & footage restored', 'Original background music'],
  },
  {
    id: 'production-doc',
    num: '03',
    title: 'Behind-the-Scenes Films',
    synopsis: 'Show customers and investors how your products are made: your factory, your machines and your skilled people.',
    deliverables: ['Factory walkthrough video', 'Portraits of your workers', 'Simple on-screen graphics', 'Version for investors & partners'],
  },
  {
    id: 'explainer',
    num: '04',
    title: 'Explainer Videos',
    synopsis: 'Simple videos that explain your product or service step by step, so anyone can understand it in a minute or two.',
    deliverables: ['Animated graphics', "Voice-over in your customers' language", 'Moving on-screen text', 'Short clips for social media'],
  },
];

// Easy-to-understand facts about the studio (replaces technical stats).
const STUDIO_FACTS = [
  { tag: 'Where we are', title: 'Multan, Pakistan', desc: 'We film across Pakistan and travel abroad for projects when needed.' },
  { tag: 'What we make', title: 'Ads & brand films', desc: 'TV commercials, social media videos, company stories and explainer videos.' },
  { tag: 'How we work', title: 'One team, start to finish', desc: 'Idea, script, filming, editing and colour are all handled by us, so you deal with one team.' },
  { tag: 'What you get', title: 'Ready-to-post videos', desc: 'Final videos prepared for TV, YouTube, Instagram and Facebook, in the sizes each one needs.' },
];

export const AboutPhilosophySection: React.FC = () => {
  return (
    <section className="section-block cine-panel" id="about" aria-labelledby="about-title">
      <div className="section-header-row">
        <div>
          <span className="section-kicker">About the Studio</span>
          <h2 className="section-title" id="about-title">Background &amp; Philosophy</h2>
        </div>
      </div>

      <div className="about-editorial-grid">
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

          <div className="academic-strip academic-strip--single">
            <div className="academic-item">
              <span className="academic-tag">STUDIO ORIGIN</span>
              <span className="academic-degree">Multan &middot; Worldwide Production</span>
              <span className="academic-school">Broadcast Master Suites &middot; DVC Specialists</span>
            </div>
          </div>
        </div>

        <div className="about-metrics-col">
          {STUDIO_FACTS.map((f, i) => (
            <div key={f.tag} className={`metric-box metric-box-${i + 1} fact-box`}>
              <span className="metric-tag">{f.tag}</span>
              <span className="fact-title">{f.title}</span>
              <span className="metric-desc">{f.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-[var(--border-subtle)]">
        <div className="mb-8">
          <span className="text-xs font-semibold tracking-widest text-[var(--text-secondary)] uppercase">Our Services</span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] mt-1">What We Make</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((srv) => (
            <div key={srv.id} className="discipline-card group">
              <div>
                <div className="pb-4 border-b border-[var(--border-subtle)] mb-4">
                  <span className="text-xs font-mono font-bold text-amber-500">{srv.num}</span>
                </div>
                <h4 className="discipline-card-title">{srv.title}</h4>
                <p className="discipline-card-desc">{srv.synopsis}</p>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1">
                <span className="discipline-includes">What's included</span>
                {srv.deliverables.map((del) => (
                  <div key={del} className="discipline-deliverable-item">
                    <span className="w-1 h-1 rounded-full bg-amber-500/60" aria-hidden="true" />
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
