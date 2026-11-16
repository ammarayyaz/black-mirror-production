import React, { useState } from 'react';

interface ContactEditorialSectionProps {
  onOpenInquire: () => void;
  onShowToast: (msg: string) => void;
}

export const ContactEditorialSection: React.FC<ContactEditorialSectionProps> = ({
  onOpenInquire,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('support@blackmirrorpro.com').then(() => {
      setCopied(true);
      onShowToast('Contact email copied: support@blackmirrorpro.com');
      setTimeout(() => setCopied(false), 3000);
    });
  };

  return (
    <section className="section-block contact-block cine-panel" id="contact">
      {/* 16:9 Cinematic Video Viewport Background */}
      <div className="contact-video-stage">
        <video
          autoPlay
          className="contact-video-media"
          id="contactBgVideo"
          loop
          muted
          playsInline
          preload="auto"
          src="/media/GVFH - DVC.mp4"
          poster="/media/poster-gvfh.webp"
        />
        <div className="contact-video-overlay-scrim" />
      </div>

      {/* Frosted Blurred Glassmorphic Overlay Card */}
      <div className="contact-glass-card">
        <div className="contact-card-header">
          <div className="contact-kicker-pill">
            <span className="section-kicker">INITIATE COLLABORATION</span>
          </div>
          <span className="contact-aspect-badge">16:9 / 4K DCI</span>
        </div>

        <div className="contact-editorial-wrap">
          <h2 className="contact-editorial-title">
            Let's create something remarkable.
          </h2>
          <p className="contact-editorial-sub">
            Available for television commercial productions, brand documentaries, industrial chronicles, and cinematic brand consultation worldwide.
          </p>

          <div className="contact-actions-row">
            <button
              type="button"
              className="primary-editorial-btn"
              id="openInquireBtn"
              onClick={onOpenInquire}
            >
              <span>Book Production Consultation</span>
              <svg className="svg-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="5" x2="19" y1="12" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            <button
              type="button"
              className="ghost-editorial-btn"
              id="copyEmailBtn"
              onClick={handleCopyEmail}
            >
              <span id="copyEmailText">
                {copied ? '✓ Copied to Clipboard' : 'Copy Contact Email'}
              </span>
            </button>
          </div>

          {/* Direct Social Profiles Row */}
          <div className="contact-social-row">
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-pill"
              aria-label="YouTube Channel"
            >
              <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
              </svg>
              <span>YouTube</span>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-pill"
              aria-label="Instagram Profile"
            >
              <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                <rect height="20" rx="5" ry="5" width="20" x="2" y="2" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-pill"
              aria-label="LinkedIn Profile"
            >
              <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect height="12" width="4" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
