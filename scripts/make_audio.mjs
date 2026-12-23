// SFX sintezi (whoosh / pop / chime / tick) + asosiy nutq bilan mikslash.
// Natija: output/tmp/sfx_bus.wav (35.0 s), output/tmp/mix.wav (35.0 s, 48 kHz stereo)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TMP = path.join(ROOT, 'output', 'tmp');
fs.mkdirSync(TMP, { recursive: true });
const SR = 48000;
const DUR = 35.0;
const N = Math.round(SR * DUR);

// ---- SFX generatorlari (mono, [-1..1]) ----
function whoosh(dur = 0.62) {
  const n = Math.round(SR * dur);
  const out = new Float32Array(n);
  let low = 0, band = 0;
  let seed = 12345;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };
  for (let i = 0; i < n; i++) {
    const t = i / SR, u = t / dur;
    const fc = 320 + 2300 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 1.5);
    const f = 2 * Math.sin(Math.PI * Math.min(fc, 7000) / SR);
    const q = 0.85;
    const x = rnd();
    low += f * band;
    const high = x - low - q * band;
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
    const env = (1 - Math.exp(-t * 900)) * Math.exp(-t * 26);
    out[i] = Math.sin(ph) * env * 0.9;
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
    for (const [mul, amp, dec] of parts) {
      v += amp * Math.exp(-t * dec) * Math.sin(2 * Math.PI * base * mul * t + 0.3 * Math.sin(2 * Math.PI * 4.5 * t));
    }
    const env = (1 - Math.exp(-t * 700));
    out[i] = v * env * 0.55;
  }
  return out;
}
function tick(freq = 1400, dur = 0.07) {
  const n = Math.round(SR * dur);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    out[i] = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 75) * 0.7;
  }
  return out;
}

// ---- Bus ----
const L = new Float32Array(N), R = new Float32Array(N);
function place(buf, t0, gain = 1, pan = 0) {
  const start = Math.round(t0 * SR);
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4);
  const gr = gain * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < buf.length; i++) {
    const j = start + i;
    if (j < 0 || j >= N) continue;
    L[j] += buf[i] * gl;
    R[j] += buf[i] * gr;
  }
}
const W = whoosh(), P = pop(), P2 = pop(640, 210, 0.18), C = chime(), C2 = chime(0.95, 1174.7), T = tick();

// Intro
place(W, 0.08, 0.85, -0.1);
place(C2, 1.1, 0.5, 0.15);
place(W, 3.34, 0.8, 0.1);
place(P, 5.44, 0.7, -0.2);
place(C, 5.62, 0.5, 0.2);
place(W, 6.74, 0.8, -0.1);
place(P, 7.74, 0.55, -0.25);
place(P2, 7.9, 0.55, 0.25);
place(C2, 8.6, 0.55, 0.1);
// Audio bo'limi
place(W, 9.94, 0.9, 0);
[10.9, 11.25, 11.65, 12.05, 12.45, 12.85, 13.18].forEach((t, i) => place(tick(1050 + i * 95), t, 0.34 + i * 0.035, (i % 2 ? 0.2 : -0.2)));
place(C, 13.3, 0.75, 0);
place(P, 13.64, 0.55, -0.25);
place(P2, 13.86, 0.55, 0.25);
place(W, 14.84, 0.8, -0.1);
place(P, 15.82, 0.5, -0.2);
place(P2, 16.14, 0.5, 0.2);
place(W, 18.24, 0.8, 0.1);
place(P, 18.92, 0.55, 0);
place(C2, 19.95, 0.42, 0.15);
place(W, 21.24, 0.8, -0.1);
place(C, 23.5, 0.6, 0.1);
place(P, 23.56, 0.45, -0.25);
place(P2, 23.74, 0.45, 0.25);
place(W, 24.54, 0.8, 0);
place(P, 25.02, 0.55, -0.3);
place(P2, 25.52, 0.55, 0.15);
place(P, 26.04, 0.55, -0.15);
place(P2, 26.94, 0.55, 0.3);
place(C, 27.52, 0.5, 0);
place(W, 28.24, 0.8, 0.1);
place(P, 30.04, 0.5, 0);
place(C2, 30.08, 0.6, 0.15);
place(P2, 30.22, 0.45, -0.2);
place(W, 31.24, 0.8, -0.1);
place(P, 31.88, 0.5, -0.25);
place(P2, 32.34, 0.5, 0.2);
place(P, 33.04, 0.55, 0);
place(C, 33.94, 0.75, 0.1);
place(P2, 34.42, 0.45, -0.15);

// Soft clip + WAV yozish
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
const busPath = path.join(TMP, 'sfx_bus.wav');
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = 0.92 / peak;
for (let i = 0; i < N; i++) { L[i] *= norm; R[i] *= norm; }
writeWav(busPath, L, R);
console.log('sfx_bus.wav yozildi, xom peak:', peak.toFixed(3), '→ normallashgan 0.92');

// ---- FFmpeg mikslash ----
const mixPath = path.join(TMP, 'mix.wav');
const fc = [
  "[0:a]atrim=start=0:end=25,asetpts=PTS-STARTPTS,aresample=48000,pan=stereo|c0=c0|c1=c0,volume=-1dB,afade=t=in:st=0:d=0.04,afade=t=out:st=24.62:d=0.38,adelay=10000|10000[voice]",
  "[1:a]volume=0.10[sfx]",
  "[voice][sfx]amix=inputs=2:duration=longest:normalize=0[mix]"
].join(';');
const args = ['-hide_banner', '-loglevel', 'error', '-y', '-i', path.join(ROOT, 'audio', 'audio.mp3'), '-i', busPath,
  '-filter_complex', fc, '-map', '[mix]', '-t', String(DUR), '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le', mixPath];
const r = spawnSync('ffmpeg', args, { encoding: 'utf8' });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-of', 'default=nw=1', mixPath], { encoding: 'utf8' });
console.log(probe.stdout.trim());
const vol = spawnSync('ffmpeg', ['-hide_banner', '-i', mixPath, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
console.log((vol.stderr || '').split('\n').filter((x) => /mean_volume|max_volume/.test(x)).join('\n'));
