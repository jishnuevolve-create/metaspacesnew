import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Seo } from '../components/seo/Seo';
import { PAGES } from '../data/pages';
import { ESTIMATOR_FAQS, FAQS } from '../data/faqs';
import { breadcrumbSchema, serviceSchema } from '../utils/seo';
import { DETAILS_STEP, RESULT_STEP, STEPS, inputKey, useEstimator, type StepIndex } from '../hooks/useEstimator';
import { EstimateGate } from '../components/estimator/EstimateGate';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { ConfigurationStep, FeaturesStep, FinishStep, PropertyStep, SpacesStep } from '../components/estimator/EstimatorSteps';
import { EstimateResults } from '../components/estimator/EstimateResults';
import { FaqSection } from '../sections/FaqSection';
import { PRICING } from '../config/pricing';
import { cn } from '../utils/cn';

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Interior Price Estimator', path: PAGES.estimator.path }];

export default function EstimatorPage() {
  const meta = PAGES.estimator;
  const { state, dispatch, errors, outcome, next, back, goto, canReach, unlock } = useEstimator();
  const { step, input, touched } = state;
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Move focus to the new step heading (and bring it into view) after navigation.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const panel = panelRef.current;
    if (!panel) return;
    const top = panel.getBoundingClientRect().top + window.scrollY - 100;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    panel.focus({ preventScroll: true });
  }, [step]);

  const show = (f: keyof typeof errors) => (touched[f] ? errors[f] : undefined);

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={meta.path}
        schema={[
          serviceSchema({ name: 'Interior Price Estimator', serviceType: 'Interior design cost estimate', description: meta.description, path: meta.path }),
          breadcrumbSchema(crumbs),
        ]}
      />

      <section className="border-b border-line">
        <div className="shell pb-10 pt-12 md:pt-16">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="label-accent flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-accent" />Interior Price Estimator</p>
              <h1 className="mt-5 text-display-lg">Calculate your interior design cost in Bangalore</h1>
            </div>
            <p className="text-[16px] leading-relaxed text-muted lg:col-span-4">
              Answer five quick questions, tell us where to send it, and get an indicative budget range with a room-by-room breakdown — on screen and in your inbox. {PRICING.isSample && 'Figures use sample rates until confirmed in your quotation.'}
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-12 md:py-16" aria-label="Estimator">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Progress */}
          <nav aria-label="Estimator progress" className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <div className="mb-3 flex items-baseline justify-between lg:hidden">
                <span className="font-mono text-label uppercase text-muted">Step {step + 1} of {STEPS.length}</span>
                <span className="text-[14px] font-semibold">{STEPS[step]}</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-sand lg:hidden" aria-hidden>
                <div className="h-full bg-accent transition-[width] duration-500 ease-studio" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
              </div>
              <ol className="hidden border-l border-line lg:block">
                {STEPS.map((label, i) => {
                  const done = i < step;
                  const current = i === step;
                  const reachable = canReach(i);
                  return (
                    <li key={label} className="relative">
                      {current && <motion.span layoutId="step-marker" className="absolute -left-px top-0 h-full w-0.5 bg-accent" />}
                      <button
                        type="button"
                        disabled={!reachable}
                        onClick={() => goto(i as StepIndex)}
                        aria-current={current ? 'step' : undefined}
                        className={cn('flex w-full items-center gap-3 py-3 pl-5 text-left text-[15px] transition-colors', current ? 'font-semibold text-ink' : reachable ? 'text-muted hover:text-ink' : 'text-muted/50')}
                      >
                        <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]', done ? 'border-accent bg-accent text-white' : current ? 'border-ink' : 'border-line')}>
                          {done ? <Check className="h-3.5 w-3.5" aria-hidden /> : i + 1}
                        </span>
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </nav>

          {/* Step panel */}
          <div className="lg:col-span-9">
            <div ref={panelRef} tabIndex={-1} className="outline-none" aria-label={`Step ${step + 1}: ${STEPS[step]}`} role="group">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                  {step === 0 && <PropertyStep input={input} dispatch={dispatch} error={show('propertyType')} />}
                  {step === 1 && <ConfigurationStep input={input} dispatch={dispatch} error={show('configuration')} areaText={state.areaText} areaError={show('carpetArea')} />}
                  {step === 2 && <FinishStep input={input} dispatch={dispatch} error={show('finish')} />}
                  {step === 3 && <SpacesStep input={input} dispatch={dispatch} error={show('spaces')} />}
                  {step === 4 && <FeaturesStep input={input} dispatch={dispatch} />}
                  {step === DETAILS_STEP && outcome.ok && (
                    <EstimateGate input={input} result={outcome.result} onUnlocked={unlock} onBack={back} />
                  )}
                  {step === RESULT_STEP && outcome.ok && state.unlocked && (
                    <EstimateResults
                      input={input}
                      result={outcome.result}
                      contact={state.unlocked}
                      onEdit={(s) => goto(s)}
                      onReset={() => dispatch({ type: 'reset' })}
                      onResent={(emailed) => dispatch({ type: 'unlock', contact: { ...state.unlocked!, emailed, sentFor: inputKey(input) } })}
                    />
                  )}
                  {step >= DETAILS_STEP && !outcome.ok && (
                    <div role="alert" className="border border-line bg-sand p-8">
                      <p className="font-semibold">A few details are missing.</p>
                      <ul className="mt-3 list-disc pl-5 text-[15px] text-muted">
                        {Object.values(outcome.errors).map((e) => <li key={e}>{e}</li>)}
                      </ul>
                      <Button className="mt-6" onClick={() => goto(0)}>Review my answers</Button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {step < DETAILS_STEP && (
              <div className="sticky bottom-0 z-30 -mx-[var(--gutter)] mt-12 flex items-center justify-between gap-4 border-t border-line bg-canvas/95 px-[var(--gutter)] py-4 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
                <Button variant="ghost" onClick={back} disabled={step === 0} className={cn(step === 0 && 'invisible')}>
                  <ArrowLeft className="h-4 w-4" aria-hidden /> Back
                </Button>
                <Button size="lg" onClick={next}>
                  {step === 4 ? (state.unlocked ? 'See my estimate' : input.features.length ? 'Get my estimate' : 'Skip & get estimate') : 'Continue'}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <FaqSection faqs={[...ESTIMATOR_FAQS, FAQS[1], FAQS[2]]} title="Interior design cost in Bangalore" />
    </>
  );
}
