import React, { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { FAQS } from '../../data/faqs';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section-block cine-panel" id="faqs">
      <div className="section-header-row">
        <div>
          <span className="section-kicker">COMMERCIAL PRODUCTION GUIDELINES</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>
        <div className="header-meta-badge">
          <span className="section-counter">FAQs</span>
        </div>
      </div>

      <div className="faq-accordion-container">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}
            >
              <button
                type="button"
                onClick={() => toggleFAQ(faq.id)}
                className="faq-trigger-btn"
                aria-expanded={isOpen}
              >
                <div>
                  <span className="faq-kicker">
                    {faq.category}
                  </span>
                  <h3 className="faq-question-title">
                    {faq.question}
                  </h3>
                </div>
                <div
                  className={`faq-icon-bubble ${isOpen ? 'open' : ''}`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="faq-answer-body">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Inquiry Callout */}
      <div className="faq-inquiry-callout">
        <div>
          <h4 className="faq-inquiry-title">
            Have a custom commercial production requirement?
          </h4>
          <p className="faq-inquiry-desc">
            Our directors and producers are available to review scripts, technical specifications, and timeline requirements.
          </p>
        </div>
        <a
          href="mailto:support@blackmirrorpro.com"
          className="faq-inquiry-btn"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Email Studio Desk</span>
        </a>
      </div>
    </section>
  );
};
