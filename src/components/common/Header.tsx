import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Play, Menu, X, ArrowUpRight } from 'lucide-react';
import { NavItem } from '../../types';
import { HeaderWaveformGraph } from './HeaderWaveformGraph';

interface HeaderProps {
  onOpenReel?: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Works', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/#about', isAnchor: true },
  { label: 'Contact', href: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenReel }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll detection for surface elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Hybrid navigation for anchors
  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    if (item.label === 'Works' && location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById('projects');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    } else if (item.isAnchor) {
      e.preventDefault();
      const targetId = item.href.replace('/#', '');
      if (location.pathname === '/') {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate(`/#${targetId}`);
      }
      setMobileMenuOpen(false);
    }
  };

  const isActive = (item: NavItem) => {
    if (item.isAnchor) return false;
    return location.pathname === item.href;
  };

  return (
    <header
      className={`sticky top-0 z-[60] w-full transition-all duration-300 relative overflow-hidden ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-white/10 py-2.5 shadow-xl'
          : 'bg-black/60 backdrop-blur-sm border-b border-white/5 py-3 sm:py-3.5'
      }`}
    >
      {/* Studio Waveform Frequency Graph in Header Backdrop */}
      <HeaderWaveformGraph />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between">
          {/* Logo & Studio Mark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-visible:ring-1 focus-visible:ring-white"
          >
            <img
              src="/brand/logo-white.png"
              alt="Black Mirror Production"
              loading="eager"
              className="h-7 sm:h-8 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <span className="font-display font-medium tracking-tight text-white text-xs sm:text-sm block lg:hidden">
              BLACK MIRROR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`text-[11px] font-medium tracking-widest uppercase transition-colors duration-200 py-1 relative ${
                  isActive(item)
                    ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenReel}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-wider uppercase bg-white text-black hover:bg-zinc-200 transition-all duration-200 active:scale-[0.98]"
              aria-label="Watch Showreel"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Watch Reel</span>
            </button>
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium tracking-wider uppercase text-zinc-300 hover:text-white px-3 py-1.5 border border-zinc-800 hover:border-zinc-500 transition-colors"
            >
              <span>Inquire</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center ml-2">
            <button
              type="button"
              onClick={onOpenReel}
              className="inline-flex sm:hidden items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase bg-white text-black ring-1 ring-white"
              aria-label="Watch Reel"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Reel</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white border border-zinc-800 active:scale-[0.95] transition-colors"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Only rendered when open so hidden links do not pollute DOM) */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            data-mobile-menu="true"
            data-testid="mobile-drawer"
            role="dialog"
            aria-modal="true"
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-zinc-950 border-l border-zinc-800 p-6 z-50 flex flex-col justify-between transform transition-transform duration-300 ease-out md:hidden translate-x-0"
            aria-label="Mobile Navigation Drawer"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-zinc-900">
                <img
                  src="/brand/logo-white.png"
                  alt="Black Mirror Production"
                  className="h-6 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-zinc-400 hover:text-white border border-zinc-800"
                  aria-label="Close Menu"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-8 flex flex-col space-y-1">
                {NAV_ITEMS.map((item, index) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`py-3 px-3 text-sm font-medium tracking-widest uppercase transition-colors border-b border-zinc-900/60 flex items-center justify-between ${
                      isActive(item)
                        ? 'text-white bg-zinc-900/40 font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-zinc-600 font-medium">0{index + 1}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-zinc-900">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReel?.();
                }}
                className="w-full py-3 px-4 text-xs font-semibold tracking-widest uppercase bg-white text-black ring-1 ring-white flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Showreel</span>
              </button>
              <div className="text-[11px] font-normal text-zinc-400 space-y-1">
                <p className="text-zinc-500 uppercase tracking-wider text-[10px]">Direct Inquiries:</p>
                <a
                  href="mailto:inquiries@blackmirrorpro.com"
                  className="text-zinc-300 hover:text-white transition-colors block font-medium"
                >
                  inquiries@blackmirrorpro.com
                </a>
              </div>
            </div>
          </aside>
        </>
      )}
    </header>
  );
};
