import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { cn } from '../utils/cn';

/**
 * Filterable portfolio. Uses an asymmetric rhythm (every third item spans wider)
 * instead of a uniform grid.
 */
export function PortfolioGrid({ limit, idPrefix = 'portfolio' }: { limit?: number; idPrefix?: string }) {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const categories = PROJECT_CATEGORIES.filter((c) => c.id === 'all' || PROJECTS.some((p) => p.category === c.id));
  const items = useMemo(() => {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [filter, limit]);

  return (
    <LayoutGroup>
      <div role="group" aria-label="Filter projects by room" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={cn(
              'relative shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors',
              filter === c.id ? 'border-ink bg-ink text-canvas' : 'border-line text-ink hover:border-ink',
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{items.length} projects shown</p>
      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-12" id={`${idPrefix}-list`}>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((p, i) => {
            const wide = i % 3 === 0;
            return (
              <motion.li
                layout
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={cn(wide ? 'lg:col-span-7' : 'lg:col-span-5', i % 3 === 2 && 'lg:mt-24')}
              >
                <ProjectCard project={p} index={PROJECTS.indexOf(p)} ratio={wide ? '4 / 3' : '1 / 1'} sizes={wide ? '(min-width: 1024px) 55vw, (min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw'} />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
