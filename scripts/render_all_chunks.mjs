// To'liq darsni chunklab render qiladi (60 s = 1800 kadr), parallel (default 4 oqim),
// keyin ff concat (copy) + yakuniy audio mux.
// Ishlatish: node scripts/render_all_chunks.mjs [parallel] [--force]
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const TOTAL = Math.round(605.34 * FPS); // 18160
const CHUNK = 1800;
const PAR = Number(process.argv[2] || 4);
const FORCE = process.argv.includes('--force');
const dir = path.join(ROOT, 'output', 'tmp', 'chunks');
fs.mkdirSync(dir, { recursive: true });

const chunks = [];
for (let f = 0; f < TOTAL; f += CHUNK) {
  chunks.push({ from: f, to: Math.min(TOTAL, f + CHUNK), file: path.join(dir, `chunk_${String(f).padStart(5, '0')}.mp4`) });
}
console.log(`chunklar: ${chunks.length} ta, parallel: ${PAR}, jami kadr: ${TOTAL}`);

function runChunk(c) {
  return new Promise((resolve, reject) => {
    if (!FORCE && fs.existsSync(c.file) && fs.statSync(c.file).size > 100000) {
      console.log('SKIP (mavjud)', path.basename(c.file));
      return resolve();
    }
    console.log('START', path.basename(c.file), c.from, c.to);
    const cp = spawn(process.execPath, [path.join(ROOT, 'scripts', 'render_full.mjs'), String(c.from), String(c.to), c.file, 'png'], { stdio: 'inherit' });
    cp.on('close', (code) => {
      if (code !== 0) reject(new Error(`chunk ${c.file} kod ${code}`));
      else { console.log('DONE', path.basename(c.file)); resolve(); }
    });
    cp.on('error', reject);
  });
}

let idx = 0;
async function worker() {
  while (idx < chunks.length) {
    const c = chunks[idx++];
    await runChunk(c);
  }
}
await Promise.all(Array.from({ length: Math.min(PAR, chunks.length) }, worker));

// Concat (stream copy — barcha chunklar bir xil parametrda)
const listFile = path.join(dir, 'concat_list.txt');
fs.writeFileSync(listFile, chunks.map((c) => `file '${c.file.replace(/\\/g, '/')}'`).join('\n') + '\n');
const videoOnly = path.join(ROOT, 'output', 'tmp', 'video_only.mp4');
let r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', '-movflags', '+faststart', videoOnly], { encoding: 'utf8' });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
console.log('video_only.mp4 tayyor');

// Yakuniy mux: video copy + mix_full.wav -> AAC LC 48 kHz stereo 192k
const mix = path.join(ROOT, 'output', 'tmp', 'mix_full.wav');
const outFinal = path.join(ROOT, 'output', 'multiplikator_videodars.mp4');
r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', videoOnly, '-i', mix,
  '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-t', '605.34', '-movflags', '+faststart', outFinal], { encoding: 'utf8' });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
console.log('FINAL', outFinal, fs.statSync(outFinal).size, 'bytes');

const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,pix_fmt,profile,sample_rate,channels', '-of', 'default=noprint_wrappers=1', outFinal], { encoding: 'utf8' });
console.log(probe.stdout);
