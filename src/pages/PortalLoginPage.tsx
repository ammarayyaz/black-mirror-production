import React, { useState } from 'react';
import { Eye, EyeOff, Info, Lock, User } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

/**
 * Client portal sign-in. The portal itself isn't built yet: this page has the
 * final look, but signing in only explains that access isn't open yet.
 * Nothing typed here is stored or sent anywhere.
 */
export const PortalLoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<{ field: 'email' | 'password'; msg: string } | null>(null);
  const [notice, setNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError({ field: 'email', msg: 'Please enter the email address your project is under.' });
      document.getElementById('portal-email')?.focus();
      return;
    }
    if (!password) {
      setError({ field: 'password', msg: 'Please enter your password.' });
      document.getElementById('portal-password')?.focus();
      return;
    }
    setError(null);
    setPassword('');
    setNotice(true);
  };

  return (
    <div className="portal-screen">
      <img src="/media/shots/shot-06.jpg" alt="" aria-hidden="true" className="portal-bg" />

      <div className="portal-inner">
        <img src="/brand/logo-white.png" alt="Black Mirror Production" className="portal-logo" />
        <h1 className="sr-only">Client portal sign in</h1>

        {notice && (
          <div className="portal-notice" role="status" aria-live="polite">
            <Info className="w-4 h-4 flex-none mt-0.5" aria-hidden="true" />
            <p>
              The client portal is opening soon. We'll email your login details when your project's portal is ready.
              Until then, write to <a href={`mailto:${STUDIO_INFO.email}`}>{STUDIO_INFO.email}</a>.
            </p>
          </div>
        )}

        <form className="portal-form" onSubmit={handleSubmit} noValidate aria-label="Client portal sign in">
          <div className={`portal-field ${error?.field === 'email' ? 'has-error' : ''}`}>
            <span className="portal-field-icon" aria-hidden="true">
              <User className="w-3.5 h-3.5" />
            </span>
            <label htmlFor="portal-email" className="sr-only">Email</label>
            <input
              id="portal-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="username"
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
            />
          </div>

          <div className={`portal-field ${error?.field === 'password' ? 'has-error' : ''}`}>
            <span className="portal-field-icon" aria-hidden="true">
              <Lock className="w-3.5 h-3.5" />
            </span>
            <label htmlFor="portal-password" className="sr-only">Password</label>
            <input
              id="portal-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
            />
            <button
              type="button"
              className="portal-eye"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>

          {error && <p className="portal-error" role="alert">{error.msg}</p>}

          <button type="submit" className="portal-submit">Sign in</button>

          <div className="portal-links">
            <button
              type="button"
              onClick={() => {
                setError(null);
                setNotice(true);
              }}
            >
              Forgot password?
            </button>
            <a href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent('Client portal help')}`}>Need help?</a>
          </div>
        </form>
      </div>
    </div>
  );
};
