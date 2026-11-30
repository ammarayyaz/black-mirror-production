import React from 'react';
import { StudioReel } from './StudioReel';

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  synopsis: string;
}

// Plain-language summary of each service, written for clients rather than crew.
const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'dvc',
    num: '01',
    title: 'TV & Online Ads',
    synopsis: 'Short, eye-catching adverts for TV and social media that make people stop, watch and remember your brand.',
  },
  {
    id: 'brand-doc',
    num: '02',
    title: 'Brand Story Films',
    synopsis: 'The story of your company on camera: how it started, what it stands for, and the people who run it.',
  },
  {
    id: 'production-doc',
    num: '03',
    title: 'Behind-the-Scenes Films',
    synopsis: 'Show customers and investors how your products are made: your factory, your machines and your skilled people.',
  },
  {
    id: 'explainer',
    num: '04',
    title: 'Explainer Videos',
    synopsis: 'Simple videos that explain your product or service step by step, so anyone can understand it in a minute or two.',
  },
];

// Easy-to-understand facts about the studio (replaces technical stats).
const STUDIO_FACTS = [
  {
    tag: 'Where we are',
    title: 'Multan, Pakistan',
    desc: "We're based in Pakistan, but our work isn't limited by geography. We collaborate with brands across different markets and travel wherever a project takes us.",
  },
  {
    tag: 'What we make',
    title: 'Commercials & Brand Films',
    desc: 'We create digital video commercials, TVCs, brand documentaries and campaign films designed around the brand, its audience and the platforms where the content will live.',
  },
  {
    tag: 'How we work',
    title: 'One Team, From Start to Finish',
    desc: 'We bring creative direction, production, cinematography and post-production together, keeping the entire process connected from the first idea to the final frame.',
  },
  {
    tag: 'What you get',
    title: 'Campaign-Ready Content',
    desc: 'You get professionally produced films and campaign assets, prepared for their intended platforms, formats and distribution requirements.',
  },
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

      <StudioReel />

      <div className="about-editorial-grid">
        <div className="about-narrative-col">
          <p className="editorial-lead">
            Black Mirror Production is a commercial production company based in Multan, Pakistan. We work with brands and businesses to create commercials, brand films and digital campaigns that help them present themselves at a higher level.
          </p>
          <p className="editorial-body">
            For us, production is never just about picking up a camera and shooting something that looks good. Before we start, we want to understand the brand, what it's trying to communicate, who it's speaking to and what the final campaign needs to achieve. That's where the creative direction begins.
          </p>
          <p className="editorial-body">
            From developing the concept and planning the shoot to filming, editing, colour grading and final delivery, we bring every stage together under one production team. Whether we're working on a fashion campaign, a product commercial or a brand documentary, the goal remains the same: create work that has a clear purpose and leaves a lasting impression.
          </p>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
