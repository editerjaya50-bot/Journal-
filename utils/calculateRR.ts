export function calculateRR(reward: number, risk: number): number {
  if (risk === 0) return 0;
  return reward / risk;
}

export function winRate(wins: number, total: number): number {
  if (total === 0) return 0;
  return (wins / total) * 100;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

export function pnlColor(pnl: number): string {
  if (pnl > 0) return 'text-success';
  if (pnl < 0) return 'text-destructive';
  return 'text-muted-foreground';
}

export function signedCurrency(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${formatCurrency(Math.abs(value))}`;
}
