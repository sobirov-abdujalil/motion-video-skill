// To'liq dars chunk renderi: Playwright Chromium + CDP screenshot -> ffmpeg (video-only chunk)
// Ishlatish: node scripts/render_full.mjs [fromFrame] [toFrame] [outFile] [png|jpeg]
//   fromFrame/toFrame — mutlaq kadr raqamlari (30 fps): t = frame / 30
// Chunklar bir xil parametrda kodlanadi, keyin concat demuxer bilan birlashtiriladi.
import { chromium } from 'playwright-core';
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const v = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'validate_plan.mjs')], { stdio: 'inherit' });
if (v.status !== 0) { console.error("Validatsiya muvaffaqiyatsiz — render to'xtatildi"); process.exit(1); }
const FPS = 30, W = 1920, H = 1080;
const TOTAL = Math.round(605.34 * FPS); // 18160 kadr
const from = Number(process.argv[2] || 0);
const to = Number(process.argv[3] || TOTAL);
const outFile = process.argv[4] || path.join(ROOT, 'output', 'tmp', 'chunks', 'chunk_0000.mp4');
const fmt = process.argv[5] || 'png';
fs.mkdirSync(path.dirname(outFile), { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ['--force-device-scale-factor=1', '--hide-scrollbars', '--disable-lcd-text']
});
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('[pageerror]', e.message));
await page.goto(pathToFileURL(path.join(ROOT, 'src', 'full.html')).href);
await page.waitForFunction('window.__ready === true || !!window.__error', null, { timeout: 60000 });
const err = await page.evaluate(() => window.__error || null);
if (err) { console.error('PAGE ERROR:', err); await browser.close(); process.exit(1); }
const cdp = await page.context().newCDPSession(page);

const vf = 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=bicubic,format=yuv420p';
const inCodec = fmt === 'jpeg' ? ['-vcodec', 'mjpeg'] : ['-vcodec', 'png'];
const args = [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-f', 'image2pipe', ...inCodec, '-framerate', String(FPS), '-i', '-',
  '-map', '0:v:0',
  '-vf', vf,
  '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-profile:v', 'high', '-level', '4.1',
  '-r', String(FPS), '-pix_fmt', 'yuv420p',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-video_track_timescale', '30',
  '-t', String((to - from) / FPS), '-movflags', '+faststart', outFile
];
const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
ff.on('error', (e) => { console.error('ffmpeg spawn error', e); process.exit(1); });

const t0 = Date.now();
for (let i = from; i < to; i++) {
  const t = i / FPS;
  await page.evaluate((tt) => window.__seek(tt), t);
  const shot = fmt === 'jpeg'
    ? { format: 'jpeg', quality: 92, optimizeForSpeed: true, fromSurface: true }
    : { format: 'png', optimizeForSpeed: true, fromSurface: true };
  const { data } = await cdp.send('Page.captureScreenshot', shot);
  const buf = Buffer.from(data, 'base64');
  if (!ff.stdin.write(buf)) await new Promise((res) => ff.stdin.once('drain', res));
  const done = i - from + 1;
  if (done % 300 === 0 || i === to - 1) {
    const el = (Date.now() - t0) / 1000;
    console.log(`frame ${done}/${to - from} | t=${t.toFixed(2)}s | ${el.toFixed(1)}s | ${(done / el).toFixed(1)} fps`);
  }
}
ff.stdin.end();
const code = await new Promise((res) => ff.on('close', res));
await browser.close();
if (code !== 0) { console.error('ffmpeg exit code', code); process.exit(1); }
console.log('DONE', outFile, fs.statSync(outFile).size, 'bytes');
