/**
 * Email relay for static hosting (the GitHub Pages preview), where api/lead.php
 * cannot run. Sends each enquiry to FormSubmit (formsubmit.co), which emails it
 * to the configured inbox and, for estimates, auto-replies to the visitor with
 * their estimate. Production on Hostinger uses api/lead.php instead.
 *
 * FormSubmit requires a one-time activation: the first submission sends an
 * "Activate Form" email to the inbox; until that link is clicked, submissions
 * are rejected and the UI shows an error (never a false success).
 */
import type { FormType, LeadFields, LeadPayload } from './leadSchema';
import { getAttribution } from '../utils/attribution';

const FORM_LABELS: Record<FormType, string> = {
  consultation: 'Free consultation request',
  contact: 'Contact enquiry',
  service: 'Service enquiry',
  estimate: 'Estimator lead (estimate requested)',
};

export class RelayError extends Error {}

export async function relayLead(
  relayEmail: string,
  fields: LeadFields,
  opts: { formType: FormType; source: string; honeypot: string; estimate?: LeadPayload['estimate'] },
): Promise<{ emailed: boolean }> {
  const attribution = getAttribution();
  const data: Record<string, string> = {
    Name: fields.name,
    Phone: fields.phone,
    ...(fields.email ? { email: fields.email } : {}),
    Location: fields.location,
    ...(fields.propertyType ? { Property: fields.propertyType } : {}),
    ...(fields.configuration ? { 'Home size': fields.configuration } : {}),
    ...(fields.service ? { Service: fields.service } : {}),
    ...(fields.contactTime ? { 'Preferred contact time': fields.contactTime } : {}),
    ...(fields.message ? { Message: fields.message } : {}),
    ...(opts.estimate ? { Estimate: opts.estimate.summary } : {}),
    Form: FORM_LABELS[opts.formType],
    'Submitted from': `${opts.source} · ${typeof window !== 'undefined' ? window.location.href : ''}`,
    ...(attribution ? { Attribution: Object.entries(attribution).map(([k, v]) => `${k}=${v}`).join(', ') } : {}),
    // FormSubmit options
    _subject: `[Metaspaces website] ${FORM_LABELS[opts.formType]} — ${fields.name}, ${fields.location}`,
    _template: 'table',
    _captcha: 'false',
    _honey: opts.honeypot,
  };
  if (fields.email) data._replyto = fields.email;
  // Estimator: email the visitor a copy of their estimate.
  if (opts.formType === 'estimate' && opts.estimate && fields.email) {
    data._autoresponse = `Hi ${fields.name.split(' ')[0]},\n\nThank you for using the Metaspaces Interior Price Estimator. Here is the estimate you requested:\n\n${opts.estimate.summary}\n\nThis is an indicative estimate, not a quotation. A Metaspaces designer will call you to review it and plan a free site measurement.\n\nMetaspaces · +91 86180 08947 · crm@metaspaces.in`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let res: Response;
  try {
    res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(relayEmail)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
  } catch {
    throw new RelayError("We couldn't send your enquiry. Check your connection and try again, or message us on WhatsApp.");
  } finally {
    clearTimeout(timer);
  }
  let body: { success?: string | boolean; message?: string } = {};
  try {
    body = await res.json();
  } catch {
    /* handled below */
  }
  const ok = res.ok && (body.success === true || body.success === 'true');
  if (!ok) {
    throw new RelayError('Your enquiry was not sent. Please try again in a moment, or call or WhatsApp us.');
  }
  return { emailed: opts.formType === 'estimate' && !!fields.email };
}
