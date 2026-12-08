// ريندر الإعلان لـ MP4: node render.mjs
// خيارات: --frames=0-100 (جزء بس) | --stills=1,7.5,20 (صور PNG لثواني معينة) | --workers=4
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright')); }

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'out');
const FRAMES = path.join(OUT, 'frames');
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${server.address().port}/index.html?render=1`;

const browser = await chromium.launch();
async function newPage() {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(URL_);
  await page.evaluate(() => window.ready);
  return page;
}

fs.mkdirSync(OUT, { recursive: true });

if (arg('stills')) {
  const page = await newPage();
  for (const s of arg('stills').split(',')) {
    await page.evaluate((t) => window.seek(t), parseFloat(s));
    await page.screenshot({ path: path.join(OUT, `still-${s}s.png`) });
    console.log('still', s);
  }
} else {
  const { DURATION, FPS } = await (await newPage()).evaluate(() => ({ DURATION: window.DURATION, FPS: window.FPS }));
  const total = Math.round(DURATION * FPS);
  let [a, b] = (arg('frames') || `0-${total - 1}`).split('-').map(Number);
  fs.rmSync(FRAMES, { recursive: true, force: true });
  fs.mkdirSync(FRAMES, { recursive: true });
  const workers = parseInt(arg('workers') || Math.max(1, os.cpus().length), 10);
  let next = a, done = 0;
  const t0 = Date.now();
  await Promise.all(Array.from({ length: workers }, async () => {
    const page = await newPage();
    while (next <= b) {
      const f = next++;
      await page.evaluate((t) => window.seek(t), f / FPS);
      await page.screenshot({ path: path.join(FRAMES, `${String(f).padStart(5, '0')}.png`) });
      if (++done % 60 === 0) console.log(`${done}/${b - a + 1} frames (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
    }
  }));
  console.log('encoding…');
  const mp4 = path.join(OUT, 'burj-al-aali-ad.mp4');
  const r = spawnSync('ffmpeg', [
    '-y', '-framerate', String(FPS), '-start_number', String(a), '-i', path.join(FRAMES, '%05d.png'),
    '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000', // مسار صوت فاضي (صامت)
    '-map', '0:v', '-map', '1:a', '-shortest',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
    '-r', String(FPS), '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', mp4,
  ], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(1);
  if (!process.argv.includes('--keep-frames')) fs.rmSync(FRAMES, { recursive: true, force: true });
  console.log('done →', mp4);
}
await browser.close();
server.close();
