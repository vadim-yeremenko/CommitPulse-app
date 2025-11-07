import { useEffect, useState } from "react";
import "./App.css";
import { DeveloperTable } from "./components/DeveloperTable";
import { FiltersPanel } from "./components/FiltersPanel";
import { FlowMetricsPanel } from "./components/FlowMetricsPanel";
import { MetricCard } from "./components/MetricCard";
import { QualityAlerts } from "./components/QualityAlerts";
import { ScoreExplainer } from "./components/ScoreExplainer";
import { TimelineChart } from "./components/TimelineChart";
import type { DashboardFilters, MetricsResponse } from "./types";
import { formatNumber, formatScore } from "./utils/format";

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ??
  "http://localhost:4000";

const today = new Date();
const defaultSince = new Date(today.getTime() - 13 * 24 * 60 * 60 * 1000);

const DEFAULT_FILTERS: DashboardFilters = {
  owner: "vercel",
  repo: "next.js",
  branch: "",
  since: formatInputDate(defaultSince),
  until: formatInputDate(today),
  maxCommits: 400,
  maxPulls: 120,
};

function formatInputDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

async function fetchMetrics(filters: DashboardFilters): Promise<MetricsResponse> {
  const params = new URLSearchParams({
    owner: filters.owner.trim(),
    repo: filters.repo.trim(),
    since: `${filters.since}T00:00:00.000Z`,
    until: `${filters.until}T23:59:59.000Z`,
    maxCommits: filters.maxCommits.toString(),
    maxPulls: filters.maxPulls.toString(),
  });

  if (filters.branch.trim()) {
    params.set("branch", filters.branch.trim());
  }

  const response = await fetch(`${API_BASE_URL}/api/metrics?${params.toString()}`);
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message ?? "Unable to load repository metrics.");
  }

  return (await response.json()) as MetricsResponse;
}

function App() {
  const [filters, setFilters] = useState<DashboardFilters>(DEFAULT_FILTERS);
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const runAnalysis = async (activeFilters: DashboardFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMetrics(activeFilters);
      setMetrics(data);
      setLastUpdated(new Date().toISOString());
    } catch (err) {
      setMetrics(null);
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void runAnalysis(DEFAULT_FILTERS);
  }, []);

  const handleAnalyze = () => {
    void runAnalysis(filters);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>GitHub Quality Monitor</h1>
        <p>
          Compare developer productivity and commit quality across any repository. Plug in a repo and
          get actionable insights in seconds.
        </p>
      </header>

      <FiltersPanel
        filters={filters}
        onChange={(changes) => setFilters((prev) => ({ ...prev, ...changes }))}
        onSubmit={handleAnalyze}
        loading={loading}
      />

      {error ? (
        <div className="panel">
          <strong>Something went wrong.</strong>
          <p>{error}</p>
        </div>
      ) : null}

      {loading ? (
        <div className="panel">
          <p>Analyzing repository data…</p>
        </div>
      ) : null}

      {metrics ? (
        <>
          <section className="panel">
            <p>
              <strong>
                {metrics.metadata.owner}/{metrics.metadata.repo}
              </strong>{" "}
              · {metrics.metadata.commitsAnalyzed} commits
              {metrics.flow ? ` · ${metrics.flow.totalPullRequests} PRs` : ""} · window{" "}
              {metrics.metadata.since.slice(0, 10)} → {metrics.metadata.until.slice(0, 10)}
            </p>
            {lastUpdated ? (
              <p className="developer-meta">Last updated {new Date(lastUpdated).toLocaleString()}</p>
            ) : null}
          </section>

          <section className="summary-grid">
            <MetricCard
              label="Total commits"
              value={formatNumber(metrics.summary.totalCommits)}
              trendLabel={`${metrics.summary.totalDevelopers} active developers`}
            />
            <MetricCard
              label="Code churn"
              value={`${formatNumber(metrics.summary.totalAdditions)} / ${formatNumber(
                metrics.summary.totalDeletions
              )}`}
              trendLabel="Additions / deletions"
              accent="warning"
            />
            <MetricCard
              label="Avg productivity"
              value={formatScore(metrics.summary.averageProductivityScore)}
              accent="default"
            />
            <MetricCard
              label="Avg quality"
              value={formatScore(metrics.summary.averageQualityScore)}
              accent="success"
            />
          </section>

          <ScoreExplainer scoring={metrics.scoring} />

          <FlowMetricsPanel flow={metrics.flow} />

          <section className="panels-grid">
            <TimelineChart timeline={metrics.timeline} />
            <QualityAlerts developers={metrics.developers} />
          </section>

          <DeveloperTable developers={metrics.developers} />
        </>
      ) : !loading ? (
        <div className="panel">
          <p>Choose a repository and run the analysis to see commit quality insights.</p>
        </div>
      ) : null}
    </div>
  );
}

export default App;
