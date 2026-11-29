import { cn } from '../../utils/cn';

/**
 * Signature element: an architect's dimension line — a hairline with end ticks and a
 * mono label set into it, as on a measured interior drawing.
 */
export function DimensionRule({ label, className, vertical, tone = 'ink' }: { label: string; className?: string; vertical?: boolean; tone?: 'ink' | 'light' }) {
  const color = tone === 'light' ? 'border-canvas/70 text-canvas' : 'border-ink/60 text-ink';
  if (vertical) {
    return (
      <div aria-hidden className={cn('flex h-full flex-col items-center', className)}>
        <span className={cn('w-3 border-t', color)} />
        <span className={cn('flex-1 border-l', color)} />
        <span className={cn('py-3 font-mono text-label uppercase [writing-mode:vertical-rl]', color.split(' ')[1])}>{label}</span>
        <span className={cn('flex-1 border-l', color)} />
        <span className={cn('w-3 border-t', color)} />
      </div>
    );
  }
  return (
    <div aria-hidden className={cn('flex w-full items-center', className)}>
      <span className={cn('h-3 border-l', color)} />
      <span className={cn('flex-1 border-t', color)} />
      <span className={cn('px-3 font-mono text-label uppercase', color.split(' ')[1])}>{label}</span>
      <span className={cn('flex-1 border-t', color)} />
      <span className={cn('h-3 border-l', color)} />
    </div>
  );
}
