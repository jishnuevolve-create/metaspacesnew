import { useEffect } from 'react';
import { setScrollLocked } from '../services/smoothScroll';

/** Locks page scroll while `locked` is true (mobile menu, dialogs). */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    setScrollLocked(true);
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      setScrollLocked(false);
    };
  }, [locked]);
}
