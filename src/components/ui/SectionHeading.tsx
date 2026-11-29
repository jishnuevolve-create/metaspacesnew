import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
  tone?: 'light' | 'dark';
  size?: 'lg' | 'md';
}

/** Drawing-label eyebrow + editorial serif heading + optional intro. */
export function SectionHeading({ label, title, intro, align = 'left', as: H = 'h2', className, tone = 'light', size = 'lg' }: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {label && (
        <p className={cn('label mb-5 flex items-center gap-3', align === 'center' && 'justify-center', dark && 'text-canvas/60')}>
          <span aria-hidden className={cn('h-px w-8', dark ? 'bg-canvas/40' : 'bg-accent')} />
          {label}
        </p>
      )}
      <H className={cn(size === 'lg' ? 'text-display-lg' : 'text-display-md', dark && 'text-canvas')}>{title}</H>
      {intro && <div className={cn('mt-6 max-w-prose text-[17px] leading-relaxed', align === 'center' && 'mx-auto', dark ? 'text-canvas/75' : 'text-muted')}>{intro}</div>}
    </Reveal>
  );
}
