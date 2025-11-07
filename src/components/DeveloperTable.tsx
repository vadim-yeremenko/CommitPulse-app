import type { DeveloperMetrics } from "../types";
import {
  formatNumber,
  formatPercent,
  formatDate,
  formatCommitMessage,
  formatDurationHours,
} from "../utils/format";

interface DeveloperTableProps {
  developers: DeveloperMetrics[];
}

export function DeveloperTable({ developers }: DeveloperTableProps) {
  if (!developers.length) {
    return (
      <div className="panel">
        <p>No developers found for this timeframe.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h3>Developer comparison</h3>
          <p>Productivity, quality, and commit insights per contributor.</p>
        </div>
      </div>

      <div className="developer-table__wrapper">
        <table className="developer-table">
          <thead>
            <tr>
              <th>Developer</th>
              <th>Commits</th>
              <th>PRs</th>
              <th>Changes</th>
              <th>Productivity</th>
              <th>Quality</th>
              <th>Risk</th>
              <th>Recent commit</th>
            </tr>
          </thead>
          <tbody>
            {developers.map((dev) => (
              <tr key={dev.login}>
                <td>
                  <div className="developer-cell">
                    {dev.avatarUrl ? (
                      <img src={dev.avatarUrl} alt={dev.name} className="developer-avatar" />
                    ) : (
                      <div className="developer-avatar developer-avatar--placeholder">
                        {dev.name.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <a
                        href={dev.profileUrl ?? `https://github.com/${dev.login}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {dev.name}
                      </a>
                      <p className="developer-meta">
                        Avg msg length {Math.round(dev.avgMessageLength)} chars · Last commit{" "}
                        {formatDate(dev.lastCommitDate)}
                      </p>
                      <p className="developer-meta">
                        Cycle p50 {formatDurationHours(dev.medianCycleTimeHours)} · Review p50{" "}
                        {formatDurationHours(dev.medianReviewLatencyHours)} · Batch{" "}
                        {dev.medianBatchSize ? `${formatNumber(dev.medianBatchSize)} LOC` : "--"}
                      </p>
                    </div>
                  </div>
                </td>
                <td>
                  <strong>{dev.commits}</strong>
                </td>
                <td>
                  <strong>{dev.pullRequestCount}</strong>
                </td>
                <td>
                  <span>{formatNumber(dev.totalChanges)}</span>
                  <p className="developer-meta">
                    +{formatNumber(dev.totalAdditions)} / -{formatNumber(dev.totalDeletions)}
                  </p>
                </td>
                <td>
                  <ProgressBar value={dev.productivityScore} />
                  <p className="developer-meta">{dev.productivityScore.toFixed(0)}/100</p>
                </td>
                <td>
                  <ProgressBar value={dev.qualityScore} variant="success" />
                  <p className="developer-meta">{dev.qualityScore.toFixed(0)}/100</p>
                </td>
                <td>
                  <RiskBadge ratio={dev.riskyCommitRatio} />
                </td>
                <td>
                  {dev.recentCommits.length ? (
                    <a href={dev.recentCommits[0].url} target="_blank" rel="noreferrer">
                      {formatCommitMessage(dev.recentCommits[0].message)}
                    </a>
                  ) : (
                    <span className="developer-meta">No recent commit</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProgressBar({ value, variant = "default" }: { value: number; variant?: "default" | "success" }) {
  return (
    <div className={`progress-bar progress-bar--${variant}`}>
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

function RiskBadge({ ratio }: { ratio: number }) {
  const level =
    ratio > 0.3 ? "high" : ratio > 0.15 ? "medium" : ratio > 0.05 ? "low" : "minimal";

  return (
    <span className={`risk-badge risk-badge--${level}`}>
      {level === "minimal" ? "clean" : level} · {formatPercent(ratio)}
    </span>
  );
}
