// Builds one self-contained HTML page (demo mode, images embedded) for sharing a preview
// link without a server. Output: preview/burj-al-aali-preview.html
// Usage: npm run build:preview
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';

execSync('vite build --mode singlefile', {
  stdio: 'inherit',
  env: { ...process.env, VITE_SUPABASE_URL: '', VITE_SUPABASE_ANON_KEY: '' }, // always demo mode
});

let html = readFileSync('dist-preview/index.html', 'utf8');

// Embed every image under public/ and expose them to the app via window.__ASSETS__ (see src/lib/asset.js).
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(`${dir}/${f}`).isDirectory() ? walk(`${dir}/${f}`) : [`${dir}/${f}`]));
const assets = Object.fromEntries(walk('public').filter((f) => /\.(jpe?g|png)$/.test(f)).map((f) => [
  f.slice('public'.length),
  `data:${f.endsWith('.png') ? 'image/png' : 'image/jpeg'};base64,${readFileSync(f).toString('base64')}`,
]));
html = html.replace('<head>', `<head>\n<script>window.__ASSETS__=${JSON.stringify(assets)};</script>`);

mkdirSync('preview', { recursive: true });
writeFileSync('preview/burj-al-aali-preview.html', html);
console.log(`preview/burj-al-aali-preview.html (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
