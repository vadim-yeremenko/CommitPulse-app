export interface CommitQualityCounts {
  hasIssueReference: number;
  isRevert: number;
  isWip: number;
  isChore: number;
  isHotfix: number;
  isDescriptive: number;
  isShort: number;
}

export interface DeveloperMetrics {
  login: string;
  name: string;
  avatarUrl?: string;
  profileUrl?: string;
  commits: number;
  totalAdditions: number;
  totalDeletions: number;
  totalChanges: number;
  avgChanges: number;
  avgMessageLength: number;
  qualityScore: number;
  productivityScore: number;
  riskyCommitRatio: number;
  messageQuality: number;
  qualityFlags: CommitQualityCounts;
  lastCommitDate: string;
  pullRequestCount: number;
  medianCycleTimeHours?: number | null;
  medianReviewLatencyHours?: number | null;
  medianBatchSize?: number | null;
  recentCommits: Array<{
    sha: string;
    message: string;
    date: string;
    totalChanges: number;
    url: string;
  }>;
}

export interface MetricsSummary {
  totalDevelopers: number;
  totalCommits: number;
  totalAdditions: number;
  totalDeletions: number;
  averageQualityScore: number;
  averageProductivityScore: number;
  topPerformers: DeveloperMetrics[];
}

export interface TimelinePoint {
  date: string;
  commits: number;
  additions: number;
  deletions: number;
}

export interface ReviewerLoad {
  reviewer: string;
  reviews: number;
}

export interface FlowSummary {
  totalPullRequests: number;
  medianCycleTimeHours: number | null;
  p90CycleTimeHours: number | null;
  medianReviewLatencyHours: number | null;
  reviewCoverage: number;
  medianBatchSize: number | null;
  largePrRatio: number;
  stalePrRatio: number;
  reviewerLoad: ReviewerLoad[];
}

export interface ScoringBreakdownItem {
  label: string;
  weight: number;
  positive: boolean;
  description: string;
}

export interface ScoringSchema {
  productivity: ScoringBreakdownItem[];
  quality: ScoringBreakdownItem[];
}

export interface MetricsResponse {
  metadata: {
    owner: string;
    repo: string;
    branch?: string;
    since: string;
    until: string;
    generatedAt: string;
    commitsAnalyzed: number;
    windowInDays: number;
  };
  summary: MetricsSummary;
  developers: DeveloperMetrics[];
  timeline: TimelinePoint[];
  flow?: FlowSummary | null;
  scoring: ScoringSchema;
}

export interface DashboardFilters {
  owner: string;
  repo: string;
  branch: string;
  since: string;
  until: string;
  maxCommits: number;
  maxPulls: number;
}
