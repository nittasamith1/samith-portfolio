import { Link } from 'react-router-dom';
import { Mail, User } from 'lucide-react';
import { profile } from '../../data/profile';
import './ConnectCTA.css';

export default function ConnectCTA() {
  return (
    <section className="section">
      <div className="connect-card glass-card">
        <span className="section-tag">Let's Connect</span>
        <h2 className="connect-title">Interested in building together?</h2>
        <p className="connect-text">
          I am actively seeking B.Tech internship and entry-level full-time roles in{' '}
          <strong className="text-highlight-cyan">AI / ML</strong>,{' '}
          <strong className="text-highlight-teal">Software Engineering</strong>, and{' '}
          <strong className="text-highlight-cyan">Backend Systems</strong>. {profile.openTo}.
        </p>
        <div className="connect-buttons">
          <Link to="/about" className="btn-secondary">
            <User size={18} />
            <span>About My Journey</span>
          </Link>
          <Link to="/contact" className="btn-primary">
            <Mail size={18} />
            <span>Get In Touch</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
