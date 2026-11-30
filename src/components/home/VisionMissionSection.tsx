import React from 'react';
import { MISSION, PROMISE, VISION, ALT_TAGLINES } from '../../data/brandStatement';

export const VisionMissionSection: React.FC = () => (
  <section className="section-block cine-panel" id="vision" aria-labelledby="vision-title">
    <div className="section-header-row">
      <div>
        <span className="section-kicker">Vision &amp; Mission</span>
        <h2 className="section-title" id="vision-title">{ALT_TAGLINES.deliver}</h2>
      </div>
    </div>

    <div className="vm-grid">
      <article className="vm-card">
        <span className="vm-kicker">{VISION.kicker}</span>
        <h3 className="vm-title">{VISION.title}</h3>
        <p className="vm-body">{VISION.body}</p>
      </article>

      <article className="vm-card">
        <span className="vm-kicker">{MISSION.kicker}</span>
        <h3 className="vm-title">{MISSION.title}</h3>
        {MISSION.body.map((p) => (
          <p key={p.slice(0, 24)} className="vm-body">{p}</p>
        ))}
      </article>
    </div>

    <div className="vm-promise">
      <div className="vm-promise-head">
        <span className="vm-kicker">{PROMISE.kicker}</span>
        <h3 className="vm-title">{PROMISE.title}</h3>
      </div>
      <ol className="vm-promise-list">
        {PROMISE.items.map((item, i) => (
          <li key={item.title} className="vm-promise-item">
            <span className="vm-promise-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h4 className="vm-promise-title">{item.title}</h4>
            <p className="vm-body">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
