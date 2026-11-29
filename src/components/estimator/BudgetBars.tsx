import { motion } from 'framer-motion';
import type { EstimateResult } from '../../utils/estimator';
import { formatLakh } from '../../utils/format';

/**
 * Budget distribution as a sorted horizontal bar list: one hue (magnitude, single
 * series), direct labels on every row, values in text ink — never coloured text.
 * Hover/focus reveals the min–max range for the row.
 */
export function BudgetBars({ result }: { result: EstimateResult }) {
  const rows = [...result.distribution].sort((a, b) => b.share - a.share);
  const top = rows[0]?.share || 1;
  const lineById = Object.fromEntries(result.lines.map((l) => [l.id, l]));
  return (
    <figure className="m-0">
      <figcaption className="mb-5 flex items-baseline justify-between">
        <span className="text-[15px] font-semibold">Where your budget goes</span>
        <span className="font-mono text-label uppercase text-muted">Share of midpoint</span>
      </figcaption>
      <ul className="space-y-3.5">
        {rows.map((r, i) => {
          const line = lineById[r.id];
          return (
            <li key={r.id} tabIndex={0} className="group rounded-[3px] outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <div className="flex items-baseline justify-between gap-4 text-[14px]">
                <span className="truncate font-medium">{r.label}</span>
                <span className="shrink-0 tabular-nums text-muted">
                  <span className="mr-2 hidden text-[12.5px] group-hover:inline group-focus-visible:inline">{formatLakh(line.min)}–{formatLakh(line.max)}</span>
                  <span className="font-semibold text-ink">{Math.round(r.share * 100)}%</span>
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-sand">
                <motion.div
                  className="h-full rounded-full bg-accent group-hover:bg-accent-ink"
                  initial={{ width: 0 }}
                  animate={{ width: `${(r.share / top) * 100}%` }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
