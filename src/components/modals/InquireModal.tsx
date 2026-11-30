import React, { useState } from 'react';
import { useDialog } from '../../lib/useDialog';
import { STUDIO_INFO } from '../../data/studio';

interface InquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

const SCOPES: Record<string, string> = {
  commercial: 'Commercial Video Production (DVC)',
  'brand-doc': 'Brand Documentary',
  'production-doc': 'Production Documentary',
  explainer: 'Explainer Video',
  'creative-direction': 'Creative Direction & Color Mastering',
};

const EMPTY = { name: '', email: '', scope: 'commercial', timeline: '', details: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = Partial<Record<'name' | 'email', string>>;

export const InquireModal: React.FC<InquireModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const dialogRef = useDialog<HTMLDivElement>(isOpen);

  if (!isOpen) return null;

  const update = (field: keyof typeof EMPTY, value: string) => {
    setFormData((f) => ({ ...f, [field]: value }));
    if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): Errors => {
    const errs: Errors = {};
    if (formData.name.trim().length < 2) errs.name = 'Please enter your name or company.';
    if (!EMAIL_RE.test(formData.email.trim())) errs.email = 'Please enter a valid email address, e.g. name@company.com.';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      const firstField = errs.name ? 'clientName' : 'clientEmail';
      document.getElementById(firstField)?.focus();
      return;
    }

    const scope = SCOPES[formData.scope] || formData.scope;
    const subject = `Production inquiry: ${scope} — ${formData.name.trim()}`;
    const body = [
      `Name / company: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Discipline: ${scope}`,
      `Timeline: ${formData.timeline.trim() || 'Not specified'}`,
      '',
      formData.details.trim() || '(No additional details)',
    ].join('\n');

    window.location.href = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    onShowToast('Your email app is opening with the inquiry ready to send.');
    setFormData(EMPTY);
    onClose();
  };

  const fieldClass = (key: keyof Errors) => (errors[key] ? 'has-error' : '');

  return (
    <div className="modal-backdrop open" id="inquireModal" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquireTitle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title-wrap">
            <span className="modal-tag">PRODUCTION INQUIRY</span>
            <h2 className="modal-title" id="inquireTitle">Book a Shoot with Black Mirror Production</h2>
            <p className="modal-subtitle">We reply within one working day.</p>
          </div>
          <button type="button" className="modal-close-btn" id="closeModalBtn" aria-label="Close inquiry form" onClick={onClose}>
            <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </svg>
          </button>
        </div>

        <form className="modal-form" id="inquireForm" onSubmit={handleSubmit} noValidate>
          <div className={`form-group ${fieldClass('name')}`}>
            <label htmlFor="clientName">Name or company <span aria-hidden="true">*</span></label>
            <input
              id="clientName"
              type="text"
              autoComplete="organization"
              required
              data-autofocus
              placeholder="e.g. Green View Farmhouse"
              value={formData.name}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'clientName-error' : undefined}
              onChange={(e) => update('name', e.target.value)}
            />
            {errors.name && <p className="form-error" id="clientName-error">{errors.name}</p>}
          </div>

          <div className={`form-group ${fieldClass('email')}`}>
            <label htmlFor="clientEmail">Email address <span aria-hidden="true">*</span></label>
            <input
              id="clientEmail"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              value={formData.email}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'clientEmail-error' : undefined}
              onChange={(e) => update('email', e.target.value)}
              onBlur={() => {
                if (formData.email && !EMAIL_RE.test(formData.email.trim())) {
                  setErrors((er) => ({ ...er, email: 'Please enter a valid email address, e.g. name@company.com.' }));
                }
              }}
            />
            {errors.email && <p className="form-error" id="clientEmail-error">{errors.email}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="projectType">Production discipline</label>
              <select id="projectType" value={formData.scope} onChange={(e) => update('scope', e.target.value)}>
                {Object.entries(SCOPES).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="projectTimeline">Target timeline</label>
              <input
                id="projectTimeline"
                type="text"
                placeholder="e.g. Next month"
                value={formData.timeline}
                onChange={(e) => update('timeline', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="projectDetails">Project vision &amp; deliverables</label>
            <textarea
              id="projectDetails"
              rows={4}
              placeholder="Campaign idea, platforms (16:9 TV, 9:16 social), shoot location…"
              value={formData.details}
              onChange={(e) => update('details', e.target.value)}
            />
          </div>

          <p className="form-hint">Sending opens your email app with this brief filled in, addressed to {STUDIO_INFO.email}.</p>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" id="cancelModalBtn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              <span>Send Inquiry</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
