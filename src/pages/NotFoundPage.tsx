import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { ButtonLink } from '../components/ui/Button';
import { SERVICES } from '../data/services';
import { CONSULTATION_PATH, ESTIMATOR_PATH } from '../data/navigation';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found | Metaspaces" description="The page you were looking for could not be found." path="/404.html" noindex />
      <section className="shell grid min-h-[70vh] content-center py-24">
        <p className="label-accent">Error 404</p>
        <h1 className="mt-5 max-w-3xl text-display-lg">This room hasn't been designed yet.</h1>
        <p className="mt-6 max-w-prose text-[17px] text-muted">The page you were looking for has moved or doesn't exist. Try one of these instead:</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink to="/" arrow>Back to home</ButtonLink>
          <ButtonLink to={ESTIMATOR_PATH} variant="outline">Interior Price Estimator</ButtonLink>
          <ButtonLink to={CONSULTATION_PATH} variant="outline">Book Free Consultation</ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {SERVICES.map((s) => <li key={s.slug}><Link to={s.path} className="link-underline text-accent-ink">{s.name}</Link></li>)}
        </ul>
      </section>
    </>
  );
}
