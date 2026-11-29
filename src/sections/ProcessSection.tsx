import { motion } from 'framer-motion';
import { PROCESS } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';

/** The four real project stages — numbered because order matters here. */
export function ProcessSection({ title = 'A simple, transparent process', intro = 'Four clear stages from first conversation to handing over the keys to your finished home.' }: { title?: string; intro?: string }) {
  return (
    <section aria-labelledby="process-title" className="section">
      <div className="shell">
        <SectionHeading label="How we work" title={<span id="process-title">{title}</span>} intro={intro} />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          <motion.span
            aria-hidden
            className="absolute left-0 right-0 top-[1.15rem] hidden h-px origin-left bg-ink/30 lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {PROCESS.map((step, i) => (
            <motion.li
              key={step.title}
              data-reveal
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:pr-10"
            >
              <span className="relative z-10 inline-flex h-9 items-center bg-canvas pr-4 font-mono text-[13px] font-medium text-accent-ink">Stage {i + 1}/4</span>
              <h3 className="mt-6 text-display-sm">{step.title}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
