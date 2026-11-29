import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { Picture } from '../ui/Picture';
import type { ImageKey } from '../../data/images';
import { cn } from '../../utils/cn';

interface ChoiceCardProps {
  type: 'radio' | 'checkbox';
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  description?: ReactNode;
  image?: ImageKey;
  disabled?: boolean;
  badge?: string;
  meta?: ReactNode;
  compact?: boolean;
}

/**
 * Visual selection card built on a real (visually hidden) radio/checkbox input,
 * so keyboard and screen-reader behaviour is native.
 */
export function ChoiceCard({ type, name, value, checked, onChange, title, description, image, disabled, badge, meta, compact }: ChoiceCardProps) {
  return (
    <label
      className={cn(
        'group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[4px] border bg-white/60 transition-[border-color,box-shadow,background-color] duration-300',
        checked ? 'border-ink bg-white shadow-lift' : 'border-line hover:border-ink/40',
        disabled && 'cursor-not-allowed opacity-50 hover:border-line',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
      )}
    >
      <input type={type} name={name} value={value} checked={checked} disabled={disabled} onChange={onChange} className="sr-only" />
      {image && (
        <div className="relative">
          <Picture image={image} alt="" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw" ratio={compact ? '16 / 10' : '4 / 3'} imgClassName={cn('transition-transform duration-700 ease-studio', !disabled && 'group-hover:scale-105')} />
          {badge && <span className="absolute left-3 top-3 bg-canvas px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em]">{badge}</span>}
        </div>
      )}
      <span className={cn('flex flex-1 flex-col gap-1.5', compact ? 'p-4' : 'p-5')}>
        <span className="flex items-start justify-between gap-3">
          <span className={cn('font-semibold leading-snug', compact ? 'text-[15px]' : 'text-[17px]')}>{title}</span>
          <span
            aria-hidden
            className={cn(
              'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors',
              type === 'radio' ? 'rounded-full' : 'rounded-[3px]',
              checked ? 'border-accent bg-accent text-white' : 'border-ink/30 bg-white',
            )}
          >
            {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
          </span>
        </span>
        {description && <span className="text-[13.5px] leading-snug text-muted">{description}</span>}
        {meta && <span className="mt-auto pt-2">{meta}</span>}
      </span>
    </label>
  );
}
