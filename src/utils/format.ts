/** ₹ formatting in the Indian lakh/crore convention. */
export function formatLakh(value: number): string {
  if (value >= 1_00_00_000) return `₹${trim(value / 1_00_00_000)} Cr`;
  if (value >= 1_00_000) return `₹${trim(value / 1_00_000)} L`;
  return `₹${(Math.round(value / 1000) * 1000).toLocaleString('en-IN')}`;
}

export function formatRupees(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

const trim = (n: number) => (Math.round(n * 100) / 100).toFixed(2).replace(/\.?0+$/, '');

export function formatRange(min: number, max: number) {
  return `${formatLakh(min)} – ${formatLakh(max)}`;
}
