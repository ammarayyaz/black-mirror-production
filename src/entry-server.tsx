// Build-time only: renders a page to HTML so search engines get real text in
// the first response. Used by scripts/prerender.mjs; never shipped to browsers.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';

const tree = (url: string) => (
  <React.StrictMode>
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  </React.StrictMode>
);

// Pages are lazy-loaded. The first pass starts loading the page for this URL
// (and renders only the loading placeholder); once its module has arrived the
// second pass renders the full page in document order, with no streaming
// placeholders or inline scripts.
export async function render(url: string): Promise<string> {
  renderToString(tree(url));
  await Promise.all([
    import('./pages/ServicesPage'),
    import('./pages/ContactPage'),
    import('./pages/CareersPage'),
    import('./pages/NotFoundPage'),
    import('./pages/PortalLoginPage'),
  ]);
  await new Promise((resolve) => setImmediate(resolve));
  const html = renderToString(tree(url));
  if (html.includes('aria-busy="true"')) throw new Error(`prerender: ${url} still shows the loading placeholder`);
  return html;
}
