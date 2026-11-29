import { useState } from 'react';
import { BEFORE_AFTER } from '../data/projects';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/Button';
import { cn } from '../utils/cn';

export function BeforeAfterSection({ title = 'From bare space to a home you love' }: { title?: string }) {
  const [active, setActive] = useState(0);
  const pair = BEFORE_AFTER[active];
  return (
    <section aria-labelledby="ba-title" className="section bg-umber text-canvas">
      <div className="shell grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading tone="dark" label="Before & after" title={<span id="ba-title">{title}</span>} intro="A look at the kind of before-and-after transformations we deliver across Bangalore. Drag the handle to compare." />
          <Reveal className="mt-10">
            <p className="font-mono text-label uppercase text-canvas/60" id="ba-tabs-label">Choose a room</p>
            <div role="tablist" aria-labelledby="ba-tabs-label" className="mt-4 flex flex-wrap gap-2">
              {BEFORE_AFTER.map((p, i) => (
                <button
                  key={p.id}
                  role="tab"
                  type="button"
                  aria-selected={active === i}
                  aria-controls="ba-panel"
                  onClick={() => setActive(i)}
                  className={cn('rounded-full border px-4 py-2 text-[14px] font-medium transition-colors', active === i ? 'border-canvas bg-canvas text-ink' : 'border-canvas/30 text-canvas hover:border-canvas')}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <ButtonLink to="/projects.html" variant="light" className="mt-10" arrow>See full gallery</ButtonLink>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7" id="ba-panel" role="tabpanel">
          <BeforeAfterSlider key={pair.id} before={pair.before} after={pair.after} alt={pair.alt} />
        </Reveal>
      </div>
    </section>
  );
}
