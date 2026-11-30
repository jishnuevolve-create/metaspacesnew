import { Link } from 'react-router-dom';
import { SERVICES } from '../../data/services';

const ITEMS = [
  ...SERVICES.map((s) => ({ label: s.name, to: s.path })),
  { label: 'False Ceilings & Lighting', to: '/services.html#finishing' },
  { label: 'Pooja & TV Units', to: '/services.html#finishing' },
  { label: 'Interior Price Estimator', to: '/interior-price-estimator.html' },
];

/**
 * Slow, continuous band of services under the hero. Pauses on hover and stops
 * entirely for reduced-motion users. The second copy is hidden from assistive tech.
 */
export function ServicesMarquee() {
  const row = (copy: number) => (
    <ul aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((it) => (
        <li key={it.label} className="flex items-center">
          <Link
            to={it.to}
            tabIndex={copy === 1 ? -1 : undefined}
            className="whitespace-nowrap px-7 font-display text-[clamp(1.4rem,1rem+1.3vw,2.2rem)] font-semibold text-canvas/90 transition-colors hover:text-accent-soft"
          >
            {it.label}
          </Link>
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-accent" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Our services" className="marquee overflow-hidden border-y border-umber bg-umber py-5">
      <div className="marquee-track flex w-max">
        {row(0)}
        {row(1)}
      </div>
    </section>
  );
}
