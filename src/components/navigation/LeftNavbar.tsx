import React, { useEffect, useState, useRef } from 'react';

interface LeftNavbarProps {
  isMuted: boolean;
  onToggleSound: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenInquire: () => void;
}

interface NavSection {
  id: string;
  num: string;
  label: string;
  icon: React.ReactNode;
}

export const LeftNavbar: React.FC<LeftNavbarProps> = ({
  isMuted,
  onToggleSound,
  isDark,
  onToggleTheme,
  onOpenInquire,
}) => {
  const [activeSection, setActiveSection] = useState('heroFrame');
  const [activeBarTop, setActiveBarTop] = useState(16);
  const stackRef = useRef<HTMLDivElement>(null);

  const sections: NavSection[] = [
    {
      id: 'heroFrame',
      num: '01',
      label: 'REEL',
      icon: (
        <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      ),
    },
    {
      id: 'films',
      num: '02',
      label: 'FILMS',
      icon: (
        <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <rect height="20" rx="2" ry="2" width="20" x="2" y="2" />
          <line x1="7" x2="7" y1="2" y2="22" />
          <line x1="17" x2="17" y1="2" y2="22" />
          <line x1="2" x2="22" y1="12" y2="12" />
        </svg>
      ),
    },
    {
      id: 'about',
      num: '03',
      label: 'ABOUT',
      icon: (
        <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      id: 'gear',
      num: '04',
      label: 'GEAR RIG',
      icon: (
        <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
    },
    {
      id: 'contact',
      num: '05',
      label: 'INQUIRE',
      icon: (
        <svg className="svg-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
  ];

  // Scroll spy to update active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.38;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update active bar position based on active button
  useEffect(() => {
    if (!stackRef.current) return;
    const activeBtn = stackRef.current.querySelector(`[data-section="${activeSection}"]`) as HTMLElement;
    if (activeBtn) {
      const topOffset = activeBtn.offsetTop + (activeBtn.offsetHeight - 28) / 2;
      setActiveBarTop(topOffset);
    }
  }, [activeSection]);

  const scrollTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (id === 'contact') {
      onOpenInquire();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside id="minimalLeftNavbar" className="minimal-left-navbar" aria-label="Main Navigation">
      {/* Active Section Indicator Bar */}
      <div className="nav-indicator-track">
        <div
          className="nav-active-bar"
          id="navActiveBar"
          style={{ top: `${activeBarTop}px`, height: '28px' }}
        />
      </div>

      {/* Center: Core Navigation Items */}
      <nav className="nav-items-stack" id="navItemsStack" ref={stackRef}>
        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            data-section={sec.id}
            onClick={(e) => scrollTo(sec.id, e)}
            className={`nav-item-btn ${activeSection === sec.id ? 'active' : ''}`}
            aria-label={sec.label}
          >
            {sec.icon}
            <span className="nav-tooltip">
              <strong className="tooltip-num">{sec.num}</strong>
              {sec.label}
            </span>
          </a>
        ))}
      </nav>

      {/* Bottom: Utility Quick Controls (Sound & Theme) */}
      <div className="nav-bottom-controls">
        {/* Sound Toggle */}
        <button
          type="button"
          aria-label="Toggle Sound"
          className="nav-ctrl-btn"
          id="leftSoundToggleBtn"
          title="Sound (M)"
          onClick={onToggleSound}
        >
          <div className="nav-sound-icon-wrap" id="leftSoundIconWrap">
            {isMuted ? (
              <svg className="svg-icon icon-muted" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="1" x2="23" y1="1" y2="23" />
                <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
                <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
                <line x1="12" x2="12" y1="19" y2="23" />
                <line x1="8" x2="16" y1="23" y2="23" />
              </svg>
            ) : (
              <div className="nav-sound-wave" style={{ display: 'flex' }}>
                <span className="wave-bar bar-1" />
                <span className="wave-bar bar-2" />
                <span className="wave-bar bar-3" />
              </div>
            )}
          </div>
          <span className="nav-tooltip">{isMuted ? 'UNMUTE [M]' : 'MUTE [M]'}</span>
        </button>

        {/* Theme Switcher */}
        <button
          type="button"
          aria-label="Toggle Theme"
          className="nav-ctrl-btn"
          id="leftThemeToggleBtn"
          title="Theme (T)"
          onClick={onToggleTheme}
        >
          <div className="nav-theme-icon-wrap">
            {isDark ? (
              <svg className="svg-icon icon-theme-sun" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" x2="12" y1="1" y2="3" />
                <line x1="12" x2="12" y1="21" y2="23" />
                <line x1="4.22" x2="5.64" y1="4.22" y2="5.64" />
                <line x1="18.36" x2="19.78" y1="18.36" y2="19.78" />
                <line x1="1" x2="3" y1="12" y2="12" />
                <line x1="21" x2="23" y1="12" y2="12" />
                <line x1="4.22" x2="5.64" y1="19.78" y2="18.36" />
                <line x1="18.36" x2="19.78" y1="5.64" y2="4.22" />
              </svg>
            ) : (
              <svg className="svg-icon icon-theme-moon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </div>
          <span className="nav-tooltip">{isDark ? 'LIGHT [T]' : 'DARK [T]'}</span>
        </button>
      </div>
    </aside>
  );
};
