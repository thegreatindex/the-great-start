export const formatNumber = (value: number, maximumFractionDigits = 0) =>
  new Intl.NumberFormat('en', { maximumFractionDigits }).format(value);

export const formatPercent = (value: number) => `${Math.round(value)}%`;

export const formatWeight = (value: number) => `${value.toFixed(1)} kg`;

export const formatVolume = (value: number) => `${formatNumber(value)} kg`;

export const formatCalories = (value: number) => `${formatNumber(value)} kcal`;
