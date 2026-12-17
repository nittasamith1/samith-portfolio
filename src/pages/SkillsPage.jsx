import SectionHeader from '../components/common/SectionHeader';
import {
  primaryLanguageHighlight,
  supportingLanguages,
  skillCategories,
} from '../data/skills';

export default function SkillsPage() {
  return (
    <div className="swiss-container py-10 sm:py-14 space-y-12">
      <SectionHeader
        tag="(03) TECHNICAL INVENTORY"
        title="STACK &"
        highlight="DISCIPLINES"
        subtitle="Nine core engineering domains with Python at the center—bridging applied machine learning, concurrency-safe backends, and web interfaces."
      />

      {/* Primary Language Spotlight */}
      <section className="swiss-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--swiss-rule)] mb-5">
          <span
            className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--swiss-red)]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            00 / PRIMARY LANGUAGE &amp; CORE IDENTITY
          </span>
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 bg-[var(--swiss-ink)] text-[var(--swiss-paper)]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            PRIMARY STACK
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight">
              {primaryLanguageHighlight.name}
            </h2>
            <p className="text-sm text-[var(--swiss-muted)] mt-2 leading-relaxed">
              {primaryLanguageHighlight.description}
            </p>
          </div>
          <div className="md:col-span-7 flex flex-wrap gap-2">
            {primaryLanguageHighlight.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold uppercase px-3.5 py-1.5 border-[1.5px] border-[var(--swiss-ink)] rounded-full"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting Languages */}
      <section>
        <div
          className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)] pb-3 border-b-[1.5px] border-[var(--swiss-ink)] mb-5"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          SUPPORTING LANGUAGES
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {supportingLanguages.map((lang, idx) => (
            <div key={lang.name} className="swiss-card-thin p-5 flex flex-col justify-between gap-3">
              <div>
                <div
                  className="text-[10px] font-bold text-[var(--swiss-red)] mb-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  0{idx + 1}
                </div>
                <h3 className="font-display text-xl uppercase">{lang.name}</h3>
              </div>
              <p className="text-xs text-[var(--swiss-muted)] leading-relaxed">{lang.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9 Engineering Disciplines */}
      <section>
        <div
          className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)] pb-3 border-b-[1.5px] border-[var(--swiss-ink)] mb-6"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          CORE ENGINEERING DISCIPLINES
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillCategories.map((cat, idx) => (
            <article key={cat.id} className="swiss-card-thin p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {String(idx + 1).padStart(2, '0')} / CATEGORY {cat.categoryCode}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl uppercase tracking-tight">
                  {cat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--swiss-muted)] mt-1.5 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--swiss-rule)]">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-medium px-2.5 py-1 bg-[var(--swiss-paper)] border border-[var(--swiss-rule)] text-[var(--swiss-ink)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
