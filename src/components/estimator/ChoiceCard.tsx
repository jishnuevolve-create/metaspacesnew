import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { IconType } from './EstimatorIcons';

interface ChoiceCardProps {
  type: 'radio' | 'checkbox';
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  description?: ReactNode;
  icon: IconType;
  disabled?: boolean;
  badge?: string;
  meta?: ReactNode;
  /** lg: big centred option (property, finish). md: compact row (spaces, extras). */
  size?: 'lg' | 'md';
}

/**
 * Selection card built on a real (visually hidden) radio/checkbox input, so keyboard
 * and screen-reader behaviour is native. A clear line icon tells the option at a glance.
 */
export function ChoiceCard({ type, name, value, checked, onChange, title, description, icon: Icon, disabled, badge, meta, size = 'md' }: ChoiceCardProps) {
  const lg = size === 'lg';
  return (
    <label
      className={cn(
        'group relative flex h-full cursor-pointer rounded-[6px] border bg-white/70 transition-[border-color,box-shadow,background-color,transform] duration-300',
        lg ? 'flex-col p-6' : 'items-start gap-4 p-4',
        checked ? 'border-ink bg-white shadow-lift' : 'border-line hover:-translate-y-0.5 hover:border-ink/40 hover:bg-white',
        disabled && 'cursor-not-allowed opacity-45 hover:translate-y-0 hover:border-line hover:bg-white/70',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
      )}
    >
      <input type={type} name={name} value={value} checked={checked} disabled={disabled} onChange={onChange} className="sr-only" />

      {/* Icon tile */}
      <span
        aria-hidden
        className={cn(
          'flex shrink-0 items-center justify-center rounded-[6px] transition-colors duration-300',
          lg ? 'h-16 w-16' : 'h-11 w-11',
          checked ? 'bg-accent text-white' : 'bg-sand text-accent-ink group-hover:bg-accent-soft',
        )}
      >
        <Icon className={lg ? 'h-8 w-8' : 'h-[22px] w-[22px]'} strokeWidth={1.5} />
      </span>

      {/* Selection mark */}
      <span
        aria-hidden
        className={cn(
          'absolute right-4 top-4 flex h-5 w-5 items-center justify-center border transition-colors',
          type === 'radio' ? 'rounded-full' : 'rounded-[3px]',
          checked ? 'border-accent bg-accent text-white' : 'border-ink/25 bg-white',
        )}
      >
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>

      <span className={cn('flex flex-1 flex-col', lg ? 'mt-5 gap-2' : 'min-w-0 gap-1 pr-6')}>
        {badge && <span className="w-fit bg-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-canvas">{badge}</span>}
        <span className={cn('font-semibold leading-snug', lg ? 'text-[19px]' : 'text-[15px]')}>{title}</span>
        {description && <span className={cn('leading-snug text-muted', lg ? 'text-[14px]' : 'text-[13px]')}>{description}</span>}
        {meta && <span className="mt-auto pt-3">{meta}</span>}
      </span>
    </label>
  );
}
