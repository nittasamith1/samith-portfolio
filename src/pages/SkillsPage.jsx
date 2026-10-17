import {
  Code2,
  Server,
  Brain,
  Sparkles,
  LineChart,
  Binary,
  Database,
  Cpu,
  Cloud,
  CheckCircle,
} from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader';
import {
  primaryLanguageHighlight,
  supportingLanguages,
  skillCategories,
} from '../data/skills';
import './SkillsPage.css';

const iconComponents = {
  Code2: <Code2 size={24} className="text-cyan" />,
  Server: <Server size={24} className="text-teal" />,
  Brain: <Brain size={24} className="text-cyan" />,
  Sparkles: <Sparkles size={24} className="text-indigo" />,
  LineChart: <LineChart size={24} className="text-teal" />,
  Binary: <Binary size={24} className="text-cyan" />,
  Database: <Database size={24} className="text-teal" />,
  Cpu: <Cpu size={24} className="text-indigo" />,
  Cloud: <Cloud size={24} className="text-cyan" />,
};

export default function SkillsPage() {
  return (
    <div className="section">
      <SectionHeader
        tag="Technical Inventory"
        title="Complete"
        highlight="Technical Skills"
        subtitle="Organized into specialized engineering domains with Python at the core, connecting AI/ML, scalable backend development, and algorithmic rigor."
      />

      {/* Prominent Primary Language Showcase */}
      <div className="primary-lang-card glass-card">
        <div className="primary-lang-badge">
          <CheckCircle size={15} />
          <span>Primary Programming Language</span>
        </div>
        <div className="primary-lang-content">
          <div>
            <h3 className="primary-lang-name">{primaryLanguageHighlight.name}</h3>
            <p className="primary-lang-desc">{primaryLanguageHighlight.description}</p>
          </div>
          <div className="primary-lang-tags">
            {primaryLanguageHighlight.tags.map((tag, idx) => (
              <span key={idx} className="badge-pill active-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Supporting Languages Grid */}
      <div className="supporting-langs-section">
        <h4 className="subheading-title">Supporting Languages</h4>
        <div className="grid-2 supporting-langs-grid">
          {supportingLanguages.map((lang, idx) => (
            <div key={idx} className="supporting-lang-card glass-card">
              <span className="lang-chip">{lang.name}</span>
              <p className="lang-focus-text">{lang.focus}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 9 Technical Categories */}
      <div className="skills-categories-section">
        <h4 className="subheading-title">Core Engineering Disciplines</h4>
        <div className="grid-2 skills-cat-grid">
          {skillCategories.map((cat) => (
            <article key={cat.id} className="skill-category-card glass-card">
              <div className="skill-cat-header">
                <div className="skill-cat-icon-box">
                  {iconComponents[cat.lucideIcon]}
                </div>
                <div>
                  <div className="skill-cat-code-badge">Category {cat.categoryCode}</div>
                  <h3 className="skill-category-title">{cat.title}</h3>
                  <p className="skill-category-desc">{cat.description}</p>
                </div>
              </div>

              <div className="skills-pill-wrap">
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
