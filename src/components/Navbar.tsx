import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { NAV_GROUPS } from '../data/navigation';
import './Navbar.css';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleGroupToggle = (id: string) => {
    setOpenGroup((prev) => (prev === id ? null : id));
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('a'));
    const currentIndex = links.indexOf(document.activeElement as HTMLAnchorElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = links[(currentIndex + 1) % links.length];
      next?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = links[(currentIndex - 1 + links.length) % links.length];
      prev?.focus();
    } else if (e.key === 'Escape') {
      setOpenGroup(null);
    }
  };

  return (
    <div ref={navRef}>
      <header
        className={`site-nav ${isHome ? 'site-nav--hero-overlay' : ''} ${
          scrolled ? 'site-nav--scrolled' : ''
        }`.trim()}
      >
        <div className="container site-nav__inner">
          <Link to="/" className="brand-wordmark" aria-label="STIF AI Home">
            <span className="brand-wordmark__stif">STIF</span>
            <span className="brand-wordmark__ai">AI</span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {NAV_GROUPS.map((group) => {
                const isOpen = openGroup === group.id;
                return (
                  <li key={group.id} className="nav-group">
                    <button
                      type="button"
                      className="nav-trigger"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() => handleGroupToggle(group.id)}
                    >
                      <span>{group.label}</span>
                      <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
                    </button>

                    {isOpen && (
                      <div
                        className="nav-dropdown"
                        role="menu"
                        aria-label={`${group.label} submenu`}
                        onKeyDown={handleDropdownKeyDown}
                      >
                        {group.items.map((item) => {
                          const isActive = location.pathname === item.to;
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              role="menuitem"
                              className={`nav-dropdown__item ${isActive ? 'nav-dropdown__item--active' : ''}`}
                              onClick={() => setOpenGroup(null)}
                            >
                              <span>{item.label}</span>
                              <ArrowUpRight size={14} className="nav-dropdown__arrow" aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-search-btn"
              onClick={onOpenSearch}
              aria-label="Search STIF AI (Ctrl+K)"
              title="Search STIF AI"
            >
              <Search size={16} aria-hidden="true" />
            </button>

            <Link to="/contact" className="btn-lavender nav-cta-desktop">
              <span>Get in Touch</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {NAV_GROUPS.map((group) => {
            const expanded = mobileExpanded === group.id;
            return (
              <div key={group.id} className="mobile-drawer__group">
                <button
                  type="button"
                  className="mobile-drawer__trigger"
                  aria-expanded={expanded}
                  onClick={() => setMobileExpanded(expanded ? null : group.id)}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    size={16}
                    style={{
                      transform: expanded ? 'rotate(180deg)' : 'none',
                      transition: 'transform 200ms ease',
                    }}
                  />
                </button>
                {expanded && (
                  <div className="mobile-drawer__list">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="mobile-drawer__link"
                        onClick={() => setMobileOpen(false)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={14} className="text-violet" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
            <button
              type="button"
              className="btn-ghost-pill"
              onClick={() => {
                setMobileOpen(false);
                onOpenSearch();
              }}
            >
              <Search size={15} />
              <span>Search STIF AI</span>
            </button>
            <Link
              to="/contact"
              className="btn-lavender"
              onClick={() => setMobileOpen(false)}
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
