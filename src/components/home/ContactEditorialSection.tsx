import React, { useState } from 'react';
import { InViewVideo } from '../common/InViewVideo';
import { SOCIAL_LINKS, STUDIO_INFO } from '../../data/studio';
import { FILM_SRC } from '../../data/works';

interface ContactEditorialSectionProps {
  onOpenInquire: () => void;
  onShowToast: (msg: string) => void;
}

const copyText = async (text: string) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts (e.g. testing over a LAN IP).
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  if (!ok) throw new Error('copy failed');
};

export const ContactEditorialSection: React.FC<ContactEditorialSectionProps> = ({ onOpenInquire, onShowToast }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await copyText(STUDIO_INFO.email);
      setCopied(true);
      onShowToast(`Email copied: ${STUDIO_INFO.email}`);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      onShowToast(`Couldn't copy automatically. Our email is ${STUDIO_INFO.email}`);
    }
  };

  return (
    <section className="section-block contact-block cine-panel" id="contact" aria-labelledby="contact-title">
      <div className="contact-video-stage" aria-hidden="true">
        <InViewVideo className="contact-video-media" id="contactBgVideo" src={FILM_SRC} poster="/media/poster-gvfh.webp" />
        <div className="contact-video-overlay-scrim" />
      </div>

      <div className="contact-glass-card">
        <div className="contact-card-header">
          <div className="contact-kicker-pill">
            <span className="section-kicker">INITIATE COLLABORATION</span>
          </div>
        </div>

        <div className="contact-editorial-wrap">
          <h2 className="contact-editorial-title" id="contact-title">
            Let's create something remarkable.
          </h2>
          <p className="contact-editorial-sub">
            Available for television commercial productions, brand documentaries, industrial chronicles, and cinematic brand consultation worldwide.
          </p>

          <div className="contact-actions-row">
            <button type="button" className="primary-editorial-btn" id="openInquireBtn" onClick={onOpenInquire}>
              <span>Book Production Consultation</span>
              <svg className="svg-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="5" x2="19" y1="12" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            <button type="button" className="ghost-editorial-btn" id="copyEmailBtn" onClick={handleCopyEmail} aria-live="polite">
              <span id="copyEmailText">{copied ? 'Email Copied' : 'Copy Contact Email'}</span>
            </button>
          </div>

          <div className="contact-social-row">
            {SOCIAL_LINKS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-pill"
                  aria-label={`${s.label} (opens in a new tab)`}
                >
                  <Icon className="svg-icon" strokeWidth={2} aria-hidden="true" />
                  <span>{s.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
