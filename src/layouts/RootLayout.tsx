import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ContactDock } from '../components/layout/ContactDock';
import { trackPageView } from '../services/analytics';
import { ENV } from '../config/env';

export function RootLayout() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  // Scroll restoration for client-side navigation + virtual page views.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    // Wait a tick so Helmet has updated document.title.
    const t = setTimeout(() => trackPageView(pathname), 50);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      {ENV.previewMode && (
        <p className="bg-ink px-4 py-2 text-center text-[12.5px] text-canvas">
          Preview of the new Metaspaces website. Forms don't send from this copy — visit metaspaces.in to contact us.
        </p>
      )}
      <Header />
      <motion.main
        id="main"
        key={pathname}
        initial={first.current ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        tabIndex={-1}
        className="outline-none"
      >
        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer />
      <ContactDock />
    </MotionConfig>
  );
}
