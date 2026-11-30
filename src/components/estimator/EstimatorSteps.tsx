import type { Dispatch } from 'react';
import { AlertCircle } from 'lucide-react';
import { PRICING, type ConfigurationId, type FeatureId, type FinishId, type PropertyTypeId, type SpaceId } from '../../config/pricing';
import { completeHomeSpaces, isSpaceAvailable, spaceQuantity, type EstimatorErrors, type EstimatorInput } from '../../utils/estimator';
import { getService } from '../../data/services';
import type { EstimatorAction } from '../../hooks/useEstimator';
import { ChoiceCard } from './ChoiceCard';
import { FEATURE_ICONS, FINISH_ICONS, PROPERTY_ICONS, SPACE_ICONS } from './EstimatorIcons';
import { DimensionRule } from '../ui/DimensionRule';
import { cn } from '../../utils/cn';

interface StepProps {
  input: EstimatorInput;
  dispatch: Dispatch<EstimatorAction>;
  error?: string;
}

/** Published modular kitchen packages (metaspaces.in) shown as a familiar price anchor per finish. */
const KITCHEN_FROM: Record<FinishId, string | undefined> = (() => {
  const p = getService('modular-kitchen')?.pricing?.packages ?? [];
  return { essential: p[0]?.price, premium: p[1]?.price, luxury: p[2]?.price };
})();
const FINISH_TIER: Record<FinishId, number> = { essential: 1, premium: 2, luxury: 3 };

export function StepError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-5 flex items-center gap-2 text-[14px] font-medium text-[#b3261e]">
      <AlertCircle className="h-4 w-4" aria-hidden /> {message}
    </p>
  );
}

function Legend({ title, hint }: { title: string; hint?: string }) {
  return (
    <legend className="mb-8">
      <span className="block font-display text-display-md font-semibold">{title}</span>
      {hint && <span className="mt-3 block max-w-prose text-[15px] text-muted">{hint}</span>}
    </legend>
  );
}

export function PropertyStep({ input, dispatch, error }: StepProps) {
  return (
    <fieldset aria-describedby={error ? 'err-property' : undefined}>
      <Legend title="What type of home is it?" hint="This helps us account for ceiling heights, room sizes and site logistics." />
      <div className="grid gap-4 sm:grid-cols-3">
        {(Object.keys(PRICING.propertyTypes) as PropertyTypeId[]).map((id) => {
          const p = PRICING.propertyTypes[id];
          return (
            <ChoiceCard key={id} type="radio" name="propertyType" value={id} checked={input.propertyType === id} onChange={() => dispatch({ type: 'setProperty', value: id })} title={p.label} description={p.description} icon={PROPERTY_ICONS[id]} size="lg" />
          );
        })}
      </div>
      <StepError id="err-property" message={error} />
    </fieldset>
  );
}

export function ConfigurationStep({ input, dispatch, error, areaText, areaError }: StepProps & { areaText: string; areaError?: string }) {
  return (
    <div>
      <fieldset aria-describedby={error ? 'err-config' : undefined}>
        <Legend title="How many bedrooms?" />
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {(Object.keys(PRICING.configurations) as ConfigurationId[]).map((id) => {
            const c = PRICING.configurations[id];
            const checked = input.configuration === id;
            return (
              <label
                key={id}
                className={cn(
                  'flex cursor-pointer flex-col items-center justify-center rounded-[4px] border px-3 py-6 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                  checked ? 'border-ink bg-ink text-canvas' : 'border-line bg-white/60 hover:border-ink/40',
                )}
              >
                <input type="radio" name="configuration" value={id} checked={checked} onChange={() => dispatch({ type: 'setConfiguration', value: id })} className="sr-only" />
                <span className="font-display text-[2rem] leading-none">{c.label}</span>
                <span className={cn('mt-2 font-mono text-[10px] uppercase tracking-[0.12em]', checked ? 'text-canvas/70' : 'text-muted')}>~{c.typicalArea.toLocaleString('en-IN')} sq ft</span>
              </label>
            );
          })}
        </div>
        <StepError id="err-config" message={error} />
      </fieldset>

      <div className="mt-12 max-w-md">
        <label htmlFor="carpet-area" className="block text-[15px] font-semibold">
          Carpet area <span className="font-normal text-muted">(optional)</span>
        </label>
        <p id="carpet-area-hint" className="mt-1 text-[13.5px] text-muted">Leave blank if you're not sure — we'll use a typical size for your configuration.</p>
        <div className="relative mt-3">
          <input
            id="carpet-area"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={areaText}
            onChange={(e) => dispatch({ type: 'setArea', text: e.target.value })}
            onBlur={() => dispatch({ type: 'touch', field: 'carpetArea' })}
            placeholder={input.configuration ? String(PRICING.configurations[input.configuration].typicalArea) : 'e.g. 1200'}
            aria-invalid={!!areaError}
            aria-describedby={areaError ? 'carpet-area-error' : 'carpet-area-hint'}
            className="field-input pr-16 text-[18px]"
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-label uppercase text-muted">sq ft</span>
        </div>
        <DimensionRule label="Carpet area" className="mt-3" />
        {areaError && <p id="carpet-area-error" role="alert" className="mt-3 text-[14px] font-medium text-[#b3261e]">{areaError}</p>}
      </div>
    </div>
  );
}

