// Renders video/frames/*.jpg and video/cues.json by stepping scene.js's clock.
// Usage: node video/render.mjs [--from 0] [--to 30] [--fps 30] [--only 1.5,13.4]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const fps = +arg('fps', 30), from = +arg('from', 0), to = +arg('to', 30);
const only = arg('only', '') ? arg('only').split(',').map(Number) : null;
const outDir = path.join(dir, only ? 'stills' : 'frames');
fs.mkdirSync(outDir, { recursive: true });

const types = { '.html': 'text/html', '.js': 'text/javascript' };
const server = http.createServer((req, res) => {
  const p = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(dir) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on('console', m => { if (m.type() === 'error') console.error('page:', m.text()); });
page.on('pageerror', e => console.error('pageerror:', e.message));
await page.goto(`http://127.0.0.1:${port}/index.html?render`);
await page.waitForFunction(() => window.sceneReady, null, { timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
fs.writeFileSync(path.join(dir, 'cues.json'), JSON.stringify(await page.evaluate(() => window.cues()), null, 1));

const times = only || Array.from({ length: Math.round((to - from) * fps) }, (_, i) => from + i / fps);
const t0 = Date.now();
for (const [n, t] of times.entries()) {
  const url = await page.evaluate(tt => { window.renderAt(tt); return document.querySelector('canvas').toDataURL('image/jpeg', 0.93); }, t);
  const name = only ? `still-${t.toFixed(2)}.jpg` : `f${String(Math.round(t * fps)).padStart(4, '0')}.jpg`;
  fs.writeFileSync(path.join(outDir, name), Buffer.from(url.split(',')[1], 'base64'));
  if (n % 30 === 0) console.log(`t=${t.toFixed(2)} ${((Date.now() - t0) / (n + 1)).toFixed(0)} ms/frame`);
}
await browser.close();
server.close();
