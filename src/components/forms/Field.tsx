import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

/** Label + control + hint/error, wired for screen readers via aria-describedby on the control. */
export function Field({ id, label, required, error, hint, className, children }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-[13px] font-semibold tracking-[0.01em]">
        {label}
        {required ? <span className="text-accent-ink"> *</span> : <span className="font-normal opacity-60"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-[12px] opacity-70">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[13px] font-medium text-[#b3261e] [.on-dark_&]:text-[#ffb4a8]">
          {error}
        </p>
      )}
    </div>
  );
}

export const describedBy = (id: string, error?: string, hint?: string) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);
