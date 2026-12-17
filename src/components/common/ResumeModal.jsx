import { useEffect } from 'react';
import { profile } from '../../data/profile';
import { featuredProjects } from '../../data/projects';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="resume-printable"
        role="dialog"
        aria-modal="true"
        aria-label={`${profile.fullName} Executive Resume`}
        className="bg-[var(--swiss-card)] text-[var(--swiss-ink)] border-2 border-[var(--swiss-ink)] w-full max-w-3xl my-2 sm:my-auto shadow-2xl swiss-page-enter"
      >
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-[var(--swiss-ink)] text-[var(--swiss-paper)] flex items-center justify-between no-print">
          <span
            className="text-[11px] font-bold uppercase tracking-[0.08em]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            CURRICULUM VITAE // SWISS EXECUTIVE SUMMARY
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-[var(--swiss-red)] text-white text-[10px] font-bold uppercase tracking-[0.07em] px-3.5 py-1.5 hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              PRINT / SAVE PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-current/40 text-xs px-2.5 py-1 hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
              aria-label="Close Resume Modal"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-[1.5px] border-[var(--swiss-ink)]">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight">
                SAMITH NITTA
              </h2>
              <p className="text-sm font-semibold text-[var(--swiss-muted)] mt-1">
                {profile.tagline}
              </p>
            </div>
            <div
              className="text-[11px] text-left sm:text-right space-y-0.5"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <div className="font-bold uppercase">{profile.email} &bull; {profile.phone}</div>
              <div>{profile.social.githubDisplay}</div>
              <div>{profile.social.linkedinDisplay}</div>
              <div>{profile.social.leetcodeDisplay}</div>
            </div>
          </div>

          {/* Education */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-5 border-b border-[var(--swiss-rule)]">
            <div
              className="sm:col-span-3 text-[11px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              EDUCATION
            </div>
            <div className="sm:col-span-9 space-y-1.5 text-xs sm:text-sm">
              <div className="flex flex-wrap justify-between gap-2 font-bold">
                <span>ADITYA UNIVERSITY — B.TECH CSE (AI &amp; ML)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }} className="text-xs">2024 – 2028</span>
              </div>
              <div className="text-xs text-[var(--swiss-muted)]" style={{ fontFamily: 'var(--font-mono)' }}>
                Cumulative GPA: {profile.cgpa} &bull; DSA, Complexity Analysis, OOD, OS, DBMS, Computer Networks, ML, DL, NLP
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-5 border-b border-[var(--swiss-rule)]">
            <div
              className="sm:col-span-3 text-[11px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              EXPERIENCE
            </div>
            <div className="sm:col-span-9 space-y-1.5">
              {profile.experience.map((exp) => (
                <div key={exp.company} className="space-y-1">
                  <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm font-bold">
                    <span>{exp.company.toUpperCase()} — {exp.role}</span>
                    <span style={{ fontFamily: 'var(--font-mono)' }} className="text-xs text-[var(--swiss-muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Top 3 Resume Projects */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-5 border-b border-[var(--swiss-rule)]">
            <div
              className="sm:col-span-3 text-[11px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              ENGINEERING WORK
            </div>
            <div className="sm:col-span-9 space-y-4">
              {featuredProjects.slice(0, 3).map((p) => (
                <div key={p.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-bold text-xs sm:text-sm uppercase">
                      {p.index}. {p.shortTitle}
                    </span>
                    <span
                      className="text-[10px] font-semibold uppercase text-[var(--swiss-muted)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {p.stackLabel}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed">{p.summary} — {p.architecture}</p>
                  <div
                    className="text-[10px] font-semibold text-[var(--swiss-red)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {p.metrics}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Stack & Honors */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-5 border-b border-[var(--swiss-rule)]">
            <div
              className="sm:col-span-3 text-[11px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              TECHNICAL STACK
            </div>
            <div className="sm:col-span-9 space-y-1 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-mono)' }}>
              <div><strong>Languages:</strong> Python &bull; Java &bull; C++ &bull; C</div>
              <div><strong>Frontend:</strong> HTML &bull; CSS &bull; React &bull; JavaScript</div>
              <div><strong>Backend &amp; AI/ML:</strong> FastAPI &bull; Django REST &bull; PyTorch &bull; XGBoost &bull; Scikit-learn &bull; LangGraph &bull; pgvector RAG &bull; SHAP &bull; Grad-CAM</div>
              <div><strong>Storage &amp; Testing:</strong> PostgreSQL &bull; MySQL &bull; MongoDB &bull; Firestore &bull; Redis &bull; SQL &bull; Docker &bull; Pytest</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div
              className="sm:col-span-3 text-[11px] font-bold uppercase tracking-[0.07em] text-[var(--swiss-red)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              HONORS &amp; CERTS
            </div>
            <div className="sm:col-span-9 text-xs space-y-1">
              {profile.achievements.map((ach, idx) => (
                <div key={idx}>&bull; {ach}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
