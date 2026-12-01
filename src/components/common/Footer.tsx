import React from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS, STUDIO_INFO } from '../../data/studio';
import { ALT_TAGLINES, TAGLINE } from '../../data/brandStatement';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link to="/" aria-label="Black Mirror Production — home" className="site-footer-logo">
            {/* 1060x307 artwork shown 24px tall: 83x24 keeps its true shape. */}
            <img src="/brand/logo-white.png" alt="" className="logo-on-dark h-6 w-auto" width={83} height={24} />
            <img src="/brand/logo-black.png" alt="" className="logo-on-light h-6 w-auto" width={83} height={24} />
          </Link>
          <p className="site-footer-motto">{TAGLINE}</p>
          <p className="site-footer-tagline">{ALT_TAGLINES.summary}</p>
        </div>

        <nav className="site-footer-nav" aria-label="Footer">
          <span className="site-footer-heading">Studio</span>
          <Link to="/#films" className="footer-link">Films</Link>
          <Link to="/services" className="footer-link">Services</Link>
          <Link to="/#faqs" className="footer-link">FAQ</Link>
          <Link to="/careers" className="footer-link">Careers</Link>
          <Link to="/portal/login" className="footer-link">Client portal</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
        </nav>

        <div className="site-footer-nav">
          <span className="site-footer-heading">Follow</span>
          {SOCIAL_LINKS.map((s) => (
            <a key={s.name} className="footer-link" href={s.href} rel="noopener noreferrer" target="_blank">
              {s.name}
            </a>
          ))}
        </div>

        <div className="site-footer-nav">
          <span className="site-footer-heading">Contact</span>
          <a className="footer-link" href={`mailto:${STUDIO_INFO.email}`}>{STUDIO_INFO.email}</a>
          <span className="site-footer-muted">{STUDIO_INFO.hours}</span>
        </div>
      </div>

      <div className="site-footer-base">
        <span>&copy; {new Date().getFullYear()} Black Mirror Production. All rights reserved.</span>
        <span>Multan, Pakistan</span>
      </div>
    </footer>
  );
};
