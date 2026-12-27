/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { PUBLIC_PRERENDER_PATHS, resolveSeoForRoute } from './lib/seoConfig.js';

export { PUBLIC_PRERENDER_PATHS, resolveSeoForRoute };

export function renderRoute(pathname = '/') {
  return renderToString(
    <StrictMode>
      <App ssrPath={pathname} />
    </StrictMode>
  );
}
