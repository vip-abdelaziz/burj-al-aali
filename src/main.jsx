import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build ships prerendered HTML inside #root (see scripts/prerender.mjs):
// hydrate it. Dev server and the single-file preview start empty: render normally.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
