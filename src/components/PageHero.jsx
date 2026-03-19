export default function PageHero({ label, title, subtitle }) {
  return (
    <div className="page-hero">
      <div className="page-hero-content">
        <span className="section-label" style={{ color: 'var(--coir-tan)' }}>{label}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}
