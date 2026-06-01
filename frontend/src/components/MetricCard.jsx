function MetricCard({ title, value, unit, details, variant = 'primary' }) {
  return (
    <div className={`metric-card metric-card--${variant}`}>
      <div className="metric-card__title">{title}</div>
      <div className="metric-card__value">{value} {unit || ''}</div>
      {details ? <div className="metric-card__details">{details}</div> : null}
    </div>
  );
}

export default MetricCard;
