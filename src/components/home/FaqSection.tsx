import React, { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import { STUDIO_INFO } from '../../data/studio';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  const toggleFAQ = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="section-block cine-panel" id="faqs" aria-labelledby="faqs-title">
      <div className="section-header-row">
        <div>
          <span className="section-kicker">COMMERCIAL PRODUCTION GUIDELINES</span>
          <h2 className="section-title" id="faqs-title">Frequently Asked Questions</h2>
        </div>
        <div className="header-meta-badge">
          <span className="section-counter">FAQs</span>
        </div>
      </div>

      <div className="faq-accordion-container">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          const panelId = `faq-panel-${faq.id}`;
          const btnId = `faq-btn-${faq.id}`;
          return (
            <div key={faq.id} className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}>
              <h3 className="faq-heading">
                <button
                  type="button"
                  id={btnId}
                  onClick={() => toggleFAQ(faq.id)}
                  className="faq-trigger-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="text-left">
                    <span className="faq-kicker block">{faq.category}</span>
                    <span className="faq-question-title block">{faq.question}</span>
                  </span>
                  <span className={`faq-icon-bubble ${isOpen ? 'open' : ''}`} aria-hidden="true">
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className={`faq-collapse ${isOpen ? 'is-open' : ''}`}
                inert={!isOpen ? true : undefined}
              >
                <div className="faq-collapse-inner">
                  <div className="faq-answer-body">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="faq-inquiry-callout">
        <div>
          <h3 className="faq-inquiry-title">Have a custom commercial production requirement?</h3>
          <p className="faq-inquiry-desc">
            Our directors and producers are available to review scripts, technical specifications, and timeline requirements.
          </p>
        </div>
        <a href={`mailto:${STUDIO_INFO.email}`} className="faq-inquiry-btn">
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Email Studio Desk</span>
        </a>
      </div>
    </section>
  );
};
