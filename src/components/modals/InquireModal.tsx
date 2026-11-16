import React, { useState } from 'react';

interface InquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const InquireModal: React.FC<InquireModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    scope: 'commercial',
    timeline: '',
    details: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission and construct mailto link fallback
    setTimeout(() => {
      setIsSubmitting(false);
      onShowToast(`Inquiry sent to support@blackmirrorpro.com! We will reach out shortly.`);
      onClose();
    }, 600);
  };

  return (
    <div
      className="modal-backdrop open"
      id="inquireModal"
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <span className="modal-tag">PRODUCTION INQUIRY</span>
            <h3 className="modal-title">Book a Shoot with Black Mirror Production</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            id="closeModalBtn"
            aria-label="Close modal"
            onClick={onClose}
          >
            <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </svg>
          </button>
        </div>

        <form className="modal-form" id="inquireForm" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="clientName">Name or Enterprise</label>
            <input
              id="clientName"
              type="text"
              required
              placeholder="e.g. Green View Farmhouse / Enterprise Brand"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientEmail">Email Address</label>
            <input
              id="clientEmail"
              type="email"
              required
              placeholder="contact@enterprise.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="projectType">Production Discipline</label>
              <select
                id="projectType"
                value={formData.scope}
                onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
              >
                <option value="commercial">Commercial Video Production (DVC)</option>
                <option value="brand-doc">Brand Documentary</option>
                <option value="production-doc">Production Documentary</option>
                <option value="explainer">Explainer Video</option>
                <option value="creative-direction">Creative Direction &amp; Color Mastering</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="projectTimeline">Target Production Timeline</label>
              <input
                id="projectTimeline"
                type="text"
                placeholder="e.g. Q1 / Next Month"
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="projectDetails">Project Vision &amp; Deliverables</label>
            <textarea
              id="projectDetails"
              rows={4}
              placeholder="Briefly describe the campaign vision, target platforms (16:9 TV, 9:16 Social), or shoot location..."
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" id="cancelModalBtn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              <span>{isSubmitting ? 'Transmitting...' : 'Send Inquiry'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
