import { PRICING } from './pricing';

/**
 * Label map written to api/estimator-labels.json at build time. The PHP endpoint uses
 * it to turn estimate ids into the wording of the customer email, so labels always
 * match the estimator and never come from the browser.
 */
export function buildEstimatorLabels() {
  const pick = <T extends Record<string, { label: string }>>(o: T) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.label]));
  return {
    version: PRICING.version,
    isSample: PRICING.isSample,
    roundTo: PRICING.roundTo,
    baseLabel: PRICING.baseLabel,
    propertyTypes: pick(PRICING.propertyTypes),
    configurations: pick(PRICING.configurations),
    finishes: pick(PRICING.finishes),
    spaces: pick(PRICING.spaces),
    features: pick(PRICING.features),
  };
}
