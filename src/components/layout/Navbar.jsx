import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../../context/useTheme';
import { profile } from '../../data/profile';
import './Navbar.css';

export default function Navbar({ onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { to: '/', label: 'HOME' },
    { to: '/projects', label: 'WORK' },
    { to: '/skills', label: 'STACK' },
    { to: '/about', label: 'ABOUT' },
    { to: '/contact', label: 'CONTACT' },
  ];

  return (
    <header className="swiss-navbar">
      <div className="swiss-container">
        <div className="swiss-navbar-bar">
          {/* Left: Brand + Status */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 min-w-0">
            <Link
              to="/"
              className="swiss-brand-link"
              aria-label="Samith Nitta Portfolio Home"
              onClick={() => setIsOpen(false)}
            >
              <span>SAMITH NITTA</span>
              <span className="text-[var(--swiss-red)]">&#8599;</span>
            </Link>

            <span className="hidden lg:inline-flex items-center gap-2 swiss-nav-status">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--swiss-red)] vermilion-pulse" />
              <span>{profile.navStatus.toUpperCase()}</span>
            </span>
          </div>

          {/* Right: Nav Links + Resume + Theme */}
          <div className="flex items-center gap-3 md:gap-4 lg:gap-6 shrink-0">
            <nav className="hidden md:flex items-center gap-3.5 lg:gap-6" aria-label="Primary Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `swiss-nav-item ${isActive ? 'is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenResume}
                className="swiss-util-btn is-solid"
              >
                RESUME
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                title={`Switch to ${theme === 'light' ? 'Ink (Dark)' : 'Paper (Light)'} mode`}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="swiss-util-btn"
              >
                {theme === 'light' ? 'INK' : 'PAPER'}
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="sm:hidden swiss-util-btn is-solid"
              >
                RESUME
              </button>
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="swiss-mobile-toggle"
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`swiss-mobile-drawer ${isOpen ? 'is-open' : ''}`}>
          <div className="swiss-mobile-drawer-inner">
            <nav className="flex flex-col py-3" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `swiss-mobile-link ${isActive ? 'is-active' : ''}`}
                >
                  <span>{link.label}</span>
                  <span>&rarr;</span>
                </NavLink>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 pb-4 border-t border-[var(--swiss-rule)]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenResume();
                  }}
                  className="swiss-util-btn is-solid"
                >
                  RESUME
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="swiss-util-btn"
                >
                  {theme === 'light' ? 'INK' : 'PAPER'}
                </button>
              </div>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold uppercase tracking-[0.06em] underline underline-offset-4"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                GITHUB &#8599;
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
