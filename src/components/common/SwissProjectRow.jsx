export default function SwissProjectRow({
  project,
  isOpen,
  isDimmed = false,
  onToggle,
}) {
  const displayIndex = project.index || '01';
  const displayTitle = project.shortTitle || project.title;
  const summaryText = project.summary || project.impact || project.description;
  const stackLabel = (project.stackLabel || '').replace(/ · /g, ' / ').toUpperCase();

  return (
    <article className={`project-row ${isDimmed ? 'is-dimmed' : ''}`}>
      <button
        type="button"
        onClick={() => onToggle(project.id)}
        aria-expanded={isOpen}
        className="project-toggle w-full text-left py-6 sm:py-7 lg:py-9 px-2 sm:px-3 grid grid-cols-12 gap-y-2.5 sm:gap-y-3 gap-x-3 lg:gap-x-6 items-center cursor-pointer group focus:outline-none"
      >
        {/* Col 1: Vermilion Monospace Index */}
        <div
          className="col-span-2 sm:col-span-1 text-xs sm:text-[13px] font-bold text-[var(--swiss-red)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {displayIndex}
        </div>

        {/* Col 2: Bold Uppercase Stacked Project Title */}
        <div className="col-span-10 sm:col-span-8 lg:col-span-4 flex items-center gap-2 min-w-0">
          <h3 className="swiss-project-title text-[var(--swiss-ink)]">
            {displayTitle}
          </h3>
          <span
            className="row-preview-arrow text-sm font-bold text-[var(--swiss-red)] hidden lg:inline shrink-0"
            style={{ fontFamily: 'var(--font-mono)' }}
            aria-hidden="true"
          >
            &rarr;
          </span>
        </div>

        {/* Col 3: Concise Plain-English Summary + Key Metric Badge */}
        <div className="col-span-12 sm:col-span-11 sm:col-start-2 lg:col-span-5 lg:col-start-auto lg:pl-1 space-y-1.5 order-3 lg:order-none">
          <p className="text-xs sm:text-sm font-medium text-[var(--swiss-ink)] leading-relaxed">
            {summaryText}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {project.metricBadge && (
              <span
                className="inline-block text-[10px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5 bg-[var(--swiss-paper)] border border-[var(--swiss-rule)] text-[var(--swiss-ink)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {project.metricBadge}
              </span>
            )}
            {project.live && (
              <span
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 bg-[var(--swiss-red)] text-white"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                LIVE
              </span>
            )}
          </div>
        </div>

        {/* Col 4: Right-Aligned Monospace Tech Stack + Expand Indicator */}
        <div
          className="col-span-12 sm:col-span-3 lg:col-span-2 flex items-center justify-between sm:justify-end gap-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--swiss-muted)] order-4 sm:order-2 lg:order-none"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span className="truncate max-w-[200px] sm:max-w-[140px] lg:max-w-none text-left sm:text-right">
            {stackLabel}
          </span>
          <span className="inline-flex w-6 h-6 border-[1.5px] border-[var(--swiss-ink)] text-[var(--swiss-ink)] items-center justify-center text-xs font-bold leading-none group-hover:bg-[var(--swiss-ink)] group-hover:text-[var(--swiss-paper)] transition-colors shrink-0">
            {isOpen ? '−' : '+'}
          </span>
        </div>
      </button>

      {/* Editorial Swiss Case-Study Drawer */}
      <div className={`case-study-drawer ${isOpen ? 'is-open' : ''}`}>
        <div className="case-study-inner">
          <div className="pb-8 pt-5 px-3 sm:px-6 bg-[var(--swiss-card)] border-t border-dashed border-[var(--swiss-rule)] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Column 1: 01 / PROBLEM */}
            <div className="space-y-2">
              <div
                className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--swiss-red)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                01 / PROBLEM
              </div>
              <p className="text-xs sm:text-[13px] text-[var(--swiss-ink)] leading-[1.65]">
                {project.problem || project.impact}
              </p>
            </div>

            {/* Column 2: 02 / ARCHITECTURE */}
            <div className="space-y-2 md:border-l md:border-[var(--swiss-rule)] md:pl-6">
              <div
                className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                02 / ARCHITECTURE
              </div>
              <p className="text-xs sm:text-[13px] text-[var(--swiss-muted)] leading-[1.65]">
                {project.architecture || project.description}
              </p>
            </div>

            {/* Column 3: 03 / BENCHMARKS & LINKS */}
            <div className="space-y-3.5 md:border-l md:border-[var(--swiss-rule)] md:pl-6">
              <div
                className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                03 / BENCHMARKS &amp; LINKS
              </div>

              <div
                className="text-[11px] font-medium text-[var(--swiss-ink)] leading-relaxed bg-[var(--swiss-paper)] p-3 border-l-[3px] border-[var(--swiss-red)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {project.metrics}
              </div>

              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold uppercase px-2.5 py-0.5 border border-[var(--swiss-ink)] rounded-full"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-1 flex flex-wrap gap-2.5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[var(--swiss-ink)] text-[var(--swiss-paper)] text-[10px] font-bold uppercase tracking-[0.07em] px-4 py-2 hover:bg-[var(--swiss-red)] hover:text-white transition-colors"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    SOURCE CODE &#8599;
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-[1.5px] border-[var(--swiss-ink)] text-[var(--swiss-ink)] text-[10px] font-bold uppercase tracking-[0.07em] px-4 py-2 hover:bg-[var(--swiss-ink)] hover:text-[var(--swiss-paper)] transition-colors"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    LIVE DEMO &#8599;
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
