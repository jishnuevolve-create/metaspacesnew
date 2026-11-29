import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { whatsappUrl, telUrl } from '../../services/whatsapp';
import { CONSULTATION_PATH, ESTIMATOR_PATH } from '../../data/navigation';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { cn } from '../../utils/cn';

/**
 * Persistent contact options:
 *  - Desktop/tablet: floating WhatsApp button (bottom-right).
 *  - Mobile: sticky bottom bar with Call · WhatsApp · Estimate · Consultation,
 *    shown once the visitor scrolls past the first screen.
 */
export function ContactDock() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();
  const onEstimator = pathname === ESTIMATOR_PATH;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-placement="floating"
        aria-label="Chat with Metaspaces on WhatsApp"
        initial={false}
        animate={{ scale: visible ? 1 : 0.9, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className={cn(
          'fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#1f8f57] text-white shadow-soft transition-transform hover:scale-105 md:inline-flex',
          !visible && 'pointer-events-none',
        )}
        tabIndex={visible ? 0 : -1}
      >
        <WhatsAppIcon className="h-7 w-7" />
      </motion.a>

      {/* The estimator has its own sticky step bar on mobile, so the dock steps aside there. */}
      {!onEstimator && <nav
        aria-label="Quick contact"
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-transform duration-500 ease-studio md:hidden',
          visible ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <ul className="grid grid-cols-4">
          <DockItem href={telUrl} label="Call" placement="mobile-dock"><Phone className="h-5 w-5" aria-hidden /></DockItem>
          <DockItem href={whatsappUrl()} label="WhatsApp" external placement="mobile-dock"><WhatsAppIcon className="h-5 w-5 text-[#1f8f57]" /></DockItem>
          <li>
            <Link to={ESTIMATOR_PATH} aria-current={onEstimator ? 'page' : undefined} className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-ink">
              <Calculator className="h-5 w-5" aria-hidden /> Estimate
            </Link>
          </li>
          <li>
            <Link to={CONSULTATION_PATH} className="flex h-16 flex-col items-center justify-center bg-accent px-1 text-center text-[12px] font-semibold leading-tight text-white">
              Free<br />Consultation
            </Link>
          </li>
        </ul>
      </nav>}
    </>
  );
}

function DockItem({ href, label, children, external, placement }: { href: string; label: string; children: React.ReactNode; external?: boolean; placement: string }) {
  return (
    <li>
      <a
        href={href}
        data-placement={placement}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-ink"
      >
        {children}
        {label}
      </a>
    </li>
  );
}
