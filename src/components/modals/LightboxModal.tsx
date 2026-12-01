import React, { useEffect, useRef } from 'react';
import { useDialog } from '../../lib/useDialog';

interface LightboxModalProps {
  isOpen: boolean;
  videoSrc: string;
  caption?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  videoSrc,
  caption = 'Black Mirror Production · Master Showreel',
  onClose,
}) => {
  const dialogRef = useDialog<HTMLDivElement>(isOpen);
  const openedAt = useRef(0);

  useEffect(() => {
    if (isOpen) openedAt.current = performance.now();
  }, [isOpen]);

  if (!isOpen) return null;

  // A double-click on "Watch Reel" would otherwise open the player and close it
  // straight away (the second click lands on the backdrop). Ignore backdrop
  // clicks in the first moment after opening.
  const onBackdropClick = () => {
    if (performance.now() - openedAt.current < 400) return;
    onClose();
  };

  return (
    <div
      className="lightbox-backdrop open video-modal"
      id="lightboxModal"
      onClick={onBackdropClick}
      data-video-modal="true"
    >
      <div
        ref={dialogRef}
        className="lightbox-container"
        role="dialog"
        aria-modal="true"
        aria-label={caption}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="lightbox-close-btn"
          id="lightboxClose"
          aria-label="Close film"
          onClick={onClose}
          data-autofocus
        >
          <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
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
          <span className="lightbox-hint">Esc to close</span>
        </div>
      </div>
    </div>
  );
};
