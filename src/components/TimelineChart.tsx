import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TimelinePoint } from "../types";

interface TimelineChartProps {
  timeline: TimelinePoint[];
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export function TimelineChart({ timeline }: TimelineChartProps) {
  if (!timeline.length) {
    return (
      <div className="panel">
        <p>No commits detected for this time window.</p>
      </div>
    );
  }

  const commitsMovingAverage = computeMovingAverage(
    timeline.map((point) => point.commits),
    7
  );

  const commitChartData = timeline.map((point, index) => ({
    date: dateFormatter.format(new Date(point.date)),
    commits: point.commits,
    movingAverage: commitsMovingAverage[index],
  }));

  const churnChartData = timeline.map((point) => ({
    date: dateFormatter.format(new Date(point.date)),
    additions: point.additions,
    deletions: Math.abs(point.deletions),
  }));

  return (
    <div className="panel timeline-panel">
      <div className="panel__header">
        <div>
          <h3>Activity timeline</h3>
          <p>Daily commits with 7-day average plus additions/deletions.</p>
        </div>
      </div>
      <div className="timeline-charts">
        <div className="timeline-chart timeline-chart--commits">
          <h4>Commits / day</h4>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={commitChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" tick={{ fill: "#94a3b8" }} />
              <YAxis allowDecimals={false} tick={{ fill: "#94a3b8" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b" }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="commits"
                name="Commits"
                stroke="var(--color-accent)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="movingAverage"
                name="7-day avg"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="timeline-chart timeline-chart--churn">
          <h4>Additions / deletions</h4>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={churnChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" tick={{ fill: "#94a3b8" }} />
              <YAxis tick={{ fill: "#94a3b8" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b" }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="additions"
                name="Additions"
                fill="rgba(59, 130, 246, 0.25)"
                stroke="rgb(59, 130, 246)"
                strokeWidth={2}
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="deletions"
                name="Deletions"
                fill="rgba(248, 113, 113, 0.2)"
                stroke="rgb(248, 113, 113)"
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function computeMovingAverage(values: number[], windowSize: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < values.length; i += 1) {
    const start = Math.max(0, i - windowSize + 1);
    const windowValues = values.slice(start, i + 1);
    const sum = windowValues.reduce((acc, value) => acc + value, 0);
    result.push(Number((sum / windowValues.length).toFixed(2)));
  }
  return result;
}
