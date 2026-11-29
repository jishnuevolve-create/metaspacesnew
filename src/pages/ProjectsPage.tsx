import { Seo } from '../components/seo/Seo';
import { PAGES } from '../data/pages';
import { breadcrumbSchema } from '../utils/seo';
import { PageHero } from '../sections/PageHero';
import { PortfolioGrid } from '../sections/PortfolioGrid';
import { BeforeAfterSection } from '../sections/BeforeAfterSection';
import { FinalCta } from '../sections/FinalCta';

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Projects', path: PAGES.projects.path }];

export default function ProjectsPage() {
  const meta = PAGES.projects;
  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} schema={[breadcrumbSchema(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        label="Projects / Gallery"
        title="Our work across Bangalore"
        intro={
          <>
            <p>A selection of homes we've designed and delivered across Bangalore — modular kitchens, wardrobes, bedrooms, living rooms and complete interiors.</p>
            <p className="mt-3">Every project shown is delivered by the Metaspaces team. Book a free consultation to start yours.</p>
          </>
        }
      />
      <section className="section" aria-label="Project gallery">
        <div className="shell">
          <PortfolioGrid />
        </div>
      </section>
      <BeforeAfterSection title="Before & after" />
      <FinalCta source="projects" title="Book a free consultation with Metaspaces" intro="Share your home details and our design expert will follow up with ideas, space planning and a transparent estimate — no obligation." />
    </>
  );
}
