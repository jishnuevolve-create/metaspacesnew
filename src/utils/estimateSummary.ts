import { PRICING } from '../config/pricing';
import type { EstimateResult, EstimatorInput } from './estimator';
import { formatLakh, formatRange } from './format';
import type { EstimateDetails } from '../services/leadSchema';

/** Plain-text estimate summary used for the WhatsApp message and the lead record. */
export function estimateSummary(input: EstimatorInput, r: EstimateResult) {
  const lines = [
    `Interior estimate (indicative${r.isSample ? ' sample' : ''}): ${formatRange(r.min, r.max)}`,
    `Property: ${input.propertyType ? PRICING.propertyTypes[input.propertyType].label : '-'}, ${input.configuration ? PRICING.configurations[input.configuration].label : '-'}${input.carpetArea ? `, ${input.carpetArea} sq ft` : ''}`,
    `Finish: ${input.finish ? PRICING.finishes[input.finish].label : '-'}`,
    'Breakdown:',
    ...r.lines
      .filter((l) => l.max > 0)
      .map((l) => `- ${l.label}${l.quantity ? ` ×${l.quantity}` : ''}: ${formatLakh(l.min)} – ${formatLakh(l.max)}`),
  ];
  return lines.join('\n');
}

/** Ids + numbers only; the server attaches its own labels (see public/api/lead.php). */
export function estimateDetails(input: EstimatorInput, r: EstimateResult): EstimateDetails {
  const pkg = r.lines.find((l) => l.includes);
  return {
    propertyType: input.propertyType!,
    configuration: input.configuration!,
    finish: input.finish!,
    carpetArea: input.carpetArea ?? null,
    lines: r.lines.map((l) => ({ id: l.id, quantity: l.quantity, min: Math.round(l.min), max: Math.round(l.max) })),
    includes: pkg?.includes?.map((i) => i.id),
  };
}

export function estimateWhatsappMessage(input: EstimatorInput, r: EstimateResult) {
  return `Hi Metaspaces, I used the Interior Price Estimator on your website.\n\n${estimateSummary(input, r)}\n\nCould I get a detailed quote?`;
}
