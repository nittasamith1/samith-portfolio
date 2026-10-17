import { useState } from 'react';
import { Mail, Copy, Check, MapPin, Clock, Briefcase, Globe, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/common/Icons';
import SectionHeader from '../components/common/SectionHeader';
import Toast from '../components/common/Toast';
import { profile } from '../data/profile';
import './ContactPage.css';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setToastMessage(`Copied "${profile.email}" to clipboard!`);
    setShowToast(true);

    setTimeout(() => {
      setCopied(false);
    }, 3000);

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <div className="section">
      <SectionHeader
        tag="Direct Contact"
        title="Let's Build"
        highlight="Together"
        subtitle="If you're building something ambitious with AI, ML, or modern software — I'd love to connect and contribute."
      />

      <div className="contact-grid-layout">
        {/* Left Column: Direct Methods */}
        <div className="contact-methods-col">
          <div className="availability-badge-lg">
            <span className="pulse-dot"></span>
            <span>{profile.status}</span>
          </div>

          <h3 className="contact-col-title">Reach Out Directly</h3>
          <p className="contact-col-desc">
            Feel free to contact me for software engineering internships, AI/ML research,
            full-stack development roles, or collaborative open-source initiatives.
          </p>

          <div className="contact-cards-list">
            {/* Copyable Email Card */}
            <button
              type="button"
              className="contact-card-btn glass-card"
              onClick={handleCopyEmail}
              aria-label={`Copy email ${profile.email} to clipboard`}
            >
              <div className="contact-icon-box cm-email">
                <Mail size={22} />
              </div>
              <div className="contact-card-content">
                <span className="contact-card-label">Email (Click to copy)</span>
                <span className="contact-card-value">{profile.email}</span>
              </div>
              <div className="contact-copy-indicator">
                {copied ? <Check size={18} className="text-teal" /> : <Copy size={18} />}
              </div>
            </button>

            {/* LinkedIn Link */}
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link glass-card"
              aria-label="Visit LinkedIn Profile"
            >
              <div className="contact-icon-box cm-linkedin">
                <LinkedinIcon size={22} />
              </div>
              <div className="contact-card-content">
                <span className="contact-card-label">LinkedIn</span>
                <span className="contact-card-value">/in/samithnitta</span>
              </div>
              <ArrowUpRight size={18} className="contact-arrow-icon" />
            </a>

            {/* GitHub Link */}
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link glass-card"
              aria-label="Visit GitHub Profile"
            >
              <div className="contact-icon-box cm-github">
                <GithubIcon size={22} />
              </div>
              <div className="contact-card-content">
                <span className="contact-card-label">GitHub</span>
                <span className="contact-card-value">@{profile.social.githubUsername}</span>
              </div>
              <ArrowUpRight size={18} className="contact-arrow-icon" />
            </a>
          </div>
        </div>

        {/* Right Column: Quick Status & Details */}
        <aside className="contact-sidebar-col">
          <div className="glass-card contact-details-box">
            <h4 className="sidebar-box-title">Opportunity Profile</h4>

            <div className="detail-item">
              <MapPin size={18} className="detail-icon text-cyan" />
              <div>
                <span className="detail-label">Location</span>
                <span className="detail-value">{profile.location}</span>
                <span className="detail-sub">{profile.openTo}</span>
              </div>
            </div>

            <div className="detail-item">
              <Clock size={18} className="detail-icon text-teal" />
              <div>
                <span className="detail-label">Response Time</span>
                <span className="detail-value">Within 24 Hours</span>
                <span className="detail-sub">Prompt & professional communication</span>
              </div>
            </div>

            <div className="detail-item">
              <Briefcase size={18} className="detail-icon text-indigo" />
              <div>
                <span className="detail-label">Target Roles</span>
                <span className="detail-value">{profile.seeking}</span>
                <span className="detail-sub">{profile.seekingRoles}</span>
              </div>
            </div>

            <div className="detail-item">
              <Globe size={18} className="detail-icon text-cyan" />
              <div>
                <span className="detail-label">Work Mode</span>
                <span className="detail-value">Remote / Hybrid / On-Site</span>
                <span className="detail-sub">Flexible & adaptable</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Floating Toast Notification */}
      <Toast message={toastMessage} visible={showToast} />
    </div>
  );
}
