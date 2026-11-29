import { Link } from 'react-router-dom';
import { Accordion } from '../components/ui/Accordion';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import type { Faq } from '../data/faqs';

export function FaqSection({ faqs, title = 'Frequently asked questions', showAllLink = true }: { faqs: Faq[]; title?: string; showAllLink?: boolean }) {
  return (
    <section aria-labelledby="faq-title" className="section">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading size="md" label="FAQ" title={<span id="faq-title">{title}</span>} intro="Clear answers to the questions Bangalore homeowners ask us most." />
          {showAllLink && (
            <Reveal className="mt-8">
              <Link to="/faq.html" className="link-underline text-[15px] font-semibold text-accent-ink">View all FAQs →</Link>
            </Reveal>
          )}
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
