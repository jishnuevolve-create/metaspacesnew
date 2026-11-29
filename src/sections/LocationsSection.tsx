import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { FEATURED_LOCALITIES, localityAnchor } from '../data/locations';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { SITE } from '../config/site';

/** Homepage locations band — links into the anchored localities on /locations.html. */
export function LocationsSection() {
  const top = FEATURED_LOCALITIES.slice(0, 12);
  return (
    <section aria-labelledby="locations-title" className="section bg-sand">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading size="md" label="Bangalore locations" title={<span id="locations-title">Interior designers serving all of Bangalore</span>} intro="Metaspaces designs and delivers home interiors across East Bangalore and beyond." />
          <Reveal className="mt-8 flex gap-3 text-[14px] text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            <span>Studio: {SITE.address.short}</span>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7">
          <ul className="grid grid-cols-2 border-t border-line sm:grid-cols-3">
            {top.map((l) => (
              <li key={l.name} className="border-b border-line">
                <Link to={`/locations.html#${localityAnchor(l.name)}`} className="group flex items-center justify-between py-4 pr-4 text-[16px] font-medium hover:text-accent-ink">
                  {l.name}
                  <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/locations.html" className="link-underline mt-8 inline-block text-[15px] font-semibold text-accent-ink">See all 40+ locations →</Link>
        </Reveal>
      </div>
    </section>
  );
}
