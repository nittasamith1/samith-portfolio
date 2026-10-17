import { Link } from 'react-router-dom';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { profile } from '../../data/profile';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-root">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <span className="brand-badge">{profile.initials}</span>
              <span className="brand-name">
                Samith <span className="gradient-text">Nitta</span>
              </span>
            </Link>
            <p className="footer-tagline">
              {profile.bio}
            </p>
            <div className="footer-status-badge">
              <span className="pulse-dot"></span>
              <span>{profile.status}</span>
            </div>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-list">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/projects">Featured Projects</Link></li>
                <li><Link to="/skills">Skills & Stack</Link></li>
                <li><Link to="/about">About & Journey</Link></li>
                <li><Link to="/contact">Get In Touch</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Connect</h4>
              <ul className="footer-list">
                <li>
                  <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon size={15} /> GitHub ({profile.social.githubUsername})
                  </a>
                </li>
                <li>
                  <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                    <LinkedinIcon size={15} /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={15} /> {profile.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {CURRENT_YEAR} {profile.name}. Engineered with React, Vite & Modern CSS.
          </p>

          <button
            type="button"
            className="scroll-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
