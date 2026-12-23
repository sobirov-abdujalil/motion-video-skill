// Frame-accurate render: Playwright Chromium + CDP PNG → ffmpeg (H.264 yuv420p + AAC)
// Ishlatish: node scripts/render.mjs [fromFrame] [toFrame] [outFile]
import { chromium } from 'playwright-core';
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Render oldidan reja va subtitrlar avtomatik tekshiriladi
const v = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'validate_plan.mjs')], { stdio: 'inherit' });
if (v.status !== 0) { console.error("Validatsiya muvaffaqiyatsiz — render to'xtatildi"); process.exit(1); }
const FPS = 30, DUR = 35.0, W = 1920, H = 1080;
const TOTAL = Math.round(FPS * DUR);
const from = Number(process.argv[2] || 0);
const to = Number(process.argv[3] || TOTAL);
const outFile = process.argv[4] || path.join(ROOT, 'output', 'preview_30s.mp4');
const mixFile = path.join(ROOT, 'output', 'tmp', 'mix.wav');
if (!fs.existsSync(mixFile)) { console.error('mix.wav topilmadi — avval node scripts/make_audio.mjs'); process.exit(1); }

const browser = await chromium.launch({
  headless: true,
  args: ['--force-device-scale-factor=1', '--hide-scrollbars', '--disable-lcd-text']
});
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('[pageerror]', e.message));
await page.goto(pathToFileURL(path.join(ROOT, 'src', 'preview.html')).href);
await page.waitForFunction('window.__ready === true || !!window.__error', null, { timeout: 30000 });
const err = await page.evaluate(() => window.__error || null);
if (err) { console.error('PAGE ERROR:', err); await browser.close(); process.exit(1); }
const cdp = await page.context().newCDPSession(page);

const vf = 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=bicubic,format=yuv420p';
const args = [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(FPS), '-i', '-',
  '-i', mixFile,
  '-map', '0:v:0', '-map', '1:a:0',
  '-vf', vf,
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-profile:v', 'high', '-level', '4.1',
  '-r', String(FPS), '-pix_fmt', 'yuv420p',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
  '-t', String(DUR), '-movflags', '+faststart', outFile
];
const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
ff.on('error', (e) => { console.error('ffmpeg spawn error', e); process.exit(1); });

const t0 = Date.now();
for (let i = from; i < to; i++) {
  const t = i / FPS;
  await page.evaluate((tt) => window.__seek(tt), t);
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, fromSurface: true });
  const buf = Buffer.from(data, 'base64');
  if (!ff.stdin.write(buf)) await new Promise((res) => ff.stdin.once('drain', res));
  const done = i - from + 1;
  if (done % 150 === 0 || i === to - 1) {
    const el = (Date.now() - t0) / 1000;
    console.log(`frame ${done}/${to - from} | t=${t.toFixed(2)}s | ${el.toFixed(1)}s | ${(done / el).toFixed(1)} fps`);
  }
}
ff.stdin.end();
const code = await new Promise((res) => ff.on('close', res));
await browser.close();
if (code !== 0) { console.error('ffmpeg exit code', code); process.exit(1); }
console.log('DONE', outFile, fs.statSync(outFile).size, 'bytes');
