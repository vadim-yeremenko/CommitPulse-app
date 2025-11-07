import type { FlowSummary } from "../types";
import { formatDurationHours, formatNumber, formatPercent } from "../utils/format";

interface FlowMetricsPanelProps {
  flow?: FlowSummary | null;
}

export function FlowMetricsPanel({ flow }: FlowMetricsPanelProps) {
  if (!flow) {
    return (
      <div className="panel">
        <div className="panel__header">
          <div>
            <h3>Flow health</h3>
            <p>No merged pull requests detected for this window.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel flow-panel">
      <div className="panel__header">
        <div>
          <h3>Flow health</h3>
          <p>Cycle time, review coverage, and batch size of merged PRs.</p>
        </div>
        <span className="flow-panel__total">{flow.totalPullRequests} PRs analyzed</span>
      </div>
      <div className="flow-metrics-grid">
        <FlowMetric label="Cycle p50" value={formatDurationHours(flow.medianCycleTimeHours)} />
        <FlowMetric label="Cycle p90" value={formatDurationHours(flow.p90CycleTimeHours)} />
        <FlowMetric label="Review latency p50" value={formatDurationHours(flow.medianReviewLatencyHours)} />
        <FlowMetric label="Review coverage" value={formatPercent(flow.reviewCoverage)} />
        <FlowMetric
          label="Batch size p50"
          value={
            flow.medianBatchSize !== null
              ? `${formatNumber(flow.medianBatchSize)} LOC`
              : "--"
          }
        />
        <FlowMetric label="Large PR ratio" value={formatPercent(flow.largePrRatio)} />
      </div>

      {flow.reviewerLoad.length ? (
        <div className="reviewer-load">
          <h4>Reviewer load</h4>
          <ul>
            {flow.reviewerLoad.map((entry) => (
              <li key={entry.reviewer}>
                <span>{entry.reviewer || "unknown"}</span>
                <strong>{entry.reviews}</strong>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function FlowMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flow-metric-card">
      <p>{label}</p>
      <strong>{value}</strong>
    </div>
  );
}
