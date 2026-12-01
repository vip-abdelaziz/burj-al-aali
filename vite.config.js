import { readFileSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Same rule as src/lib/supabase.js: a build with valid Supabase keys is a production build.
const hasSupabase = (env) =>
  /^https:\/\/.+\.supabase\.co/.test(env.VITE_SUPABASE_URL || '') && (env.VITE_SUPABASE_ANON_KEY || '').length > 20;

// `npm run build` → production build (dist/), deployed by Netlify.
// `npm run build:preview` → one self-contained HTML file (dist-preview/) for live artifact previews.
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env };
  // Demo admin accounts are compiled in only for demo builds (no Supabase keys).
  const demoAdmins = hasSupabase(env) ? [] : JSON.parse(readFileSync('src/data/demoAdmins.json', 'utf8'));
  return {
    plugins: [react(), ...(mode === 'singlefile' ? [viteSingleFile()] : [])],
    define: { __DEMO_ADMINS__: JSON.stringify(demoAdmins) },
    build: mode === 'singlefile' ? { outDir: 'dist-preview' } : {},
  };
});
