export const formatNumber = (value: number, maximumFractionDigits = 0): string =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits,
  }).format(value);

export const formatPercent = (value: number): string =>
  `${(value * 100).toFixed(0)}%`;

export const formatScore = (value: number): string => `${value.toFixed(0)}/100`;

export const formatDate = (value: string): string =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(value));

export const formatCommitMessage = (message: string): string =>
  message.split("\n")[0]?.trim() ?? "";

export const formatDurationHours = (hours?: number | null, fractionDigits = 1): string => {
  if (hours === undefined || hours === null || Number.isNaN(hours)) {
    return "--";
  }

  if (hours < 24) {
    return `${hours.toFixed(fractionDigits)} h`;
  }

  const days = hours / 24;
  return `${days.toFixed(fractionDigits)} d`;
};
