import type { DeveloperMetrics } from "../types";
import { formatPercent } from "../utils/format";

interface QualityAlertsProps {
  developers: DeveloperMetrics[];
}

export function QualityAlerts({ developers }: QualityAlertsProps) {
  const alerts = developers
    .filter(
      (dev) => dev.qualityScore < 70 || dev.riskyCommitRatio > 0.15 || dev.messageQuality < 60
    )
    .slice(0, 4);

  if (!alerts.length) {
    return (
      <div className="panel">
        <div className="panel__header">
          <div>
            <h3>Quality alerts</h3>
            <p>No risk signals detected in this timeframe.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h3>Quality alerts</h3>
          <p>Commits that might need coaching or additional reviews.</p>
        </div>
      </div>
      <ul className="alerts-list">
        {alerts.map((dev) => (
          <li key={dev.login}>
            <p>
              <strong>{dev.name}</strong> · Quality {dev.qualityScore.toFixed(0)} / 100 · Risk{" "}
              {formatPercent(dev.riskyCommitRatio)}
            </p>
            <p className="developer-meta">
              Recent commits with frequent WIP/revert cues or shorter descriptions.
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
