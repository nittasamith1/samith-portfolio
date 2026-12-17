import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="swiss-footer">
      <div className="swiss-container">
        <div className="swiss-footer-row">
          <div>
            &copy; {CURRENT_YEAR} SAMITH NITTA
          </div>

          <div className="text-[var(--swiss-muted)]">
            {profile.locationShort.toUpperCase()}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link to="/projects" className="hover:text-[var(--swiss-red)] transition-colors">
              WORK
            </Link>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--swiss-red)] transition-colors"
            >
              GITHUB &#8599;
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--swiss-red)] transition-colors"
            >
              LINKEDIN &#8599;
            </a>
            <a
              href={profile.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--swiss-red)] transition-colors"
            >
              LEETCODE &#8599;
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-[var(--swiss-red)] transition-colors cursor-pointer uppercase font-semibold"
            >
              BACK TO TOP &uarr;
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
