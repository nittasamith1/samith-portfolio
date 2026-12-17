import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { featuredProjects, allProjects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import SwissProjectRow from '../components/common/SwissProjectRow';
import SwissContactBlock from '../components/common/SwissContactBlock';

export default function HomePage() {
  const [expandedProjectId, setExpandedProjectId] = useState('geomind-ai');
  const [activeStackFilter, setActiveStackFilter] = useState(null);
  const workSectionRef = useRef(null);

  const [aboutRef, aboutVisible] = useReveal();
  const [workRef, workVisible] = useReveal();
  const [stackRef, stackVisible] = useReveal();

  const handleToggleProject = (id) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  const handleStackPillClick = (skill) => {
    const isSame =
      activeStackFilter && activeStackFilter.toLowerCase() === skill.toLowerCase();
    if (isSame) {
      setActiveStackFilter(null);
      return;
    }
    setActiveStackFilter(skill);
    if (workSectionRef.current) {
      workSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const matchesFilter = (proj) => {
    if (!activeStackFilter) return true;
    const needle = activeStackFilter.toLowerCase();
    return (
      (proj.tags && proj.tags.some((t) => t.toLowerCase().includes(needle))) ||
      (proj.stackLabel && proj.stackLabel.toLowerCase().includes(needle))
    );
  };

  return (
    <div className="swiss-container">
      {/* 1. HERO DISPLAY HEADER + TELEMETRY STRIP */}
      <div className="swiss-hero-frame">
        <section className="pt-6 sm:pt-10 pb-6 sm:pb-8 flex-1 flex flex-col justify-between">
          <h1 className="swiss-hero-title select-none" aria-label={profile.fullName}>
            <span className="block text-[var(--swiss-ink)]">SAMITH</span>
            <span className="block text-[var(--swiss-red)] mt-1 sm:mt-1.5">NITTA</span>
          </h1>

          <div>
            {/* Full-width 1.5px Solid Black Rule */}
            <div className="swiss-rule-thick mt-6 sm:mt-10 mb-5 sm:mb-6" />

            {/* Two-Column Sub-Header */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
              <div className="md:col-span-7">
                <p className="text-lg sm:text-xl md:text-[22px] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--swiss-ink)] max-w-[500px]">
                  {profile.tagline}
                </p>
              </div>

              <div
                className="md:col-span-5 md:pl-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] leading-[1.75] text-[var(--swiss-ink)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <div>{profile.degree.toUpperCase()}</div>
                <div>{profile.collegeLine.toUpperCase()}</div>
                <div>EX-INTERN @ EDUEXPOSE &bull; 295+ LEETCODE</div>
                <div className="flex items-center gap-2 text-[var(--swiss-red)] mt-0.5 font-bold">
                  <span className="inline-block w-2 h-2 rounded-full bg-[var(--swiss-red)] vermilion-pulse" />
                  <span>{profile.status.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROOF-OF-WORK TELEMETRY BAR (SWISS INDEX STRIP) */}
        <section aria-label="Key Engineering Benchmarks" className="swiss-rule-thin bg-[var(--swiss-rule)] border-x border-[var(--swiss-rule)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--swiss-rule)]">
            {profile.telemetry.map((item, idx) => (
              <div key={idx} className="p-4 sm:p-5 bg-[var(--swiss-card)] flex flex-col justify-between">
                <div className="font-display text-xl sm:text-2xl tracking-tight text-[var(--swiss-ink)] tabular-nums uppercase">
                  {item.value}
                </div>
                <div
                  className="text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--swiss-muted)] mt-1.5 leading-snug"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {item.label.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 3. SECTION (01) ABOUT */}
      <section
        id="about"
        ref={aboutRef}
        className={`swiss-rule-thick py-10 sm:py-14 scroll-mt-16 swiss-reveal ${aboutVisible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
          <div className="md:col-span-3 space-y-2">
            <span
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[var(--swiss-ink)] block"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              (01) ABOUT
            </span>
            <Link
              to="/about"
              className="inline-block text-[10px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)] underline underline-offset-4"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              EXPERIENCE &amp; JOURNEY &rarr;
            </Link>
          </div>

          <div className="md:col-span-9 space-y-5">
            <p className="text-xl sm:text-2xl md:text-[28px] font-bold leading-[1.24] tracking-[-0.02em] text-[var(--swiss-ink)] max-w-[730px]">
              {profile.aboutThesis}
            </p>
            <p className="text-sm sm:text-[15px] text-[var(--swiss-muted)] leading-[1.68] max-w-[700px]">
              {profile.aboutSummary}
            </p>
          </div>
        </div>
      </section>

      {/* 4. SECTION (02) SELECTED WORK — TOP 3 RESUME PROJECTS */}
      <section
        id="work"
        ref={(el) => {
          workSectionRef.current = el;
          workRef.current = el;
        }}
        className={`swiss-rule-thick py-10 sm:py-14 scroll-mt-16 swiss-reveal ${workVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[var(--swiss-ink)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              (02) SELECTED WORK
            </span>

            {activeStackFilter && (
              <div
                className="inline-flex items-center gap-2 bg-[var(--swiss-ink)] text-[var(--swiss-paper)] text-[10px] font-semibold uppercase tracking-[0.07em] px-2.5 py-1 rounded-full"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--swiss-red)]" />
                <span>
                  FILTERED BY: <strong className="text-[var(--swiss-paper)]">{activeStackFilter}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveStackFilter(null)}
                  className="ml-1 text-[var(--swiss-red)] hover:text-white font-bold cursor-pointer"
                  aria-label="Clear Stack Filter"
                >
                  CLEAR &times;
                </button>
              </div>
            )}
          </div>

          <div
            className="flex items-center gap-5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Link
              to="/projects"
              className="text-[var(--swiss-red)] underline underline-offset-4 decoration-[1.5px] hover:opacity-80"
            >
              ALL {allProjects.length} PROJECTS &rarr;
            </Link>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--swiss-ink)] underline underline-offset-4 decoration-[1.5px] hover:text-[var(--swiss-red)] transition-colors"
            >
              GITHUB &#8599;
            </a>
          </div>
        </div>

        <div className="swiss-rule-thin">
          {featuredProjects.map((project) => (
            <SwissProjectRow
              key={project.id}
              project={project}
              isOpen={expandedProjectId === project.id}
              isDimmed={!matchesFilter(project)}
              onToggle={handleToggleProject}
            />
          ))}
        </div>
      </section>

      {/* 5. SECTION (03) STACK */}
      <section
        id="stack"
        ref={stackRef}
        className={`swiss-rule-thick py-10 sm:py-14 scroll-mt-16 swiss-reveal ${stackVisible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
          <div className="md:col-span-3 space-y-2">
            <span
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[var(--swiss-ink)] block"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              (03) STACK
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.07em] text-[var(--swiss-muted)] mt-2 block"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              CLICK TO FILTER WORK
            </span>
            {activeStackFilter && (
              <button
                type="button"
                onClick={() => setActiveStackFilter(null)}
                className="mt-3 text-[10px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)] underline underline-offset-4 cursor-pointer block"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                SHOW ALL PROJECTS
              </button>
            )}
            <Link
              to="/skills"
              className="inline-block pt-1 text-[10px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-ink)] underline underline-offset-4 hover:text-[var(--swiss-red)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              FULL SKILLS MATRIX &rarr;
            </Link>
          </div>

          <div className="md:col-span-9 space-y-5">
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {profile.stackFilterPills.map((skill) => {
                const isActive =
                  activeStackFilter &&
                  activeStackFilter.toLowerCase() === skill.toLowerCase();
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleStackPillClick(skill)}
                    className={`stack-pill ${isActive ? 'is-active' : ''} text-sm sm:text-[15px] tracking-[-0.01em]`}
                  >
                    {isActive && <span className="w-2 h-2 rounded-full bg-[var(--swiss-red)]" />}
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] uppercase tracking-[0.05em] text-[var(--swiss-muted)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <div className="border-t border-[var(--swiss-rule)] pt-3">
                <strong className="text-[var(--swiss-ink)]">LANGUAGES:</strong> Python, Java, C++, C
              </div>
              <div className="border-t border-[var(--swiss-rule)] pt-3">
                <strong className="text-[var(--swiss-ink)]">FRONTEND:</strong> HTML, CSS, React, JavaScript
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION (04) CONTACT — FULL-WIDTH SWISS VERMILION BLOCK */}
      <SwissContactBlock sectionLabel="(04) CONTACT" />
    </div>
  );
}
