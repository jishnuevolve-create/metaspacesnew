import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { IMAGES, bestUrl, srcSet, type ImageKey } from '../data/images';
import { useScrollLock } from '../hooks/useScrollLock';

export interface LightboxImage { image: ImageKey; alt: string }

interface Props {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  title?: string;
}

/**
 * Full-screen gallery: Esc closes, ←/→ move, swipe on touch, focus stays inside
 * the dialog and returns to the opener on close.
 */
export function Lightbox({ images, index, onClose, onIndex, title }: Props) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const go = (d: number) => onIndex(((index ?? 0) + d + images.length) % images.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && dialogRef.current) {
        const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button'));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus?.();
    };
  }, [open, index, images.length, onClose, onIndex]);

  const current = open ? images[index!] : null;
  const many = images.length > 1;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={title ? `${title} — photo ${index! + 1} of ${images.length}` : 'Photo viewer'}
          className="fixed inset-0 z-[95] flex flex-col bg-umber/95 text-canvas backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null || !many) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) onIndex((index! + (dx < 0 ? 1 : -1) + images.length) % images.length);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <p className="font-mono text-label uppercase text-canvas/70">
              {title && <span className="mr-3 text-canvas">{title}</span>}
              {index! + 1} / {images.length}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo viewer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-canvas/25 hover:bg-canvas/10">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={current.image}
                src={bestUrl(current.image, 1440)}
                srcSet={srcSet(current.image)}
                sizes="90vw"
                width={IMAGES[current.image].width}
                height={IMAGES[current.image].height}
                alt={current.alt}
                className="max-h-full max-w-full object-contain shadow-soft"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            {many && (
              <>
                <button type="button" onClick={() => onIndex((index! - 1 + images.length) % images.length)} aria-label="Previous photo" className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-canvas/25 hover:bg-canvas/10 md:inline-flex">
                  <ChevronLeft className="h-6 w-6" aria-hidden />
                </button>
                <button type="button" onClick={() => onIndex((index! + 1) % images.length)} aria-label="Next photo" className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-canvas/25 hover:bg-canvas/10 md:inline-flex">
                  <ChevronRight className="h-6 w-6" aria-hidden />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
