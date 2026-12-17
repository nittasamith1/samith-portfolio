export default function SectionHeader({ tag, title, highlight, subtitle }) {
  return (
    <div className="pb-8 sm:pb-10 border-b-[1.5px] border-[var(--swiss-ink)] mb-8 sm:mb-10">
      {tag && (
        <div
          className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[var(--swiss-red)] mb-3"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {tag}
        </div>
      )}
      <h1 className="swiss-page-title text-[var(--swiss-ink)]">
        {title}{' '}
        {highlight && <span className="text-[var(--swiss-red)]">{highlight}</span>}
      </h1>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[var(--swiss-muted)] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
