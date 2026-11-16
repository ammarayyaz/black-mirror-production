import React from 'react';

interface LightboxModalProps {
  isOpen: boolean;
  videoSrc: string;
  caption?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  videoSrc,
  caption = 'Black Mirror Production &middot; Master Showreel',
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="lightbox-backdrop open video-modal"
      id="lightboxModal"
      aria-modal="true"
      role="dialog"
      data-video-modal="true"
      onClick={onClose}
    >
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close-btn"
          id="lightboxClose"
          aria-label="Close preview"
          onClick={onClose}
        >
          <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="18" x2="6" y1="6" y2="18" />
            <line x1="6" x2="18" y1="6" y2="18" />
          </svg>
        </button>

        <div className="lightbox-media-wrap">
          <video
            className="lightbox-video"
            controls
            autoPlay
            playsInline
            src={videoSrc}
            poster="/media/poster-gvfh.webp"
            style={{ display: 'block', width: '100%', maxHeight: '82vh' }}
          />
        </div>

        <div className="lightbox-caption" id="lightboxCaption">
          <span className="font-semibold text-white uppercase tracking-wider text-xs">{caption}</span>
        </div>
      </div>
    </div>
  );
};
