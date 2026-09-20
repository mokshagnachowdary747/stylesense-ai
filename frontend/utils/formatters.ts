export function formatCurrencyINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatPercentage(val: number): string {
  return `${Math.round(val)}%`;
}
