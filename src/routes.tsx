import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { PAGES } from './data/pages';
import { SERVICES } from './data/services';
import { PROJECTS, projectPath } from './data/projects';

// Route-based code splitting: each page is its own chunk.
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const LocationsPage = lazy(() => import('./pages/LocationsPage'));
const EstimatorPage = lazy(() => import('./pages/EstimatorPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ConsultationPage = lazy(() => import('./pages/ConsultationPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />
        <Route path={PAGES.about.path} element={<AboutPage />} />
        <Route path={PAGES.services.path} element={<ServicesPage />} />
        {SERVICES.map((s) => (
          <Route key={s.slug} path={s.path} element={<ServicePage slug={s.slug} />} />
        ))}
        <Route path={PAGES.projects.path} element={<ProjectsPage />} />
        <Route path="/projects/:file" element={<ProjectPage />} />
        <Route path={PAGES.testimonials.path} element={<TestimonialsPage />} />
        <Route path={PAGES.locations.path} element={<LocationsPage />} />
        <Route path={PAGES.estimator.path} element={<EstimatorPage />} />
        <Route path={PAGES.faq.path} element={<FaqPage />} />
        <Route path={PAGES.contact.path} element={<ContactPage />} />
        <Route path={PAGES.consultation.path} element={<ConsultationPage />} />
        <Route path={PAGES.privacy.path} element={<LegalPage kind="privacy" />} />
        <Route path={PAGES.terms.path} element={<LegalPage kind="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

/** Every URL that is prerendered to a static .html file (also feeds sitemap.xml). */
export function prerenderRoutes() {
  const pages = Object.values(PAGES).map((p) => ({ path: p.path, priority: p.priority, changefreq: 'changefreq' in p ? p.changefreq : 'monthly' }));
  const projects = PROJECTS.map((p) => ({ path: projectPath(p.slug), priority: 0.6, changefreq: 'monthly' as const }));
  return [...pages, ...projects];
}
