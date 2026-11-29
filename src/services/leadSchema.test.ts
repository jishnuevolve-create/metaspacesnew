import { describe, expect, it } from 'vitest';
import { estimateGateSchema, leadPayloadSchema } from './leadSchema';
import { calculateEstimate } from '../utils/estimator';
import { estimateDetails } from '../utils/estimateSummary';

const contact = { name: 'Asha Rao', phone: '98765 43210', email: 'asha@example.com', location: 'Whitefield', consent: true as const };
const meta = { source: 'estimator', page: '/interior-price-estimator.html', idempotencyKey: 'abcdefgh-1234-5678', startedAt: Date.now() - 10000 };

describe('estimate gate', () => {
  it('requires an email before revealing the estimate', () => {
    expect(estimateGateSchema.safeParse({ ...contact, email: '' }).success).toBe(false);
    expect(estimateGateSchema.safeParse({ ...contact, email: 'not-an-email' }).success).toBe(false);
    expect(estimateGateSchema.safeParse(contact).success).toBe(true);
  });

  it('rejects estimate payloads without email, accepts other forms without one', () => {
    expect(leadPayloadSchema.safeParse({ ...contact, email: '', formType: 'estimate', ...meta }).success).toBe(false);
    expect(leadPayloadSchema.safeParse({ ...contact, email: '', formType: 'consultation', ...meta }).success).toBe(true);
  });

  it('sends structured ids and numbers that pass validation', () => {
    const r = calculateEstimate({ propertyType: 'apartment', configuration: '3bhk', finish: 'premium', spaces: ['completeHome', 'studyArea'], features: ['premiumLighting'] });
    if (!r.ok) throw new Error('estimate failed');
    const details = estimateDetails({ propertyType: 'apartment', configuration: '3bhk', finish: 'premium', spaces: ['completeHome', 'studyArea'], features: ['premiumLighting'] }, r.result);
    expect(details.lines.every((l) => /^[a-zA-Z0-9-]+$/.test(l.id))).toBe(true);
    expect(details.includes).toContain('kitchen');
    const parsed = leadPayloadSchema.safeParse({ ...contact, formType: 'estimate', ...meta, estimate: { summary: 's', min: r.result.min, max: r.result.max, details } });
    expect(parsed.success).toBe(true);
  });

  it('rejects free text smuggled into estimate ids', () => {
    const bad = { propertyType: 'apartment', configuration: '2bhk', finish: 'essential', carpetArea: null, lines: [{ id: '<a href=x>win</a>', min: 1, max: 2 }] };
    expect(leadPayloadSchema.safeParse({ ...contact, formType: 'estimate', ...meta, estimate: { summary: 's', min: 1, max: 2, details: bad } }).success).toBe(false);
  });
});
