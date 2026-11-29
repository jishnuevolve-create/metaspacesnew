/** JSON-LD builders. Only verified business facts are used — no ratings, awards or invented data. */
import { SITE } from '../config/site';
import { ALL_LOCALITIES } from '../data/locations';
import type { Faq } from '../data/faqs';

export const absoluteUrl = (path: string) => SITE.url + (path.startsWith('/') ? path : `/${path}`);

const BUSINESS_ID = `${SITE.url}/#business`;

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: SITE.name,
    alternateName: SITE.legalName,
    slogan: SITE.tagline,
    description:
      'Premium home interior design company in Bangalore offering modular kitchens, wardrobes, living room and bedroom interiors, and complete home interior execution.',
    url: `${SITE.url}/`,
    telephone: '+91-8618008947',
    email: SITE.email,
    parentOrganization: { '@type': 'Organization', name: SITE.parent },
    priceRange: '₹₹',
    image: absoluteUrl('/images/og-default.jpg'),
    logo: absoluteUrl('/images/logo.png'),
    hasMap: SITE.mapUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      postalCode: SITE.address.postalCode,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    areaServed: ['Bangalore', ...ALL_LOCALITIES],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: SITE.hours.opens,
      closes: SITE.hours.closes,
    },
    sameAs: [SITE.social.facebook, SITE.social.instagram],
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: absoluteUrl('/images/logo.png'),
    parentOrganization: { '@type': 'Organization', name: SITE.parent },
    contactPoint: { '@type': 'ContactPoint', telephone: '+91-8618008947', email: SITE.email, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['en'] },
    sameAs: [SITE.social.facebook, SITE.social.instagram],
  };
}

export function websiteSchema() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: `${SITE.url}/` };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function serviceSchema(opts: { name: string; serviceType: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: 'Bangalore' },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
