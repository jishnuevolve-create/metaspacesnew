import { Link } from 'react-router-dom';
import { IMAGES } from '../../data/images';
import { cn } from '../../utils/cn';
import { asset } from '../../utils/paths';

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const { width, height } = IMAGES.__logo;
  return (
    <Link to="/" aria-label="Metaspaces — home" className={cn('inline-flex shrink-0 items-center', className)}>
      <img
        src={asset(tone === 'light' ? '/images/logo-light.webp' : '/images/logo.webp')}
        width={width}
        height={height}
        alt="Metaspaces — Innovative Interior for Inspired Lives"
        className="h-11 w-auto md:h-[3.25rem]"
        decoding="async"
      />
    </Link>
  );
}
