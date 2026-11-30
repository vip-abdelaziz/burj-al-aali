// Injects server-rendered HTML into dist/index.html after `vite build`.
// Usage (run by `npm run build`): vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.mjs
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const htmlPath = resolve('dist/index.html');
const ssrEntry = resolve('dist-ssr/entry-server.js');

const { render } = await import(pathToFileURL(ssrEntry).href);
const appHtml = render();

const template = readFileSync(htmlPath, 'utf8');
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}
if (appHtml.length < 1000) {
  throw new Error(`prerender: rendered HTML is unexpectedly small (${appHtml.length} chars)`);
}

writeFileSync(htmlPath, template.replace(placeholder, `<div id="root">${appHtml}</div>`));
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerender: injected ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`);
