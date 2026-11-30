// Server entry used only at build time (scripts/prerender.mjs).
// Renders the site with its default content to static HTML so search engines
// and first-time visitors see the full page before JavaScript loads.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
