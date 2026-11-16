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

      <div className="mt-8 space-y-4">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-2xl border border-white/10 bg-zinc-900/40 overflow-hidden transition-all duration-300 hover:border-amber-500/40"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(faq.id)}
                className="w-full p-6 sm:p-7 flex items-center justify-between text-left gap-4"
                aria-expanded={isOpen}
              >
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
                    {faq.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {faq.question}
                  </h3>
                </div>
                <div
                  className={`p-2 rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 text-amber-500 border-amber-500/40 bg-amber-500/10' : ''
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0 text-sm text-zinc-300 leading-relaxed border-t border-white/5">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Inquiry Callout */}
      <div className="mt-12 p-8 rounded-2xl border border-white/10 bg-zinc-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h4 className="text-lg font-bold text-white mb-1">
            Have a custom commercial production requirement?
          </h4>
          <p className="text-xs text-zinc-400">
            Our directors and producers are available to review scripts, technical specifications, and timeline requirements.
          </p>
        </div>
        <a
          href="mailto:support@blackmirrorpro.com"
          className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-widest uppercase bg-white text-black hover:bg-zinc-200 rounded-full transition-all active:scale-[0.98] shrink-0"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Email Studio Desk</span>
        </a>
      </div>
    </section>
  );
};
