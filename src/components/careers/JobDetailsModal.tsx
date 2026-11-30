import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Role } from '../../data/careers';
import { useDialog } from '../../lib/useDialog';

interface JobDetailsModalProps {
  role: Role | null;
  onClose: () => void;
  /** For roles without an external form: jump to the site's application form. */
  onApplyHere: (title: string) => void;
}

/** Full job details in a popup: what you'll do, requirements, pay, how to apply. */
export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ role, onClose, onApplyHere }) => {
  const dialogRef = useDialog<HTMLDivElement>(!!role);

  useEffect(() => {
    if (!role) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [role, onClose]);

  if (!role) return null;

  const titleId = `job-${role.id}-title`;

  // Portal to <body>: the page content sits in an animated wrapper whose
  // stacking context would otherwise keep the popup under the fixed header.
  return createPortal(
    <div className="modal-backdrop open job-modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal-dialog job-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="job-dialog-head">
          <div>
            <span className="modal-tag">Open role</span>
            <h2 className="job-dialog-title" id={titleId}>{role.title}</h2>
            <div className="careers-role-meta">
              <span className="subpage-chip">{role.type}</span>
              <span className="careers-role-loc">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {role.location}
              </span>
            </div>
          </div>
          <button type="button" className="modal-close-btn" aria-label="Close job details" onClick={onClose}>
            <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </svg>
          </button>
        </header>

        <div className="job-dialog-body">
          <p className="subpage-body job-dialog-summary">{role.summary}</p>

          <div className="job-dialog-grid">

          {role.responsibilities.length > 0 && (
            <section className="job-dialog-block">
              <h3 className="subpage-eyebrow">What you'll do</h3>
              <ul className="careers-list">
                {role.responsibilities.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </section>
          )}

          {role.requirements.length > 0 && (
            <section className="job-dialog-block">
              <h3 className="subpage-eyebrow">What we're looking for</h3>
              <ul className="careers-list">
                {role.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </section>
          )}

          {role.compensation && role.compensation.length > 0 && (
            <section className="job-dialog-block">
              <h3 className="subpage-eyebrow">Compensation</h3>
              <ul className="careers-list">
                {role.compensation.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </section>
          )}

          {role.applyNote && (
            <section className="job-dialog-block">
              <h3 className="subpage-eyebrow">How to apply</h3>
              <p className="subpage-body">{role.applyNote}</p>
            </section>
          )}
          </div>
        </div>

        <footer className="job-dialog-foot">
          {role.applyUrl ? (
            <a href={role.applyUrl} target="_blank" rel="noopener noreferrer" className="primary-editorial-btn">
              <span>Apply on the application form</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <button type="button" className="primary-editorial-btn" onClick={() => onApplyHere(role.title)}>
              <span>Apply for this role</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button type="button" className="btn-cancel" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
};
