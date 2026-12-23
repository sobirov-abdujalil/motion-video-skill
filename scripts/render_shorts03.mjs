// Shorts 03 render: audio kesish (415.32–450.42) + SFX mix (peak −2 dB) + kadr-kadr PNG → H.264
// Ishlatish: node scripts/render_shorts03.mjs [fromFrame] [toFrame] [outFile]
import { chromium } from 'playwright-core';
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TMP = path.join(ROOT, 'output', 'tmp');
fs.mkdirSync(TMP, { recursive: true });
const FPS = 30, DUR = 35.1, W = 1080, H = 1920;
const TOTAL = Math.round(FPS * DUR); // 1053
const A0 = 415.32, A1 = 450.42;
const from = Number(process.argv[2] || 0);
const to = Number(process.argv[3] || TOTAL);
const outFile = process.argv[4] || path.join(ROOT, 'output', 'shorts_03_import.mp4');

/* ---- 1) Matn tekshiruvi (toza o'zbek lotin) ---- */
const FORBIDDEN_CHARS = /[əıİşŞçÇğĞöÖüÜåÅāĀēĒ]|[\u0400-\u04FF]/;
const FORBIDDEN_WORDS = /\b(milyon|som|xam|xos|bolib|qilingizge|istemal|jamgarish|multiplicator|kupaytiruvche|sizip|qolgen|qarakungi|kettibir|jamgarasiz|oilab|addi|dokange|bazarge|kechak|kafege|yasharip|qoyimaisiz|tushunte|buna|qosumche|memlekat|iqtisadiat|daraamad|tasavur)\b/i;
const subsRaw = fs.readFileSync(path.join(ROOT, 'src', 'shorts03_subs.js'), 'utf8');
const subs = JSON.parse(subsRaw.slice(subsRaw.indexOf('['), subsRaw.lastIndexOf(']') + 1));
const htmlText = fs.readFileSync(path.join(ROOT, 'src', 'shorts03.html'), 'utf8').replace(/<[^>]+>/g, ' ');
let bad = false;
for (const c of subs) {
  if (FORBIDDEN_CHARS.test(c.text) || FORBIDDEN_WORDS.test(c.text)) { console.error('BUZUQ SUB:', c.id, c.text); bad = true; }
}
if (FORBIDDEN_CHARS.test(htmlText)) { console.error('HTML da taqiqlangan harf topildi'); bad = true; }
if (bad) { console.error("Validatsiya muvaffaqiyatsiz — render to'xtatildi"); process.exit(1); }
console.log(`Matn tekshiruvi OK | subtitrlar: ${subs.length} | oraliq: ${subs[0].start}–${subs.at(-1).end}s`);

/* ---- 2) SFX sintezi ---- */
const SR = 48000;
const N = Math.round(SR * DUR);
function whoosh(dur = 0.62) {
  const n = Math.round(SR * dur);
  const out = new Float32Array(n);
  let low = 0, band = 0, seed = 12345;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };
  for (let i = 0; i < n; i++) {
    const t = i / SR, u = t / dur;
    const fc = 320 + 2300 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 1.5);
    const f = 2 * Math.sin(Math.PI * Math.min(fc, 7000) / SR);
    const x = rnd();
    low += f * band;
    const high = x - low - 0.85 * band;
    band += f * high;
    const env = Math.pow(Math.sin(Math.PI * u), 1.7) * (0.75 + 0.25 * Math.sin(2 * Math.PI * 2.2 * t));
    out[i] = band * env * 0.85;
  }
  return out;
}
function pop(f0 = 520, f1 = 170, dur = 0.2) {
  const n = Math.round(SR * dur);
  const out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const fr = f1 + (f0 - f1) * Math.exp(-t * 22);
    ph += (2 * Math.PI * fr) / SR;
    out[i] = Math.sin(ph) * (1 - Math.exp(-t * 900)) * Math.exp(-t * 26) * 0.9;
  }
  return out;
}
function chime(dur = 1.15, base = 880) {
  const n = Math.round(SR * dur);
  const out = new Float32Array(n);
  const parts = [[1, 0.6, 4.4], [1.4983, 0.34, 5.2], [2, 0.16, 6.5], [3.0, 0.08, 8.0]];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let v = 0;
    for (const [mul, amp, dec] of parts) v += amp * Math.exp(-t * dec) * Math.sin(2 * Math.PI * base * mul * t + 0.3 * Math.sin(2 * Math.PI * 4.5 * t));
    out[i] = v * (1 - Math.exp(-t * 700)) * 0.55;
  }
  return out;
}
const L = new Float32Array(N), R = new Float32Array(N);
function place(buf, t0, gain = 1, pan = 0) {
  const start = Math.round(t0 * SR);
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4);
  const gr = gain * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < buf.length; i++) {
    const j = start + i;
    if (j < 0 || j >= N) continue;
    L[j] += buf[i] * gl; R[j] += buf[i] * gr;
  }
}
const W_ = whoosh(), P = pop(), P2 = pop(640, 210, 0.18), PL = pop(380, 120, 0.26), C = chime(), C2 = chime(0.95, 1174.7);
// S1 Hook
place(W_, 0.05, 0.85, -0.1); place(P, 0.35, 0.65, -0.2); place(C2, 1.2, 0.45, 0.15);
// S2 Image / badge
place(W_, 2.55, 0.8, 0.1); place(PL, 4.25, 0.75, 0); place(P, 4.35, 0.45, 0.2);
// S3 Comparison
place(W_, 6.1, 0.8, -0.1); place(P, 6.4, 0.6, -0.25); place(P2, 8.75, 0.6, 0.25); place(C, 10.0, 0.55, 0);
// S4 Flow
place(W_, 12.1, 0.85, 0); place(P, 13.7, 0.55, -0.2); place(P2, 14.5, 0.5, 0.2); place(PL, 15.85, 0.8, 0); place(C, 16.7, 0.6, 0.1);
// S5 Kinetic
place(W_, 17.6, 0.85, -0.1); place(P, 18.55, 0.55, -0.2); place(P2, 18.95, 0.55, 0.2); place(P, 19.4, 0.65, 0); place(W_, 20.15, 0.75, 0.1); place(C2, 21.5, 0.45, 0.15);
// S6 Cards
place(W_, 23.2, 0.8, 0); place(P, 23.6, 0.6, -0.25); place(C, 26.7, 0.5, 0.1); place(W_, 28.45, 0.7, -0.1); place(P, 28.55, 0.6, 0.2); place(P2, 29.8, 0.65, 0);
// S7 CTA
place(W_, 31.1, 0.8, 0.1); place(P, 31.5, 0.55, -0.2); place(C2, 32.4, 0.6, 0.15); place(P, 33.2, 0.45, 0.2);

