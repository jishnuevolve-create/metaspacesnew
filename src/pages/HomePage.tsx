import { Seo } from '../components/seo/Seo';
import { HOME_KEYWORDS, PAGES } from '../data/pages';
import { FAQS } from '../data/faqs';
import { businessSchema, breadcrumbSchema, organizationSchema, websiteSchema } from '../utils/seo';
import { srcSet } from '../data/images';
import { HomeHero, HERO_IMAGE, HERO_SIZES } from '../sections/home/HomeHero';
import { BrandIntro } from '../sections/home/BrandIntro';
import { ServicesShowcase } from '../sections/ServicesShowcase';
import { KitchenSpotlight } from '../sections/home/KitchenSpotlight';
import { SignatureProject } from '../sections/home/SignatureProject';
import { BeforeAfterSection } from '../sections/BeforeAfterSection';
import { PortfolioGrid } from '../sections/PortfolioGrid';
import { ProcessSection } from '../sections/ProcessSection';
import { WhySection } from '../sections/WhySection';
import { EstimatorTeaser } from '../sections/EstimatorTeaser';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { LocationsSection } from '../sections/LocationsSection';
import { FaqSection } from '../sections/FaqSection';
import { FinalCta } from '../sections/FinalCta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ButtonLink } from '../components/ui/Button';

export default function HomePage() {
  const meta = PAGES.home;
  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={meta.path}
        keywords={HOME_KEYWORDS}
        preloadImage={{ srcSet: srcSet(HERO_IMAGE), sizes: HERO_SIZES }}
        schema={[businessSchema(), organizationSchema(), websiteSchema(), breadcrumbSchema([{ name: 'Home', path: '/' }])]}
      />
      <HomeHero />
      <BrandIntro />
      <ServicesShowcase />
      <KitchenSpotlight />
      <SignatureProject />
      <BeforeAfterSection />
      <section aria-labelledby="portfolio-title" className="section">
        <div className="shell">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading label="Featured portfolio" title={<span id="portfolio-title">Every room, thoughtfully designed</span>} intro="We plan each space for the way you actually live — balancing aesthetics, storage and budget." />
            <ButtonLink to="/projects.html" variant="outline" arrow className="self-start lg:self-auto">View all projects</ButtonLink>
          </div>
          <PortfolioGrid limit={6} idPrefix="home-portfolio" />
        </div>
      </section>
      <ProcessSection />
      <WhySection />
      <EstimatorTeaser />
      <TestimonialsSection />
      <LocationsSection />
      <FaqSection faqs={FAQS.slice(0, 8)} />
      <FinalCta source="home-final-cta" />
    </>
  );
}
