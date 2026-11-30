import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Check, Loader2, Lock, Mail } from 'lucide-react';
import { PRICING } from '../../config/pricing';
import { estimateGateSchema, type EstimateGateFields } from '../../services/leadSchema';
import { LeadSubmitError, newIdempotencyKey, submitLead } from '../../services/leads';
import { track } from '../../services/analytics';
import { LOCATION_OPTIONS } from '../../data/locations';
import type { EstimateResult, EstimatorInput } from '../../utils/estimator';
import { estimateDetails, estimateSummary } from '../../utils/estimateSummary';
import type { UnlockedContact } from '../../hooks/useEstimator';
import { Field, describedBy } from '../forms/Field';
import { Button } from '../ui/Button';

const PROPERTY_TO_FORM = { apartment: 'Apartment', independent: 'Independent House', villa: 'Villa' } as const;
const CONFIG_TO_FORM = { '1bhk': '1BHK', '2bhk': '2BHK', '3bhk': '3BHK', '4bhk': '4BHK', '4bhk-plus': '4BHK+' } as const;

interface Props {
  input: EstimatorInput;
  result: EstimateResult;
  onUnlocked: (contact: Omit<UnlockedContact, 'sentFor'>) => void;
  onBack: () => void;
}

/**
 * "Your estimate is ready" gate: the visitor shares contact details, the server stores
 * the lead and emails the estimate, and only then is the estimate revealed.
 */
export function EstimateGate({ input, result, onUnlocked, onBack }: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const startedAt = useRef(Date.now());
  const key = useRef<string>();
  const honeypot = useRef<HTMLInputElement>(null);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState<string>();

  const { register, handleSubmit, setError, formState: { errors } } = useForm<EstimateGateFields>({
    resolver: zodResolver(estimateGateSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', phone: '', location: '', consent: false as unknown as true },
  });

  const onSubmit = handleSubmit(async (values) => {
    if (sending) return;
    setSending(true);
    setServerError(undefined);
    key.current ??= newIdempotencyKey();
    try {
      const res = await submitLead(
        { ...values, propertyType: PROPERTY_TO_FORM[input.propertyType!], configuration: CONFIG_TO_FORM[input.configuration!] },
        {
          formType: 'estimate',
          source: 'estimator',
          idempotencyKey: key.current,
          startedAt: startedAt.current,
          honeypot: honeypot.current?.value ?? '',
          estimate: { summary: estimateSummary(input, result), min: result.min, max: result.max, details: estimateDetails(input, result) },
        },
      );
      track('estimate_enquiry_submit', { form_source: 'estimator', location: values.location });
      onUnlocked({ name: values.name, email: values.email, phone: values.phone, location: values.location, emailed: res.emailed !== false });
    } catch (err) {
      const e = err instanceof LeadSubmitError ? err : new LeadSubmitError('We could not prepare your estimate. Please try again.');
      setServerError(e.message);
      if (e.fields) for (const [k, m] of Object.entries(e.fields)) if (m?.[0]) setError(k as keyof EstimateGateFields, { message: m[0] });
      setSending(false);
    }
  });

  const cfg = PRICING.configurations[input.configuration!].label;
  const rooms = result.lines.filter((l) => l.group === 'space').length;

  return (
    <div className="grid gap-10 xl:grid-cols-12">
      <div className="xl:col-span-7">
        <p className="label-accent flex items-center gap-2"><Lock className="h-3.5 w-3.5" aria-hidden /> Your estimate is ready</p>
        <h2 className="mt-4 font-display text-display-md font-semibold">Where should we send your estimate?</h2>
        <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">
          Share your details to see your {cfg} estimate. We'll also email you the full room-by-room breakdown, and a Metaspaces designer can walk you through it.
        </p>

        <form noValidate onSubmit={onSubmit} className="relative mt-8 grid gap-5 sm:grid-cols-2" aria-describedby={serverError ? id('server') : undefined}>
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={id('website')}>Website</label>
            <input ref={honeypot} id={id('website')} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>

          <Field id={id('name')} label="Full name" required error={errors.name?.message}>
            <input id={id('name')} autoComplete="name" className="field-input" aria-invalid={!!errors.name} aria-describedby={describedBy(id('name'), errors.name?.message)} {...register('name')} />
          </Field>
          <Field id={id('email')} label="Email" required error={errors.email?.message} hint="Your estimate will be sent here">
            <input id={id('email')} type="email" inputMode="email" autoComplete="email" className="field-input" aria-invalid={!!errors.email} aria-describedby={describedBy(id('email'), errors.email?.message, 'hint')} {...register('email')} />
          </Field>
          <Field id={id('phone')} label="Phone number" required error={errors.phone?.message}>
            <input id={id('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className="field-input" aria-invalid={!!errors.phone} aria-describedby={describedBy(id('phone'), errors.phone?.message)} {...register('phone')} />
          </Field>
          <Field id={id('location')} label="Property location" required error={errors.location?.message}>
            <select id={id('location')} className="field-input" aria-invalid={!!errors.location} aria-describedby={describedBy(id('location'), errors.location?.message)} {...register('location')}>
              <option value="">Select area</option>
              {LOCATION_OPTIONS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </Field>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-muted">
              <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--c-accent)]" aria-invalid={!!errors.consent} {...register('consent')} />
              <span>
                Email me this estimate and let Metaspaces contact me by phone, WhatsApp or email about my home. See our{' '}
                <Link to="/privacy-policy.html" className="underline underline-offset-2">privacy policy</Link>.
              </span>
            </label>
            {errors.consent && <p role="alert" className="mt-2 text-[13px] font-medium text-[#b3261e]">{errors.consent.message}</p>}
          </div>

          {serverError && (
            <div id={id('server')} role="alert" className="flex gap-3 rounded-[4px] border border-[#b3261e]/30 bg-[#b3261e]/5 p-4 text-[14px] sm:col-span-2">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#b3261e]" aria-hidden />
              <span>{serverError}</span>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="ghost" onClick={onBack}>← Back</Button>
            <Button type="submit" size="lg" disabled={sending} aria-busy={sending} className="sm:min-w-[260px]">
              {sending ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Preparing your estimate…</>) : 'Show & email my estimate'}
            </Button>
          </div>
        </form>
      </div>

      <aside className="self-start border border-line bg-sand p-7 xl:col-span-5">
        <p className="font-mono text-label uppercase text-muted">Your selections</p>
        <dl className="mt-4 space-y-2 text-[14px]">
          <div className="flex justify-between gap-4"><dt className="text-muted">Home</dt><dd className="text-right font-medium">{PRICING.propertyTypes[input.propertyType!].label} · {cfg}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Finish</dt><dd className="font-medium">{PRICING.finishes[input.finish!].label}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Spaces</dt><dd className="font-medium">{rooms} selected</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Extras</dt><dd className="font-medium">{input.features.length || 'None'}</dd></div>
        </dl>
        <div className="mt-6 border-t border-ink/15 pt-6">
          <p className="font-mono text-label uppercase text-muted">What you get</p>
          <ul className="mt-4 space-y-3 text-[14px]">
            {['Your estimated cost range, on screen', 'Room-by-room breakdown in your inbox', 'A free call with a Metaspaces designer'].map((t, i) => (
              <li key={t} className="flex gap-3">
                {i === 1 ? <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> : <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />}
                {t}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
