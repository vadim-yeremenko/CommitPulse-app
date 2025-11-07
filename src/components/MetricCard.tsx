interface MetricCardProps {
  label: string;
  value: string;
  trendLabel?: string;
  accent?: "default" | "success" | "warning";
}

export function MetricCard({
  label,
  value,
  trendLabel,
  accent = "default",
}: MetricCardProps) {
  return (
    <div className={`metric-card metric-card--${accent}`}>
      <p className="metric-card__label">{label}</p>
      <p className="metric-card__value">{value}</p>
      {trendLabel ? <p className="metric-card__trend">{trendLabel}</p> : null}
    </div>
  );
}
