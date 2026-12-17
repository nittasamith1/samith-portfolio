import SectionHeader from '../components/common/SectionHeader';
import { profile } from '../data/profile';
import { engineeringMindset } from '../data/careerGoals';
import { timelineEvents } from '../data/timeline';

export default function AboutPage() {
  return (
    <div className="swiss-container py-10 sm:py-14 space-y-12">
      <SectionHeader
        tag="(01) ABOUT & JOURNEY"
        title="ENGINEERING"
        highlight="IDENTITY"
        subtitle="Bridging theoretical machine learning, algorithmic rigor, and fault-tolerant Python backend engineering."
      />

      {/* Main Narrative + Profile Spec Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight">
            {profile.aboutThesis}
          </h2>

          <p className="text-sm sm:text-[15px] text-[var(--swiss-muted)] leading-[1.72]">
            I&apos;m <strong className="text-[var(--swiss-ink)]">{profile.fullName}</strong>, a third-year
            Computer Science (Artificial Intelligence &amp; Machine Learning) undergraduate at{' '}
            <strong className="text-[var(--swiss-ink)]">{profile.college}</strong> maintaining a{' '}
            <strong className="text-[var(--swiss-red)]">{profile.cgpa} CGPA</strong>, and former{' '}
            <strong className="text-[var(--swiss-ink)]">Software Development &amp; AI Intern at Eduexpose</strong>.
          </p>

          <p className="text-sm sm:text-[15px] text-[var(--swiss-muted)] leading-[1.72]">
            {profile.aboutSummary}
          </p>

          <p className="text-sm sm:text-[15px] text-[var(--swiss-muted)] leading-[1.72]">
            Alongside AI and backend systems, I practice algorithmic problem-solving consistently—with{' '}
            <strong className="text-[var(--swiss-ink)]">295+ problems solved on LeetCode</strong> (80-day best streak)
            and <strong className="text-[var(--swiss-ink)]">5-star HackerRank badges</strong> in Python, SQL, and
            Problem Solving—grounded in Data Structures, Algorithms, Operating Systems, DBMS, and Computer Networks.
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-[1.5px] border-[var(--swiss-ink)] bg-[var(--swiss-rule)] gap-px">
            {profile.stats.map((s) => (
              <div key={s.label} className="p-4 bg-[var(--swiss-card)]">
                <div className="font-display text-2xl text-[var(--swiss-ink)] tabular-nums">
                  {s.number}
                  <span className="text-[var(--swiss-red)]">{s.suffix}</span>
                </div>
                <div
                  className="text-[10px] uppercase tracking-[0.06em] text-[var(--swiss-muted)] mt-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Profile Card */}
        <aside className="lg:col-span-5 swiss-card p-6 space-y-5">
          <div className="flex items-center gap-4 pb-5 border-b border-[var(--swiss-rule)]">
            <img
              src={profile.avatar}
              alt={profile.fullName}
              className="w-16 h-16 object-cover border-[1.5px] border-[var(--swiss-ink)] grayscale hover:grayscale-0 transition-all"
            />
            <div>
              <h3 className="font-display text-xl uppercase">{profile.fullName}</h3>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--swiss-red)] mt-0.5"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                AI &amp; BACKEND SOFTWARE ENGINEER
              </p>
            </div>
          </div>

          <dl className="space-y-3 text-xs">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="font-semibold uppercase text-[var(--swiss-muted)] shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>
                DEGREE
              </dt>
              <dd className="font-bold sm:text-right">{profile.degreeFull}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="font-semibold uppercase text-[var(--swiss-muted)] shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>
                UNIVERSITY
              </dt>
              <dd className="font-bold sm:text-right">{profile.college} (2024–{profile.expectedGraduation})</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="font-semibold uppercase text-[var(--swiss-muted)] shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>
                LANGUAGES
              </dt>
              <dd className="font-bold sm:text-right">{profile.programmingLanguages.join(', ')}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="font-semibold uppercase text-[var(--swiss-muted)] shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>
                FRONTEND
              </dt>
              <dd className="font-bold sm:text-right">{profile.frontendSkills.join(', ')}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="font-semibold uppercase text-[var(--swiss-muted)] shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>
                BACKEND
              </dt>
              <dd className="font-bold sm:text-right">{profile.primaryBackendFramework}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
              <dt className="font-semibold uppercase text-[var(--swiss-muted)] shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>
                LOCATION
              </dt>
              <dd className="font-bold sm:text-right">{profile.location}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Achievements & Certifications */}
      <section>
        <div
          className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)] pb-3 border-b-[1.5px] border-[var(--swiss-ink)] mb-5"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          ACHIEVEMENTS &amp; CERTIFICATIONS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {profile.achievements.map((ach, idx) => (
            <div key={idx} className="swiss-card-thin p-5 space-y-2">
              <div
                className="text-[10px] font-bold text-[var(--swiss-red)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                0{idx + 1}
              </div>
              <p className="text-xs sm:text-sm text-[var(--swiss-ink)] leading-relaxed">{ach}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Timeline */}
      <section>
        <div
          className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)] pb-3 border-b-[1.5px] border-[var(--swiss-ink)] mb-4"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          EXPERIENCE &amp; ENGINEERING TIMELINE
        </div>
        <div className="divide-y divide-[var(--swiss-rule)]">
          {timelineEvents.map((event) => (
            <div key={event.title} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div
                className="md:col-span-3 text-xs font-bold uppercase tracking-[0.06em] text-[var(--swiss-red)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {event.period}
              </div>
              <div className="md:col-span-9 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg uppercase">{event.title}</h3>
                  <span
                    className="text-[10px] font-semibold uppercase px-2.5 py-0.5 border border-[var(--swiss-ink)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {event.highlight}
                  </span>
                </div>
                <p className="text-sm text-[var(--swiss-muted)] leading-relaxed">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Mindset */}
      <section>
        <div
          className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)] pb-3 border-b-[1.5px] border-[var(--swiss-ink)] mb-6"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          ENGINEERING PRINCIPLES
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {engineeringMindset.map((item, idx) => (
            <div key={item.title} className="swiss-card-thin p-5 space-y-2">
              <div
                className="text-[10px] font-bold text-[var(--swiss-red)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                0{idx + 1}
              </div>
              <h3 className="font-display text-base uppercase">{item.title}</h3>
              <p className="text-xs text-[var(--swiss-muted)] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