export function FinishStep({ input, dispatch, error }: StepProps) {
  return (
    <fieldset aria-describedby={error ? 'err-finish' : undefined}>
      <Legend title="Choose a finish level" hint="Finishes change the look, feel and longevity of every room — and the budget." />
      <div className="grid gap-4 md:grid-cols-3">
        {(Object.keys(PRICING.finishes) as FinishId[]).map((id) => {
          const f = PRICING.finishes[id];
          return (
            <ChoiceCard
              key={id}
              type="radio"
              name="finish"
              value={id}
              checked={input.finish === id}
              onChange={() => dispatch({ type: 'setFinish', value: id })}
              title={f.label}
              description={f.description}
              icon={FINISH_ICONS[id]}
              size="lg"
              badge={id === 'premium' ? 'Most chosen' : undefined}
              meta={
                <span className="flex items-center justify-between gap-3 border-t border-line pt-3 text-[13px]">
                  <span className="flex gap-1" aria-label={`Finish level ${FINISH_TIER[id]} of 3`}>
                    {[1, 2, 3].map((n) => (
                      <span key={n} className={cn('h-1.5 w-5 rounded-full', n <= FINISH_TIER[id] ? 'bg-accent' : 'bg-line')} />
                    ))}
                  </span>
                  {KITCHEN_FROM[id] && <span className="text-muted">Kitchens from <strong className="text-ink">{KITCHEN_FROM[id]}</strong></span>}
                </span>
              }
            />
          );
        })}
      </div>
      <StepError id="err-finish" message={error} />
    </fieldset>
  );
}

export function SpacesStep({ input, dispatch, error }: StepProps) {
  const cfg = input.configuration;
  const complete = input.spaces.includes('completeHome');
  const bundled = cfg && complete ? new Set(completeHomeSpaces(cfg)) : new Set<SpaceId>();
  const ids = (Object.keys(PRICING.spaces) as SpaceId[]).filter((s) => s !== 'completeHome');
  const cardFor = (id: SpaceId) => {
    const s = PRICING.spaces[id];
    const available = isSpaceAvailable(id, cfg) && (!cfg || spaceQuantity(id, cfg) > 0);
    const inPackage = bundled.has(id);
    const qty = cfg ? spaceQuantity(id, cfg) : 1;
    return (
      <ChoiceCard
        key={id}
        type="checkbox"
        name="spaces"
        value={id}
        checked={inPackage || input.spaces.includes(id)}
        disabled={!available || inPackage}
        onChange={() => dispatch({ type: 'toggleSpace', value: id })}
        title={s.label}
        description={!available ? `Not applicable to a ${cfg ? PRICING.configurations[cfg].label : ''}` : s.description}
        icon={SPACE_ICONS[id]}
        badge={inPackage ? 'Included' : qty > 1 ? `× ${qty}` : undefined}
      />
    );
  };
  return (
    <fieldset aria-describedby={error ? 'err-spaces' : undefined}>
      <Legend title="Which spaces should we design?" hint="Pick individual rooms, or choose Complete Home Interiors for every core room as one package." />
      <div className="mb-6">
        <ChoiceCard
          type="checkbox"
          name="spaces"
          value="completeHome"
          checked={complete}
          onChange={() => dispatch({ type: 'toggleSpace', value: 'completeHome' })}
          title={PRICING.spaces.completeHome.label}
          description={
            cfg ? (
              <>
                {PRICING.spaces.completeHome.description}: {completeHomeSpaces(cfg).map((s) => PRICING.spaces[s].label).join(', ')}.
              </>
            ) : (
              PRICING.spaces.completeHome.description
            )
          }
          icon={SPACE_ICONS.completeHome}
          badge={`Package · save ${Math.round(PRICING.completeHome.packageDiscount * 100)}%`}
        />
      </div>
      {complete && <p className="mb-4 text-[14px] text-muted">Rooms in the package are marked <strong>Included</strong>. You can still add any other space.</p>}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{ids.map(cardFor)}</div>
      <StepError id="err-spaces" message={error} />
    </fieldset>
  );
}

export function FeaturesStep({ input, dispatch }: StepProps) {
  return (
    <fieldset>
      <Legend title="Any additional features?" hint="Optional extras. Skip this step if you'd like to keep things simple." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {(Object.keys(PRICING.features) as FeatureId[]).map((id) => {
          const f = PRICING.features[id];
          return (
            <ChoiceCard key={id} type="checkbox" name="features" value={id} checked={input.features.includes(id)} onChange={() => dispatch({ type: 'toggleFeature', value: id })} title={f.label} description={f.description} icon={FEATURE_ICONS[id]} />
          );
        })}
      </div>
    </fieldset>
  );
}

export type { EstimatorErrors };
