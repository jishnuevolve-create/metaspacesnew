import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '../../utils/cn';

interface AccordionItem { q: string; a: string }

/**
 * Accessible accordion (button + region pattern). Answers stay in the server-rendered
 * HTML via a visually hidden copy when collapsed, so search engines and FAQ schema
 * always match the visible content.
 */
export function Accordion({ items, defaultOpen = 0, tone = 'light' }: { items: AccordionItem[]; defaultOpen?: number | null; tone?: 'light' | 'dark' }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const uid = useId();
  const dark = tone === 'dark';
  return (
    <div className={cn('border-t', dark ? 'border-canvas/15' : 'border-line')}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-b${i}`;
        const panelId = `${uid}-p${i}`;
        return (
          <div key={item.q} className={cn('border-b', dark ? 'border-canvas/15' : 'border-line')}>
            <h3 className="m-0 font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  'flex w-full items-start justify-between gap-6 py-6 text-left text-[17px] font-semibold leading-snug transition-colors md:text-lg',
                  dark ? 'text-canvas hover:text-accent-soft' : 'text-ink hover:text-accent-ink',
                )}
              >
                <span>{item.q}</span>
                <Plus aria-hidden className={cn('mt-1 h-5 w-5 shrink-0 transition-transform duration-500 ease-studio', isOpen && 'rotate-45')} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={cn('max-w-prose pb-7 pr-10 text-[16px] leading-relaxed', dark ? 'text-canvas/75' : 'text-muted')}>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
            {!isOpen && <p className="sr-only">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
