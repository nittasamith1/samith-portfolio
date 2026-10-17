import { useState } from 'react';
import { GithubIcon } from '../components/common/Icons';
import { GitPullRequest, Layers, Sparkles, Code2 } from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader';
import ProjectCard from '../components/common/ProjectCard';
import {
  featuredProjects,
  openSourceContributions,
  mlResearchProjects,
  allProjects,
} from '../data/projects';
import { profile } from '../data/profile';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Works', count: allProjects.length, icon: <Layers size={14} /> },
    {
      id: 'featured',
      label: 'Featured Production Systems',
      count: featuredProjects.length,
      icon: <Sparkles size={14} />,
    },
    {
      id: 'opensource',
      label: 'Open Source Contributions',
      count: openSourceContributions.length,
      icon: <GitPullRequest size={14} />,
    },
    {
      id: 'research',
      label: 'ML Research & Experiments',
      count: mlResearchProjects.length,
      icon: <Code2 size={14} />,
    },
  ];

  const getDisplayedProjects = () => {
    switch (activeTab) {
      case 'featured':
        return featuredProjects;
      case 'opensource':
        return openSourceContributions;
      case 'research':
        return mlResearchProjects;
      default:
        return allProjects;
    }
  };

  const displayedList = getDisplayedProjects();

  return (
    <div className="section">
      <SectionHeader
        tag="Engineering Portfolio"
        title="Software Systems &"
        highlight="Open Source"
        subtitle="Explore production-grade platforms, dedicated open-source contributions, and first-principles machine learning models."
      />

      {/* Main Category Tabs */}
      <div className="projects-filter-bar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`filter-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
            <span className="filter-tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Tab Context Banner */}
      {activeTab === 'opensource' && (
        <div className="os-spotlight-banner glass-card">
          <div className="os-badge">
            <GitPullRequest size={16} />
            <span>Open Source Contributions & Community Engineering</span>
          </div>
          <p className="os-desc">
            Projects where I contributed code, designed RAG architectures, built developer utilities,
            or authored educational algorithmic toolkits for the developer community.
          </p>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid-2 projects-grid">
        {displayedList.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* More on GitHub Banner */}
      <div className="github-cta-banner glass-card">
        <h3 className="github-cta-title">Explore 20+ Repositories on GitHub</h3>
        <p className="github-cta-desc">
          Browse through all active repositories, algorithms, exploratory data analysis notebooks,
          and continuous open-source contributions.
        </p>
        <a
          href={profile.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <GithubIcon size={18} />
          <span>Visit @{profile.social.githubUsername} on GitHub</span>
        </a>
      </div>
    </div>
  );
}
