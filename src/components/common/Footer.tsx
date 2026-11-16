import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="minimal-footer">
      <div className="footer-left">
        <span>&copy; {new Date().getFullYear()} Black Mirror Production. All cinematography and rights reserved.</span>
      </div>
      <div className="footer-social-links">
        <a className="footer-link" href="https://youtube.com" rel="noopener noreferrer" target="_blank">
          YouTube
        </a>
        <span className="footer-sep">/</span>
        <a className="footer-link" href="https://instagram.com" rel="noopener noreferrer" target="_blank">
          Instagram
        </a>
        <span className="footer-sep">/</span>
        <a className="footer-link" href="https://linkedin.com" rel="noopener noreferrer" target="_blank">
          LinkedIn
        </a>
        <span className="footer-sep">/</span>
        <a className="footer-link" href="mailto:support@blackmirrorpro.com">
          support@blackmirrorpro.com
        </a>
      </div>
      <div className="footer-right">
        <span>Multan &middot; Available Worldwide // 4K DVC Master</span>
      </div>
    </footer>
  );
};
