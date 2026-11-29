import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Picture } from './ui/Picture';
import type { ImageKey } from '../data/images';

interface Props { before: ImageKey; after: ImageKey; alt: string; label?: string; ratio?: string }

/**
 * Before/after comparison. Drag, tap anywhere, or use the keyboard (←/→, Home/End) on
 * the handle, which is a proper slider for assistive technology.
 */
export function BeforeAfterSlider({ before, after, alt, label = 'Before and after comparison', ratio = '4 / 5' }: Props) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromX = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onDown = (e: PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  };
  const onMove = (e: PointerEvent) => dragging.current && setFromX(e.clientX);
  const onUp = () => (dragging.current = false);
  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') setPos((p) => Math.max(0, p - step));
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') setPos((p) => Math.min(100, p + step));
    else if (e.key === 'Home') setPos(0);
    else if (e.key === 'End') setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <figure className="m-0">
      <div
        ref={box}
        data-cursor="drag"
        className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden"
        style={{ aspectRatio: ratio }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <Picture image={after} alt={`After: ${alt}`} sizes="(min-width: 1024px) 50vw, 100vw" fill className="absolute inset-0" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Picture image={before} alt={`Before: ${alt}`} sizes="(min-width: 1024px) 50vw, 100vw" fill className="absolute inset-0" />
        </div>
        <span className="pointer-events-none absolute left-4 top-4 bg-ink/80 px-2.5 py-1 font-mono text-label uppercase text-canvas">Before</span>
        <span className="pointer-events-none absolute right-4 top-4 bg-canvas/90 px-2.5 py-1 font-mono text-label uppercase text-ink">After</span>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-canvas shadow-[0_0_0_1px_rgba(0,0,0,0.08)]" style={{ left: `${pos}%` }} />
        <div
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% before image shown`}
          onKeyDown={onKey}
          className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-canvas text-ink shadow-soft transition-transform hover:scale-105 focus-visible:scale-105"
          style={{ left: `${pos}%` }}
        >
          <MoveHorizontal className="h-5 w-5" aria-hidden />
        </div>
      </div>
    </figure>
  );
}