function writeWav(file, l, r) {
  const data = Buffer.alloc(44 + l.length * 4);
  data.write('RIFF', 0); data.writeUInt32LE(36 + l.length * 4, 4); data.write('WAVE', 8);
  data.write('fmt ', 12); data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22);
  data.writeUInt32LE(SR, 24); data.writeUInt32LE(SR * 4, 28); data.writeUInt16LE(4, 32); data.writeUInt16LE(16, 34);
  data.write('data', 36); data.writeUInt32LE(l.length * 4, 40);
  for (let i = 0; i < l.length; i++) {
    const a = Math.tanh(l[i] * 1.1) / 1.1, b = Math.tanh(r[i] * 1.1) / 1.1;
    data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(a * 32767))), 44 + i * 4);
    data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(b * 32767))), 46 + i * 4);
  }
  fs.writeFileSync(file, data);
}
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = 0.92 / (peak || 1);
for (let i = 0; i < N; i++) { L[i] *= norm; R[i] *= norm; }
const busPath = path.join(TMP, 'shorts03_sfx_bus.wav');
writeWav(busPath, L, R);
console.log('sfx_bus yozildi, xom peak:', peak.toFixed(3));

/* ---- 3) Audio mikslash: kesish + fade + peak −2 dB ---- */
function runFF(args) {
  const r = spawnSync('ffmpeg', args, { encoding: 'utf8' });
  if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); }
  return r;
}
const mix0 = path.join(TMP, 'shorts03_mix0.wav');
const mixPath = path.join(TMP, 'shorts03_mix.wav');
const fc = [
  `[0:a]atrim=start=${A0}:end=${A1},asetpts=PTS-STARTPTS,aresample=48000,pan=stereo|c0=c0|c1=c0,volume=-1dB,afade=t=in:st=0:d=0.08,afade=t=out:st=${(DUR - 0.08).toFixed(2)}:d=0.08[voice]`,
  '[1:a]volume=0.10[sfx]',
  '[voice][sfx]amix=inputs=2:duration=longest:normalize=0[mix]'
].join(';');
runFF(['-hide_banner', '-loglevel', 'error', '-y', '-i', path.join(ROOT, 'audio', 'audio.mp3'), '-i', busPath,
  '-filter_complex', fc, '-map', '[mix]', '-t', String(DUR), '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le', mix0]);
// peak o'lchash
const det = spawnSync('ffmpeg', ['-hide_banner', '-i', mix0, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
const m = /max_volume:\s*(-?[\d.]+) dB/.exec(det.stderr || '');
const peakDb = m ? Number(m[1]) : 0;
const gainDb = -2.0 - peakDb;
console.log(`mix0 peak: ${peakDb} dB → tuzatish: ${gainDb.toFixed(2)} dB (maqsad −2.0 dB)`);
runFF(['-hide_banner', '-loglevel', 'error', '-y', '-i', mix0, '-af', `volume=${gainDb.toFixed(2)}dB`, '-t', String(DUR), '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le', mixPath]);
const det2 = spawnSync('ffmpeg', ['-hide_banner', '-i', mixPath, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
console.log((det2.stderr || '').split('\n').filter((x) => /mean_volume|max_volume/.test(x)).join('\n'));

/* ---- 4) Kadr-kadr render ---- */
const browser = await chromium.launch({
  headless: true,
  args: ['--force-device-scale-factor=1', '--hide-scrollbars', '--disable-lcd-text']
});
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('[pageerror]', e.message));
await page.goto(new URL('file:///' + path.join(ROOT, 'src', 'shorts03.html').replace(/\\/g, '/')).href);
await page.waitForFunction('window.__ready === true || !!window.__error', null, { timeout: 30000 });
const err = await page.evaluate(() => window.__error || null);
if (err) { console.error('PAGE ERROR:', err); await browser.close(); process.exit(1); }
const meta = await page.evaluate(() => window.__meta);
console.log('meta:', JSON.stringify(meta));
const cdp = await page.context().newCDPSession(page);

const vf = 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=bicubic,format=yuv420p';
const args = [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(FPS), '-i', '-',
  '-i', mixPath,
  '-map', '0:v:0', '-map', '1:a:0',
  '-vf', vf,
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-profile:v', 'high', '-level', '4.2',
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
