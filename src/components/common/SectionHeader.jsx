export default function SectionHeader({ tag, title, highlight, subtitle }) {
  return (
    <header className="section-header">
      {tag && <span className="section-tag">{tag}</span>}
      <h2 className="section-title">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
