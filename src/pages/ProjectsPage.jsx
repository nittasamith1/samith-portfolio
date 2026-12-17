import { useState } from 'react';
import SectionHeader from '../components/common/SectionHeader';
import SwissProjectRow from '../components/common/SwissProjectRow';
import {
  featuredProjects,
  systemsAndAnalyticsProjects,
  mlResearchProjects,
  allProjects,
} from '../data/projects';
import { profile } from '../data/profile';

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [expandedProjectId, setExpandedProjectId] = useState('geomind-ai');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'all', label: 'ALL WORKS', count: allProjects.length },
    { id: 'featured', label: 'TOP 3 RESUME PROJECTS', count: featuredProjects.length },
    { id: 'systems', label: 'AI, SYSTEMS & DSA', count: systemsAndAnalyticsProjects.length },
    { id: 'research', label: 'ML RESEARCH', count: mlResearchProjects.length },
  ];

  const getTabProjects = () => {
    switch (activeTab) {
      case 'featured':
        return featuredProjects;
      case 'systems':
        return systemsAndAnalyticsProjects;
      case 'research':
        return mlResearchProjects;
      default:
        return allProjects;
    }
  };

  const baseProjects = getTabProjects();
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const displayedProjects = normalizedQuery
    ? baseProjects.filter(
        (p) =>
          p.title.toLowerCase().includes(normalizedQuery) ||
          p.summary.toLowerCase().includes(normalizedQuery) ||
          p.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
      )
    : baseProjects;

  return (
    <div className="swiss-container py-10 sm:py-14">
      <SectionHeader
        tag="(02) SELECTED & ARCHIVED WORK"
        title="ENGINEERING"
        highlight="WORK"
        subtitle="Click any row below to open its 3-column case study: problem framing, architecture, and verified benchmarks."
      />

      {/* Category Filter Bar + Quick Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`stack-pill ${isActive ? 'is-active' : ''} !text-xs !py-2 !px-4`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>{tab.label}</span>
                <span className="opacity-70">[{tab.count}]</span>
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-72">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="FILTER BY TECH OR NAME..."
            aria-label="Filter projects by technology or name"
            className="w-full border-[1.5px] border-[var(--swiss-ink)] bg-[var(--swiss-card)] px-3.5 py-2.5 sm:py-2 text-sm sm:text-xs text-[var(--swiss-ink)] placeholder:text-[var(--swiss-muted)] focus:outline-none focus:border-[var(--swiss-red)]"
            style={{ fontFamily: 'var(--font-mono)' }}
          />
        </div>
      </div>

      {/* Swiss Index Rows */}
      <div className="swiss-rule-thick">
        {displayedProjects.length > 0 ? (
          displayedProjects.map((project) => (
            <SwissProjectRow
              key={project.id}
              project={project}
              isOpen={expandedProjectId === project.id}
              onToggle={(id) =>
                setExpandedProjectId((prev) => (prev === id ? null : id))
              }
            />
          ))
        ) : (
          <div className="py-12 text-center border-b border-[var(--swiss-rule)]">
            <p
              className="text-xs uppercase tracking-[0.07em] text-[var(--swiss-muted)] mb-4"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              NO PROJECTS MATCH &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="swiss-btn-outline"
            >
              CLEAR SEARCH
            </button>
          </div>
        )}
      </div>

      {/* GitHub CTA */}
      <div className="mt-12 p-8 sm:p-10 bg-[var(--swiss-card)] border-[1.5px] border-[var(--swiss-ink)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div
            className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--swiss-red)] mb-2"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            OPEN SOURCE REPOSITORIES
          </div>
          <h2 className="font-display text-xl sm:text-2xl uppercase tracking-tight">
            EXPLORE ALL {profile.stats[1].number}+ REPOS ON GITHUB
          </h2>
          <p className="text-sm text-[var(--swiss-muted)] mt-1">
            Inspect source trees, model benchmarks, Pytest suites, and Docker configs.
          </p>
        </div>

        <a
          href={profile.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="swiss-btn-primary shrink-0"
        >
          <span>@{profile.social.githubUsername}</span>
          <span>&#8599;</span>
        </a>
      </div>
    </div>
  );
}
