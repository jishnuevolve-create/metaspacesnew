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
import { CollectionScroller } from '../sections/home/CollectionScroller';
import { ServicesMarquee } from '../sections/home/ServicesMarquee';
import { ProcessModel3D } from '../sections/home/ProcessModel3D';
import { WhySection } from '../sections/WhySection';
import { EstimatorTeaser } from '../sections/EstimatorTeaser';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { LocationsSection } from '../sections/LocationsSection';
import { FaqSection } from '../sections/FaqSection';
import { FinalCta } from '../sections/FinalCta';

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
      <ServicesMarquee />
      <BrandIntro />
      <ServicesShowcase />
      <KitchenSpotlight />
      <SignatureProject />
      <BeforeAfterSection />
      <CollectionScroller />
      <ProcessModel3D />
      <WhySection />
      <EstimatorTeaser />
      <TestimonialsSection />
      <LocationsSection />
      <FaqSection faqs={FAQS.slice(0, 8)} />
      <FinalCta source="home-final-cta" />
    </>
  );
}
