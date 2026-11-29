import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppRoutes } from './routes';
import { captureAttribution } from './utils/attribution';
import { initAnalytics, initLinkTracking } from './services/analytics';
import { ROUTER_BASENAME } from './utils/paths';
import './styles/global.css';

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={ROUTER_BASENAME}>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

const root = document.getElementById('root')!;
// Prerendered pages hydrate; the dev server renders from scratch.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

captureAttribution();
initLinkTracking();
initAnalytics();
