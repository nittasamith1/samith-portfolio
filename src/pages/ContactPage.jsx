import SectionHeader from '../components/common/SectionHeader';
import SwissContactBlock from '../components/common/SwissContactBlock';
import { profile } from '../data/profile';

export default function ContactPage() {
  return (
    <div className="swiss-container py-10 sm:py-14 space-y-10">
      <SectionHeader
        tag="(04) DIRECT CONTACT"
        title="OPEN TO"
        highlight="OPPORTUNITIES"
        subtitle="Available for AI/ML Engineering and Backend Software Engineering internships."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-6 swiss-card p-6 space-y-4">
          <div
            className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--swiss-red)]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            OPPORTUNITY PROFILE
          </div>
          <dl className="space-y-3 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="text-[var(--swiss-muted)] uppercase shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>STATUS</dt>
              <dd className="font-bold text-[var(--swiss-red)] sm:text-right">{profile.status}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="text-[var(--swiss-muted)] uppercase shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>TARGET ROLES</dt>
              <dd className="font-bold sm:text-right">{profile.seekingRoles}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="text-[var(--swiss-muted)] uppercase shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>WORK MODE</dt>
              <dd className="font-bold sm:text-right">Remote / Hybrid / On-Site</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-[var(--swiss-rule)] pb-2.5">
              <dt className="text-[var(--swiss-muted)] uppercase shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>PHONE</dt>
              <dd className="font-bold sm:text-right">{profile.phone}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
              <dt className="text-[var(--swiss-muted)] uppercase shrink-0" style={{ fontFamily: 'var(--font-mono)' }}>RESPONSE</dt>
              <dd className="font-bold sm:text-right">Within 24 Hours</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 swiss-card-thin p-6 space-y-4 flex flex-col justify-between">
          <div>
            <div
              className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--swiss-ink)] mb-3"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              DIRECT PROFILES
            </div>
            <p className="text-sm text-[var(--swiss-muted)] leading-relaxed">
              Reach out directly via email or inspect codebases, live deployments, and algorithmic submissions across GitHub, LinkedIn, and LeetCode.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href={`mailto:${profile.email}`} className="swiss-btn-primary">
              EMAIL DIRECTLY &#8599;
            </a>
            <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="swiss-btn-outline">
              GITHUB &#8599;
            </a>
            <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="swiss-btn-outline">
              LINKEDIN &#8599;
            </a>
          </div>
        </div>
      </div>

      <SwissContactBlock sectionLabel="DIRECT ACTION" />
    </div>
  );
}
