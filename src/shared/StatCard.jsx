function StatCard({ label, value, diff }) {
  return (
    <article className="card stat-card">
      <p className="stat-card__label">{label}</p>
      <div className="stat-card__row">
        <span className="stat-card__value">{value}</span>
        <span className="stat-card__diff">{diff}</span>
      </div>
    </article>
  );
}

export default StatCard;
