import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/Button';
import { Picture } from '../components/ui/Picture';
import { ESTIMATOR_PATH } from '../data/navigation';
import { DimensionRule } from '../components/ui/DimensionRule';

const STEPS = ['Property type', 'Home size', 'Finish level', 'Spaces', 'Extras', 'Estimate by email'];

export function EstimatorTeaser() {
  return (
    <section aria-labelledby="estimator-teaser-title" className="section">
      <div className="shell">
        <div className="relative overflow-hidden bg-umber text-canvas">
          <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
            <Picture image="home-living-dining" alt="" sizes="40vw" fill />
            <div className="absolute inset-0 bg-gradient-to-r from-umber via-umber/40 to-transparent" />
          </div>
          <div className="relative grid gap-10 px-6 py-14 md:px-12 md:py-20 lg:w-[66%]">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-label uppercase text-accent-soft"><span aria-hidden className="h-px w-8 bg-accent" />Interior Price Estimator</p>
              <h2 id="estimator-teaser-title" className="mt-5 text-display-lg text-canvas">Planning Your Dream Home? Calculate Your Interior Budget.</h2>
              <p className="mt-6 max-w-prose text-[17px] leading-relaxed text-canvas/75">
                Pick your home, rooms and finish, tell us where to send it, and get an indicative budget range with a room-by-room breakdown — on screen and in your inbox.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ol className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                {STEPS.map((s, i) => (
                  <li key={s} className="flex items-baseline gap-3 border-t border-canvas/15 pt-3 text-[14px]">
                    <span className="font-mono text-label text-accent-soft">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <ButtonLink to={ESTIMATOR_PATH} size="lg" arrow>Calculate My Interior Cost</ButtonLink>
              <DimensionRule label="About 2 minutes" tone="light" className="max-w-[220px]" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
