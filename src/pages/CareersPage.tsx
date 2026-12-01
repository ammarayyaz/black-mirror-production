import React, { useRef, useState } from 'react';
import { ArrowUpRight, Briefcase, CheckCircle2, MapPin, Send } from 'lucide-react';
import { CAREERS_EMAIL, OPEN_ROLES, WHY_JOIN, type Role } from '../data/careers';
import { smoothScrollToId } from '../lib/smoothScroll';
import { buildMailto, copyText, isValidEmail } from '../lib/forms';
import { JobDetailsModal } from '../components/careers/JobDetailsModal';

interface CareersPageProps {
  onShowToast?: (msg: string) => void;
}

const GENERAL = 'General application';
const URL_RE = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i;

type Field = 'name' | 'email' | 'portfolio' | 'message';
const EMPTY = { name: '', email: '', phone: '', role: GENERAL, portfolio: '', message: '' };

export const CareersPage: React.FC<CareersPageProps> = ({ onShowToast }) => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [openRole, setOpenRole] = useState<Role | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Roles with their own external form apply there, not through this form.
  const roleOptions = [...OPEN_ROLES.filter((r) => !r.applyUrl).map((r) => r.title), GENERAL];

  const validate = (field: Field, value: string): string | undefined => {
    const v = value.trim();
    if (field === 'name' && v.length < 2) return 'Please enter your full name.';
    if (field === 'email' && !isValidEmail(v)) return 'Please enter a valid email address, e.g. name@example.com.';
    if (field === 'portfolio' && !URL_RE.test(v)) return 'Please add a link to your portfolio or showreel (YouTube, Vimeo, Drive, website…).';
    if (field === 'message' && v.length < 20) return 'Tell us a little about yourself (at least 20 characters).';
    return undefined;
  };

  const update = (field: keyof typeof EMPTY, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field as Field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const applyFor = (title: string) => {
    update('role', title);
    smoothScrollToId('apply');
  };

  const subject = () => `Application: ${form.role} - ${form.name.trim()}`;

  const body = () =>
    [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : '',
      `Role: ${form.role}`,
      `Portfolio / showreel: ${form.portfolio.trim()}`,
      '',
      form.message.trim(),
      '',
      '(Please attach your CV to this email.)',
    ]
      .filter((l, i, a) => l !== '' || a[i - 1] !== '')
      .join('\n');

  const mailto = () => buildMailto(CAREERS_EMAIL, subject(), body());

  // If no email app opened, the applicant can paste the application anywhere.
  const copyApplication = async () => {
    const ok = await copyText(`To: ${CAREERS_EMAIL}\nSubject: ${subject()}\n\n${body()}`);
    onShowToast?.(ok ? 'Application copied. Paste it into an email and attach your CV.' : `Couldn't copy. Please email ${CAREERS_EMAIL}.`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fields: Field[] = ['name', 'email', 'portfolio', 'message'];
    const errs: Partial<Record<Field, string>> = {};
    fields.forEach((f) => {
      const m = validate(f, form[f]);
      if (m) errs[f] = m;
    });
    setErrors(errs);
    const first = fields.find((f) => errs[f]);
    if (first) {
      document.getElementById(`career-${first}`)?.focus();
      return;
    }
    window.location.href = mailto();
    onShowToast?.('Your email app is opening. Attach your CV and press send.');
    setSent(true);
  };

  const fieldProps = (field: Field) => ({
    id: `career-${field}`,
    name: field,
    'aria-invalid': !!errors[field],
    'aria-describedby': errors[field] ? `career-${field}-error` : undefined,
    onBlur: () => {
      if (!form[field]) return;
      const m = validate(field, form[field]);
      if (m) setErrors((e) => ({ ...e, [field]: m }));
    },
    className: `subpage-input ${errors[field] ? 'has-error' : ''}`,
  });

  return (
    <div className="subpage">
      {/* Hero: the team photo with the page title over it */}
      <header className="careers-hero">
        <div className="careers-hero-content">
          <span className="careers-hero-kicker">Careers · Black Mirror Production</span>
          <h1 className="careers-hero-title">Join the crew</h1>
          <p className="careers-hero-lead">
            We're a Multan-based production team making commercials, brand films and documentaries. If you love making
            films that look great and actually work for the client, we'd like to hear from you.
          </p>
          <button type="button" className="primary-editorial-btn careers-hero-cta" onClick={() => smoothScrollToId('roles-title')}>
            <span>See open roles</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <img
          src="/media/bmp-team.jpg"
          alt="The Black Mirror Production team, seven people standing together in the studio giving a thumbs up"
          width={1142}
          height={411}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="careers-hero-img"
        />
      </header>

      {/* Why join */}
      <section aria-labelledby="why-title" className="careers-why">
        <h2 className="careers-section-title" id="why-title">Why work with us</h2>
        <div className="careers-why-grid">
          {WHY_JOIN.map((w, i) => (
            <div key={w.title} className="subpage-card careers-why-card">
              <span className="careers-why-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="careers-why-title">{w.title}</h3>
              <p className="subpage-body">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open roles */}
      <section aria-labelledby="roles-title" className="careers-roles">
        <h2 className="careers-section-title" id="roles-title">Open roles</h2>

        {OPEN_ROLES.length === 0 ? (
          <div className="subpage-card careers-empty">
            <Briefcase className="w-6 h-6 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <h3 className="careers-role-title">No open roles right now</h3>
              <p className="subpage-body">
                We're always happy to meet talented people. Send a general application with your portfolio and we'll keep
                you in mind for upcoming productions.
              </p>
            </div>
            <button type="button" className="primary-editorial-btn" onClick={() => applyFor(GENERAL)}>
              <span>Send a general application</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="careers-role-list">
            {OPEN_ROLES.map((role) => (
              <button
                key={role.id}
                type="button"
                className="subpage-card careers-role-card"
                onClick={() => setOpenRole(role)}
                aria-haspopup="dialog"
                aria-label={`${role.title}, ${role.type}, ${role.location}. View job details`}
              >
                <span className="careers-role-card-main">
                  <span className="careers-role-title">{role.title}</span>
                  <span className="careers-role-meta">
                    <span className="subpage-chip">{role.type}</span>
                    <span className="careers-role-loc">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {role.location}
                    </span>
                  </span>
                  <span className="careers-role-teaser">{role.summary}</span>
                </span>
                <span className="careers-role-cta">
                  <span>View details</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Application form */}
      <section id="apply" aria-labelledby="apply-title" className="careers-apply">
        <h2 className="careers-section-title" id="apply-title">General application</h2>
        <p className="subpage-body -mt-2">
          Don't see a role that fits? Tell us about yourself and send your portfolio. Roles listed above with their own
          application form should be applied for there.
        </p>

        {sent ? (
          <div role="status" aria-live="polite" className="subpage-card text-center space-y-4 py-12">
            <CheckCircle2 className="w-8 h-8 mx-auto text-[var(--accent)]" aria-hidden="true" />
            <h3 className="subpage-card-title">Almost done</h3>
            <p className="subpage-body max-w-md mx-auto">
              Your email app should now be open with your application addressed to {CAREERS_EMAIL}. Attach your CV and
              press send. Nothing opened? Copy the application and email it to us yourself.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <a href={mailto()} className="primary-editorial-btn">
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Open email again</span>
              </a>
              <button type="button" className="ghost-editorial-btn subpage-ghost" onClick={copyApplication}>
                Copy application
              </button>
              <button
                type="button"
                className="ghost-editorial-btn subpage-ghost"
                onClick={() => {
                  setSent(false);
                  setForm(EMPTY);
                }}
              >
                Start a new application
              </button>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="subpage-card space-y-5" noValidate aria-label="Job application">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="career-name" className="subpage-label">Full name <span aria-hidden="true">*</span></label>
                <input {...fieldProps('name')} type="text" autoComplete="name" required value={form.name} onChange={(e) => update('name', e.target.value)} />
                {errors.name && <p className="form-error text-red-400" id="career-name-error">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="career-email" className="subpage-label">Email <span aria-hidden="true">*</span></label>
                <input {...fieldProps('email')} type="email" inputMode="email" autoComplete="email" required value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" />
                {errors.email && <p className="form-error text-red-400" id="career-email-error">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="career-phone" className="subpage-label">Phone <span className="careers-optional">(optional)</span></label>
                <input id="career-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="subpage-input" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
              </div>
              <div>
                <label htmlFor="career-role" className="subpage-label">Role</label>
                <select id="career-role" name="role" className="subpage-input" value={form.role} onChange={(e) => update('role', e.target.value)}>
                  {roleOptions.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="career-portfolio" className="subpage-label">Portfolio or showreel link <span aria-hidden="true">*</span></label>
              <input {...fieldProps('portfolio')} type="url" inputMode="url" required value={form.portfolio} onChange={(e) => update('portfolio', e.target.value)} placeholder="YouTube, Vimeo, Google Drive or your website" />
              {errors.portfolio && <p className="form-error text-red-400" id="career-portfolio-error">{errors.portfolio}</p>}
            </div>

            <div>
              <label htmlFor="career-message" className="subpage-label">About you <span aria-hidden="true">*</span></label>
              <textarea {...fieldProps('message')} rows={5} required value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Your experience, the kind of work you enjoy, and when you could start." />
              {errors.message && <p className="form-error text-red-400" id="career-message-error">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button type="submit" className="primary-editorial-btn">
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send application</span>
              </button>
              <span className="subpage-meta">Opens your email app. Attach your CV before sending.</span>
            </div>
          </form>
        )}
      </section>

      <JobDetailsModal
        role={openRole}
        onClose={() => setOpenRole(null)}
        onApplyHere={(title) => {
          setOpenRole(null);
          applyFor(title);
        }}
      />
    </div>
  );
};
