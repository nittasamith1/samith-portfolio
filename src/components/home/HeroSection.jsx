import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Code2, Sparkles, ChevronDown } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { profile } from '../../data/profile';
import './HeroSection.css';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for roles
  useEffect(() => {
    const currentRole = profile.heroRoles[roleIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % profile.heroRoles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="section-hero">
      {/* Availability Status Badge */}
      <div className="hero-status-container">
        <div className="hero-status-pill">
          <span className="pulse-dot"></span>
          <span>{profile.currentStatus} · B.Tech AIML @ {profile.college} (Graduation: {profile.expectedGraduation})</span>
        </div>
      </div>

      {/* Main Hero Header */}
      <div className="hero-headline-wrapper">
        <h1 className="hero-title">
          Hi, I'm <span className="gradient-text">{profile.name}</span>
        </h1>

        <div className="hero-role-wrapper">
          <span className="hero-role-prefix">Aspiring</span>
          <span className="hero-role-typewriter">
            {displayText}
            <span className="typewriter-cursor">|</span>
          </span>
        </div>

        <p className="hero-tagline-text">
          {profile.tagline}
        </p>

        <p className="hero-description">
          I'm a third-year B.Tech student specializing in Artificial Intelligence and Machine Learning at{' '}
          <strong className="text-highlight-cyan">{profile.college}</strong>. My primary focus is{' '}
          <strong className="text-highlight-cyan">Python development</strong>,{' '}
          <strong className="text-highlight-teal">Machine Learning</strong>,{' '}
          <strong className="text-highlight-cyan">Deep Learning</strong>,{' '}
          <strong className="text-highlight-teal">Generative AI</strong>, and scalable backend engineering with{' '}
          <strong className="text-highlight-cyan">FastAPI</strong>.
        </p>

        {/* Mission Card */}
        <div className="hero-mission-box glass-card">
          <div className="mission-tag">
            <Sparkles size={15} />
            <span>My Mission</span>
          </div>
          <p className="mission-text">{profile.mission}</p>
        </div>

        {/* Highlights: Focused On & Open To */}
        <div className="hero-meta-badges">
          <div className="meta-badge-row">
            <span className="meta-badge-label">Currently Focused On:</span>
            <span className="meta-badge-content">{profile.currentlyFocusedOn}</span>
          </div>
          <div className="meta-badge-row">
            <span className="meta-badge-label">Open To:</span>
            <span className="meta-badge-content text-teal">{profile.openTo}</span>
          </div>
        </div>
      </div>

      {/* Hero CTA Actions */}
      <div className="hero-cta-group">
        <Link to="/projects" className="btn-primary hero-btn">
          <span>View Projects & Contributions</span>
          <ArrowRight size={18} />
        </Link>
        <Link to="/skills" className="btn-secondary hero-btn">
          <Code2 size={18} />
          <span>Technical Stack</span>
        </Link>
        <Link to="/contact" className="btn-ghost hero-btn">
          <Mail size={18} />
          <span>Contact Me</span>
        </Link>
        <a
          href={profile.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost hero-btn"
          aria-label="GitHub Profile"
        >
          <GithubIcon size={18} />
          <span>GitHub</span>
        </a>
      </div>

      {/* Hero Stats */}
      <div className="hero-stats-row">
        {profile.stats.map((stat, idx) => (
          <div key={idx} className="stat-card glass-card">
            <div className="stat-number-wrapper">
              <span className="stat-number">{stat.number}</span>
              <span className="stat-suffix">{stat.suffix}</span>
            </div>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Scroll Down Hint */}
      <div className="hero-scroll-indicator" aria-hidden="true">
        <span>Scroll to explore</span>
        <ChevronDown size={18} className="bounce-chevron" />
      </div>
    </section>
  );
}
