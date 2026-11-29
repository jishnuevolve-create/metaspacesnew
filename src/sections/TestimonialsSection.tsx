import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Link } from 'react-router-dom';

/** One large pull-quote at a time, editorial rather than a row of cards. */
export function TestimonialsSection() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((x) => (x + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  return (
    <section aria-labelledby="testimonials-title" className="section border-t border-line">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading label="Testimonials" size="md" title={<span id="testimonials-title">What Bangalore families say</span>} />
          <Reveal className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line hover:border-ink">
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line hover:border-ink">
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
            <span className="ml-3 font-mono text-label text-muted" aria-live="polite">{i + 1} / {TESTIMONIALS.length}</span>
          </Reveal>
          <Reveal className="mt-8">
            <Link to="/testimonials.html" className="link-underline text-[15px] font-semibold text-accent-ink">Read all reviews →</Link>
          </Reveal>
        </div>
        <div className="relative min-h-[320px] lg:col-span-8">
          <span aria-hidden className="pointer-events-none absolute -top-10 left-0 font-display text-[10rem] leading-none text-accent/20">“</span>
          <AnimatePresence mode="wait">
            <motion.figure key={t.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5 }} className="relative m-0">
              <blockquote className="font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.75rem)] leading-[1.2] text-ink">{t.short}</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-accent font-semibold text-white">{t.name[0]}</span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-[14px] text-muted">{t.context}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          {/* All quotes stay in the HTML for search engines and screen readers. */}
          <ul className="sr-only">
            {TESTIMONIALS.filter((x) => x.name !== t.name).map((x) => (
              <li key={x.name}>“{x.short}” — {x.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
