import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="swiss-container py-24 text-center space-y-6">
      <div
        className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--swiss-red)]"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        ERROR // 404
      </div>
      <h1 className="swiss-hero-title text-[var(--swiss-ink)]">
        PAGE <span className="text-[var(--swiss-red)]">NOT FOUND</span>
      </h1>
      <p className="text-sm sm:text-base text-[var(--swiss-muted)] max-w-md mx-auto">
        The route you requested does not exist or has moved.
      </p>
      <div>
        <Link to="/" className="swiss-btn-primary">
          RETURN HOME &rarr;
        </Link>
      </div>
    </div>
  );
}
