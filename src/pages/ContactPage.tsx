import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { SOCIAL_LINKS, STUDIO_INFO } from '../data/studio';
import { EMAIL_PATTERN, buildMailto, copyText, isValidEmail } from '../lib/forms';

interface ContactPageProps {
  onShowToast?: (msg: string) => void;
}

const SERVICES = ['DVC Commercials', 'Brand Documentary', 'Production Documentary', 'Explainer Videos'];
const EMPTY = { name: '', email: '', service: SERVICES[0], message: '' };

type Field = 'name' | 'email' | 'message';

export const ContactPage: React.FC<ContactPageProps> = ({ onShowToast }) => {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('service');
  const initialService = requested && SERVICES.includes(requested) ? requested : SERVICES[0];

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ ...EMPTY, service: initialService });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  const validateField = (field: Field, value: string): string | undefined => {
    if (field === 'name' && value.trim().length < 2) return 'Please enter your name (at least 2 characters).';
    if (field === 'email' && !isValidEmail(value)) return 'Please enter a valid email address, e.g. name@company.com.';
    if (field === 'message' && value.trim().length < 10) return 'Tell us a little more about the project (at least 10 characters).';
    return undefined;
  };

  const update = (field: keyof typeof EMPTY, value: string) => {
    setFormData((f) => ({ ...f, [field]: value }));
    if (errors[field as Field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const blur = (field: Field) => {
    if (!formData[field]) return;
    const msg = validateField(field, formData[field]);
    if (msg) setErrors((e) => ({ ...e, [field]: msg }));
  };

  const mailtoHref = () => {
    const subject = `Commercial inquiry: ${formData.service} - ${formData.name.trim()}`;
    return buildMailto(STUDIO_INFO.email, subject, messageBody());
  };

  const messageBody = () =>
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nService: ${formData.service}\n\n${formData.message.trim()}`;

  // If no email app opened, the visitor can paste the message anywhere.
  const copyMessage = async () => {
    const ok = await copyText(`To: ${STUDIO_INFO.email}\n\n${messageBody()}`);
    onShowToast?.(ok ? 'Message copied. Paste it into an email to us.' : `Couldn't copy. Please email ${STUDIO_INFO.email}.`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const errs: Partial<Record<Field, string>> = {};
    (['name', 'email', 'message'] as Field[]).forEach((f) => {
      const m = validateField(f, formData[f]);
      if (m) errs[f] = m;
    });
    setErrors(errs);
    const first = (['name', 'email', 'message'] as Field[]).find((f) => errs[f]);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    // Brief lock so a double-click can't open two drafts.
    setIsSubmitting(true);
    const href = mailtoHref();
    window.setTimeout(() => {
      window.location.href = href;
      onShowToast?.('Your email app is opening with the inquiry ready to send.');
      setIsSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    'aria-invalid': !!errors[field],
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    onBlur: () => blur(field),
    className: `subpage-input ${errors[field] ? 'has-error' : ''}`,
  });

  return (
    <div className="subpage">
      <header className="subpage-hero">
        <span className="section-kicker">Commission &amp; Inquiries · Studio Desk</span>
        <h1 className="subpage-title">Contact Studio</h1>
        <p className="subpage-lead">
          Inquire about commercial production availability, television rates, or campaign consultations.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <aside className="subpage-card space-y-6" aria-label="Studio details">
          <div className="space-y-2">
            <span className="subpage-eyebrow block">Direct contact</span>
            <a href={`mailto:${STUDIO_INFO.email}`} className="subpage-link">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{STUDIO_INFO.email}</span>
            </a>
          </div>

          <div className="space-y-2">
            <span className="subpage-eyebrow block">Studio location</span>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <div>
                <p className="subpage-body subpage-body--strong">{STUDIO_INFO.location}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="subpage-eyebrow block">Working hours</span>
            <p className="flex items-center gap-2.5 subpage-body">
              <Clock className="w-4 h-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <span>{STUDIO_INFO.hours}</span>
            </p>
          </div>

          <div className="space-y-3 pt-5 border-t border-[var(--border-subtle)]">
            <span className="subpage-eyebrow block">Social channels</span>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="subpage-icon-btn"
                    aria-label={`${social.label} (opens in a new tab)`}
                    title={social.name}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-2">
          {submitted ? (
            <div role="status" aria-live="polite" className="subpage-card text-center space-y-4 py-12">
              <CheckCircle2 className="w-8 h-8 mx-auto text-[var(--accent)]" aria-hidden="true" />
              <h2 className="subpage-card-title">Inquiry Received</h2>
              <p className="subpage-body max-w-md mx-auto">
                We've opened your email app with the brief addressed to {STUDIO_INFO.email}. Press send there and the production desk will reply within one working day.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <a href={mailtoHref()} className="primary-editorial-btn">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open email again</span>
                </a>
                <button type="button" onClick={copyMessage} className="ghost-editorial-btn subpage-ghost">
                  Copy message
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ ...EMPTY, service: initialService });
                  }}
                  className="ghost-editorial-btn subpage-ghost"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="subpage-card space-y-5" noValidate aria-label="Project inquiry">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="subpage-label">Your name <span aria-hidden="true">*</span></label>
                  <input
                    {...fieldProps('name')}
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                  />
                  {errors.name && <p className="form-error text-red-400" id="contact-name-error">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="subpage-label">Email address <span aria-hidden="true">*</span></label>
                  <input
                    {...fieldProps('email')}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    pattern={EMAIL_PATTERN}
                    value={formData.email}
                    onChange={(e) => {
                      const val = e.target.value;
                      e.target.setCustomValidity(val && !isValidEmail(val) ? 'Please enter a valid email address' : '');
                      update('email', val);
                    }}
                    placeholder="you@company.com"
                  />
                  {errors.email && <p className="form-error text-red-400" id="contact-email-error">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className="subpage-label">Service discipline</label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={(e) => update('service', e.target.value)}
                  className="subpage-input"
                >
                  {SERVICES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="subpage-label">Project scope &amp; timeline <span aria-hidden="true">*</span></label>
                <textarea
                  {...fieldProps('message')}
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Campaign details, deliverables, target dates, and vision."
                />
                {errors.message && <p className="form-error text-red-400" id="contact-message-error">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="primary-editorial-btn disabled:opacity-60 disabled:cursor-wait" disabled={isSubmitting}>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending…' : 'Send Inquiry'}</span>
                </button>
                <span className="subpage-meta">Opens your email app with the brief filled in.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
