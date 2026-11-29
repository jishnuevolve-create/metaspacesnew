import { SERVICES } from './services';

export interface NavItem { label: string; to: string; children?: { label: string; to: string; text?: string }[] }

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about.html' },
  {
    label: 'Services',
    to: '/services.html',
    children: [
      ...SERVICES.map((s) => ({ label: s.name, to: s.path, text: s.summary })),
      { label: 'All Services', to: '/services.html', text: 'Ceilings, lighting, pooja and TV units, partitions and execution.' },
    ],
  },
  { label: 'Projects', to: '/projects.html' },
  { label: 'Locations', to: '/locations.html' },
  { label: 'Contact', to: '/contact.html' },
];

export const ESTIMATOR_PATH = '/interior-price-estimator.html';
export const CONSULTATION_PATH = '/consultation.html';

export const FOOTER_COMPANY = [
  { label: 'About Metaspaces', to: '/about.html' },
  { label: 'Projects / Gallery', to: '/projects.html' },
  { label: 'Testimonials', to: '/testimonials.html' },
  { label: 'Bangalore Locations', to: '/locations.html' },
  { label: 'Interior Price Estimator', to: ESTIMATOR_PATH },
  { label: 'FAQ', to: '/faq.html' },
  { label: 'Free Consultation', to: CONSULTATION_PATH },
  { label: 'Contact', to: '/contact.html' },
];
