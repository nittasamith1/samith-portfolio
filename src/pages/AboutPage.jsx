import {
  GraduationCap,
  MapPin,
  Briefcase,
  Sparkles,
  Brain,
  CheckCircle2,
  Code2,
  Building2,
  Award,
} from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader';
import { profile } from '../data/profile';
import { engineeringMindset } from '../data/careerGoals';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <div className="section">
      <SectionHeader
        tag="About Me & Vision"
        title="Engineering"
        highlight="Identity & Journey"
        subtitle="Bridging theoretical mathematics, algorithmic rigor, and scalable software craftsmanship."
      />

      {/* Main Narrative & Sidebar Profile */}
      <div className="about-main-layout">
        {/* Story / Narrative */}
        <div className="about-narrative">
          <h3 className="about-heading">
            Building intelligent software with <span className="gradient-text">Python, AI & Engineering Rigor</span>
          </h3>

          <p className="narrative-paragraph">
            I'm <strong className="text-highlight-cyan">{profile.name}</strong>, an Artificial Intelligence and Machine Learning
            undergraduate passionate about building intelligent software and exploring the practical applications of AI.
          </p>

          <p className="narrative-paragraph">
            My technical interests span <strong>Python development</strong>, <strong>machine learning</strong>,{' '}
            <strong>deep learning</strong>, <strong>Generative AI</strong>, <strong>backend engineering with FastAPI</strong>, and{' '}
            <strong>algorithmic problem-solving (DSA)</strong>. I believe that becoming a strong AI engineer requires more
            than understanding models—it requires solid programming fundamentals, mathematical intuition, efficient
            algorithms, reliable APIs, and the ability to deploy solutions that work in real-world environments.
          </p>

          <p className="narrative-paragraph">
            I primarily use Python for algorithmic problem-solving, data analysis, machine learning, and AI application
            development. I'm developing my backend engineering skills with FastAPI to build APIs and integrate intelligent
            models into software applications.
          </p>

          <p className="narrative-paragraph">
            Alongside AI, I value strong foundations in Data Structures and Algorithms, Object-Oriented Programming,
            Database Management Systems, Operating Systems, Computer Networks, and System Design.
          </p>

          <p className="narrative-paragraph">
            My long-term ambition is to work on challenging engineering problems at leading technology companies such as{' '}
            <strong className="text-highlight-cyan">Google, Microsoft, Amazon, Meta, and NVIDIA</strong>.
          </p>

          {/* Quick Metrics Bar */}
          <div className="stats-mini-grid">
            {profile.stats.map((s, idx) => (
              <div key={idx} className="stat-mini-card glass-card">
                <span className="stat-mini-num">
                  {s.number}
                  <span className="stat-suffix">{s.suffix}</span>
                </span>
                <span className="stat-mini-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Info Card */}
        <aside className="about-sidebar-card glass-card">
          <div className="avatar-wrapper">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="about-avatar-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="avatar-fallback" style={{ display: 'none' }}>
              {profile.initials}
            </div>
            <div className="avatar-online-dot"></div>
          </div>

          <h4 className="sidebar-name">{profile.name}</h4>
          <p className="sidebar-role">AI Software Engineer</p>

          <div className="sidebar-info-list">
            <div className="sidebar-info-item">
              <GraduationCap size={18} className="info-icon text-cyan" />
              <div>
                <span className="info-title">Degree & College</span>
                <span className="info-desc">{profile.degree}</span>
                <span className="info-sub">{profile.college} (Expected {profile.expectedGraduation})</span>
              </div>
            </div>

            <div className="sidebar-info-item">
              <Award size={18} className="info-icon text-teal" />
              <div>
                <span className="info-title">Academic Record</span>
                <span className="info-desc">CGPA: {profile.cgpa}</span>
                <span className="info-sub">{profile.currentStatus}</span>
              </div>
            </div>

            <div className="sidebar-info-item">
              <Code2 size={18} className="info-icon text-cyan" />
              <div>
                <span className="info-title">Core Stack</span>
                <span className="info-desc">{profile.primaryLanguage} · {profile.primaryBackendFramework}</span>
                <span className="info-sub">Databases: {profile.databaseTechnologies}</span>
              </div>
            </div>

            <div className="sidebar-info-item">
              <MapPin size={18} className="info-icon text-teal" />
              <div>
                <span className="info-title">Location</span>
                <span className="info-desc">{profile.location}</span>
                <span className="info-sub">{profile.openToRelocation}</span>
              </div>
            </div>

            <div className="sidebar-info-item">
              <Briefcase size={18} className="info-icon text-indigo" />
              <div>
                <span className="info-title">Career Focus</span>
                <span className="info-desc">{profile.primaryCareerFocus}</span>
                <span className="info-sub">{profile.openTo}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Target Companies Strip */}
      <div className="target-companies-section glass-card">
        <div className="companies-header">
          <Building2 size={20} className="text-cyan" />
          <h4 className="companies-title">Target Technology Organizations</h4>
        </div>
        <p className="companies-sub">
          Preparing continuously for rigorous engineering roles, research opportunities, and technical excellence:
        </p>
        <div className="companies-pills-row">
          {profile.targetCompanies.map((company, idx) => (
            <span key={idx} className="company-pill">
              {company}
            </span>
          ))}
        </div>
      </div>

      {/* Engineering Mindset Values */}
      <div className="philosophy-section">
        <h3 className="subheading-title">My Engineering Mindset</h3>
        <p className="mindset-intro-text">
          I believe that strong engineers are built through consistent practice, curiosity, and the ability to solve
          problems systematically. My approach focuses on understanding fundamentals before adopting frameworks.
        </p>

        <div className="grid-3">
          {engineeringMindset.map((item, idx) => (
            <div key={idx} className="glass-card philosophy-card">
              <div className="philosophy-icon-wrap">
                <Brain size={24} className="text-cyan" />
              </div>
              <h4 className="philosophy-title">{item.title}</h4>
              <p className="philosophy-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
