import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

export interface Crumb { name: string; path: string }

export function Breadcrumbs({ items, tone = 'light' }: { items: Crumb[]; tone?: 'light' | 'dark' }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('label', tone === 'dark' && 'text-canvas/70')}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={tone === 'dark' ? 'text-canvas' : 'text-ink'}>{c.name}</span>
              ) : (
                <>
                  <Link to={c.path} className="link-underline hover:text-accent-ink">{c.name}</Link>
                  <span aria-hidden>/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
