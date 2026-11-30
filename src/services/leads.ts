/**
 * Enquiry submission. Resolves only when the server confirms the enquiry was stored —
 * the UI never shows success otherwise. Retries of the same submission reuse one
 * idempotency key, so a double click or a network retry cannot create duplicate leads.
 */
import { ENV } from '../config/env';
import type { FormType, LeadFields, LeadPayload } from './leadSchema';
import { getAttribution } from '../utils/attribution';
import { RelayError, relayLead } from './formRelay';

export class LeadSubmitError extends Error {
  constructor(message: string, public fields?: Record<string, string[] | undefined>) {
    super(message);
  }
}

export function newIdempotencyKey() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}-${Math.random().toString(36).slice(2, 12)}`;
}

export interface SubmitLeadOptions {
  formType: FormType;
  source: string;
  idempotencyKey: string;
  startedAt: number;
  honeypot: string;
  estimate?: LeadPayload['estimate'];
}

/**
 * `emailed` is set for estimate enquiries: false means the lead was stored but the
 * customer copy of the estimate could not be emailed.
 */
export async function submitLead(fields: LeadFields, opts: SubmitLeadOptions): Promise<{ id: string; emailed?: boolean; preview?: boolean }> {
  // Static preview hosting with an email relay configured: send through Web3Forms.
  if (ENV.previewMode && ENV.web3formsKey) {
    if (opts.honeypot) return { id: 'ignored' }; // bots get a quiet success
    try {
      const r = await relayLead(ENV.web3formsKey, fields, opts);
      return { id: opts.idempotencyKey, emailed: r.emailed };
    } catch (e) {
      throw new LeadSubmitError(e instanceof RelayError ? e.message : 'Your enquiry was not sent. Please try again.');
    }
  }
  // Static preview hosting with no relay: nothing is sent, and callers say so in the UI.
  if (ENV.previewMode) {
    await new Promise((r) => setTimeout(r, 600));
    return { id: 'preview', emailed: false, preview: true };
  }
  const payload: LeadPayload = {
    ...fields,
    email: fields.email || '',
    formType: opts.formType,
    source: opts.source,
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    idempotencyKey: opts.idempotencyKey,
    startedAt: opts.startedAt,
    website: opts.honeypot,
    estimate: opts.estimate,
    utm: getAttribution(),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  let res: Response;
  try {
    res = await fetch(ENV.leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch {
    throw new LeadSubmitError("We couldn't reach our server. Check your connection and try again, or message us on WhatsApp.");
  } finally {
    clearTimeout(timer);
  }

  let body: { ok?: boolean; id?: string; emailed?: boolean; error?: string; fields?: Record<string, string[]> } = {};
  try {
    body = await res.json();
  } catch {
    /* non-JSON response falls through to the error below */
  }
  if (!res.ok || !body.ok) {
    throw new LeadSubmitError(body.error || 'Your enquiry was not sent. Please try again, or call or WhatsApp us.', body.fields);
  }
  return { id: body.id || opts.idempotencyKey, emailed: body.emailed };
}
