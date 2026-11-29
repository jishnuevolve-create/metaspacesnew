/**
 * Smooth inertial scrolling (Lenis) for mouse/trackpad users on desktop.
 * Touch devices keep native scrolling, and visitors who ask for reduced motion
 * get no smoothing at all. Native window scroll is still used underneath, so
 * framer-motion scroll effects, sticky positioning and anchors keep working.
 */
import type Lenis from 'lenis';

let lenis: Lenis | null = null;
let rafId = 0;

export async function initSmoothScroll() {
  if (typeof window === 'undefined' || lenis) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (reduce || !finePointer) return;

  const { default: LenisCtor } = await import('lenis');
  lenis = new LenisCtor({ duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 3.2), wheelMultiplier: 0.95 });
  document.documentElement.classList.add('lenis');
  const raf = (time: number) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);
}

export function destroySmoothScroll() {
  cancelAnimationFrame(rafId);
  lenis?.destroy();
  lenis = null;
  document.documentElement.classList.remove('lenis');
}

/** Pause/resume while a dialog or menu locks the page. */
export function setScrollLocked(locked: boolean) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

/** Scroll to an element or the top, smoothly when Lenis is active. */
export function scrollToTarget(target: Element | number, opts: { immediate?: boolean; offset?: number } = {}) {
  const offset = opts.offset ?? -88;
  if (lenis) {
    lenis.scrollTo(target as HTMLElement | number, { offset: typeof target === 'number' ? 0 : offset, immediate: opts.immediate });
    return;
  }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: opts.immediate ? 'auto' : 'smooth' });
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: opts.immediate ? 'auto' : 'smooth' });
}
