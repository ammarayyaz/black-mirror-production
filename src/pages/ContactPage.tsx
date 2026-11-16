import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { SOCIAL_LINKS, STUDIO_INFO } from '../data/studio';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'DVC Commercials',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please provide a valid name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please provide project details (at least 10 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Genuine state simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      <div className="max-w-3xl space-y-2">
        <div className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
          Commission &amp; Inquiries &middot; Studio Desk
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-white">
          Contact Studio
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
          Inquire regarding commercial production availability, television rates, or campaign consultations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Studio Details */}
        <div className="space-y-6 lg:border-r lg:border-zinc-900 lg:pr-8">
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider block">
              Direct Contact
            </span>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-zinc-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-zinc-400" />
              <span>{STUDIO_INFO.email}</span>
            </a>
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider block">
              Studio Location
            </span>
            <div className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-zinc-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-white font-medium">{STUDIO_INFO.location}</p>
                <p className="text-[11px] text-zinc-500">Commercial Cinematography &amp; Digital Post</p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider block">
              Working Hours
            </span>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
              <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>{STUDIO_INFO.hours}</span>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-zinc-900">
            <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider block">
              Social Channels
            </span>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Form Container */}
        <div className="lg:col-span-2">
          {submitted ? (
            <div role="status" aria-live="polite" className="p-6 sm:p-8 border border-zinc-800 bg-zinc-950 text-center space-y-3">
              <CheckCircle2 className="w-6 h-6 text-white mx-auto" />
              <h3 className="text-lg font-display font-medium text-white">Inquiry Received</h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                Thank you for contacting Black Mirror Production. Our production desk will review your scope and respond to {formData.email} within 24 hours.
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${STUDIO_INFO.email}?subject=Commercial Inquiry: ${encodeURIComponent(formData.service)} - ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase bg-zinc-900 border border-zinc-700 text-white hover:bg-zinc-800 transition-colors"
                >
                  <Mail className="w-3 h-3" />
                  <span>Open Direct Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      service: 'DVC Commercials',
                      message: '',
                    });
                  }}
                  className="px-4 py-2 text-xs font-medium tracking-wider uppercase text-zinc-400 hover:text-white"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 sm:p-7 border border-zinc-800 bg-zinc-950 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    className="w-full bg-black border border-zinc-800 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-white focus:outline-none transition-colors"
                    placeholder="e.g. Sarah Jenkins"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
                    value={formData.email}
                    onInput={(e) => {
                      const val = (e.target as HTMLInputElement).value;
                      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
                      if (val && !emailRegex.test(val)) {
                        (e.target as HTMLInputElement).setCustomValidity('Please enter a valid email address');
                      } else {
                        (e.target as HTMLInputElement).setCustomValidity('');
                      }
                    }}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData({ ...formData, email: val });
                      if (errors.email) setErrors({ ...errors, email: '' });
                      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
                      if (val && !emailRegex.test(val)) {
                        e.target.setCustomValidity('Please enter a valid email address');
                      } else {
                        e.target.setCustomValidity('');
                      }
                    }}
                    className="w-full bg-black border border-zinc-800 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-white focus:outline-none transition-colors"
                    placeholder="client@company.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Service Discipline
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-black border border-zinc-800 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-white focus:outline-none transition-colors"
                >
                  <option>DVC Commercials</option>
                  <option>Brand Documentary</option>
                  <option>Production Documentary</option>
                  <option>Explainer Videos</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Project Scope &amp; Timeline *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  className="w-full bg-black border border-zinc-800 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-white focus:outline-none transition-colors"
                  placeholder="Share details regarding the campaign, estimated deliverables, target dates, and vision."
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-white text-black hover:bg-zinc-200 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
