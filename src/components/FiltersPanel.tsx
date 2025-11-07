import type { ChangeEvent, FormEvent } from "react";
import type { DashboardFilters } from "../types";

interface FiltersPanelProps {
  filters: DashboardFilters;
  onChange: (changes: Partial<DashboardFilters>) => void;
  onSubmit: () => void;
  loading: boolean;
}

export function FiltersPanel({ filters, onChange, onSubmit, loading }: FiltersPanelProps) {
  const handleInput =
    (key: keyof DashboardFilters) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      onChange({ [key]: event.target.value } as Partial<DashboardFilters>);
    };

  const handleNumberInput =
    (key: keyof DashboardFilters) => (event: ChangeEvent<HTMLInputElement>) => {
      onChange({ [key]: Number(event.target.value) } as Partial<DashboardFilters>);
    };

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="filters-panel" onSubmit={submitForm}>
      <div className="filters-panel__fields">
        <label>
          <span>Owner</span>
          <input
            type="text"
            value={filters.owner}
            onChange={handleInput("owner")}
            placeholder="github-org"
            required
          />
        </label>

        <label>
          <span>Repository</span>
          <input
            type="text"
            value={filters.repo}
            onChange={handleInput("repo")}
            placeholder="repository-name"
            required
          />
        </label>

        <label>
          <span>Branch (optional)</span>
          <input
            type="text"
            value={filters.branch}
            onChange={handleInput("branch")}
            placeholder="main"
          />
        </label>

        <label>
          <span>Since</span>
          <input type="date" value={filters.since} onChange={handleInput("since")} required />
        </label>

        <label>
          <span>Until</span>
          <input type="date" value={filters.until} onChange={handleInput("until")} required />
        </label>

        <label>
          <span>Max commits</span>
          <input
            type="range"
            min={50}
            max={2000}
            step={50}
            value={filters.maxCommits}
            onChange={handleNumberInput("maxCommits")}
          />
          <small>{filters.maxCommits} commits</small>
        </label>

        <label>
          <span>Max PRs analyzed</span>
          <input
            type="range"
            min={40}
            max={400}
            step={20}
            value={filters.maxPulls}
            onChange={handleNumberInput("maxPulls")}
          />
          <small>{filters.maxPulls} pull requests</small>
        </label>
      </div>

      <div className="filters-panel__actions">
        <button type="submit" disabled={loading}>
          {loading ? "Analyzing…" : "Analyze repository"}
        </button>
      </div>
    </form>
  );
}
