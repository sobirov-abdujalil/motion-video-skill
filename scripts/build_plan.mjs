import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLEAN_SUBS, PREVIEW_WORD_TIMES } from './clean_subs.mjs';
import { AUDIO_SCENES } from './scenes_audio.mjs';
import { INTRO_SCENES, OUTRO_SCENES } from './scenes_wrap.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AUDIO_OFFSET = 10.0;
const TOTAL = 605.34;
const LAYOUTS = ['kinetic', 'split', 'chart', 'flow', 'comparison'];
const FORBIDDEN_CHARS = /[əıİşŞçÇğĞöÖüÜåÅāĀēĒ]|[\u0400-\u04FF]/;
const FORBIDDEN_WORDS = /\b(milyon|som|xam|xos|bolib|qilingizge|istemal|jamgarish|multiplicator|kupaytiruvche|sizip|qolgen|qarakungi|kettibir|jamgarasiz|oilab|addi|dokange|bazarge|kechak|kafege|yasharip|qoyimaisiz|tushunte|buna|qosumche|memlekat|iqtisadiat|daraamad|daromadengizni)\b/i;

const round2 = (n) => Math.round(n * 100) / 100;
const ts = JSON.parse(fs.readFileSync(path.join(ROOT, 'timestamps.json'), 'utf8'));
const segs = ts.segments || ts;
if (segs.length !== CLEAN_SUBS.length) throw new Error(`Cue count mismatch: ${segs.length} vs ${CLEAN_SUBS.length}`);

// --- Subtitrlar (matn 100% toza o'zbek lotin; vaqtlar timestamps.json dan) ---
const subtitles = segs.map((s, i) => {
  const text = CLEAN_SUBS[i];
  let words;
  if (PREVIEW_WORD_TIMES[i]) {
    words = PREVIEW_WORD_TIMES[i].map(([w, a, b]) => ({ w, start: round2(a), end: round2(b) }));
    const joined = words.map((x) => x.w).join(' ');
    if (joined !== text) throw new Error(`Preview word mismatch at cue ${i}:\n${joined}\n${text}`);
  } else {
    const toks = text.split(/\s+/);
    const weights = toks.map((t) => Math.max(2, t.replace(/[^A-Za-z0-9']/g, '').length + 0.6));
    const sum = weights.reduce((a, b) => a + b, 0);
    const span = s.end - s.start;
    let acc = 0;
    words = toks.map((w, k) => {
      const a = s.start + (acc / sum) * span;
      acc += weights[k];
      const b = s.start + (acc / sum) * span;
      return { w, start: round2(a), end: round2(b) };
    });
  }
  return { id: i, start: round2(s.start), end: round2(s.end), text, words };
});

// --- Sahnlar ---
function mk(def, section, offset, idx) {
  const [id, a, b, layout, text_uz, animation, image] = def;
  const start = round2(a + offset), end = round2(b + offset);
  return { id, index: idx, section, start, end, duration: round2(end - start), layout, text_uz, animation, image };
}
const raw = [
  ...INTRO_SCENES.map((d) => ({ def: d, section: 'intro', offset: 0 })),
  ...AUDIO_SCENES.map((d) => ({ def: d, section: 'audio', offset: AUDIO_OFFSET })),
  ...OUTRO_SCENES.map((d) => ({ def: d, section: 'outro', offset: 0 }))
];
const scenes = raw.map((r, i) => mk(r.def, r.section, r.offset, i + 1));
for (const sc of scenes) {
  if (sc.section === 'audio') {
    sc.audio_start = round2(sc.start - AUDIO_OFFSET);
    sc.audio_end = round2(sc.end - AUDIO_OFFSET);
  }
  sc.subtitle_ids = subtitles.filter((c) => c.start < sc.end - AUDIO_OFFSET - 0.001 && c.end > sc.start - AUDIO_OFFSET + 0.001).map((c) => c.id);
  if (sc.section !== 'audio') sc.subtitle_ids = [];
  sc.image = sc.image || null;
}

// --- Validatsiya ---
const errors = [];
const images = new Set(fs.readdirSync(path.join(ROOT, 'images')));
if (scenes.length < 65) errors.push(`Sahnalar soni 65 dan kam: ${scenes.length}`);
if (Math.abs(scenes[0].start - 0) > 0.001) errors.push(`Birinchi sahna 0 dan boshlanmaydi: ${scenes[0].start}`);
if (Math.abs(scenes.at(-1).end - TOTAL) > 0.011) errors.push(`Oxirgi sahna ${TOTAL} da tugamaydi: ${scenes.at(-1).end}`);
scenes.forEach((sc, i) => {
  const req = ['start', 'end', 'layout', 'text_uz', 'animation'];
  for (const k of req) if (sc[k] === undefined || sc[k] === null || sc[k] === '') errors.push(`${sc.id}: ${k} bo'sh`);
  if (!LAYOUTS.includes(sc.layout)) errors.push(`${sc.id}: notanish layout ${sc.layout}`);
  if (i > 0) {
    const prev = scenes[i - 1];
    if (Math.abs(prev.end - sc.start) > 0.005) errors.push(`${prev.id}→${sc.id}: uzilish (${prev.end} vs ${sc.start})`);
    if (prev.layout === sc.layout) errors.push(`${prev.id}→${sc.id}: bir xil layout ketma-ket (${sc.layout})`);
  }
  if (sc.duration < 2.9) errors.push(`${sc.id}: juda qisqa (${sc.duration}s)`);
  if (sc.duration > 9.01) errors.push(`${sc.id}: juda uzun (${sc.duration}s)`);
  if (sc.image) {
    if (!images.has(sc.image)) errors.push(`${sc.id}: rasm topilmadi ${sc.image}`);
    if (sc.duration > 6.01) errors.push(`${sc.id}: rasm ${sc.duration}s (>6s) ko'rinadi`);
  }
  for (const [label, txt] of [['text_uz', sc.text_uz], ['animation', sc.animation]]) {
    if (FORBIDDEN_CHARS.test(txt)) errors.push(`${sc.id}: ${label} da taqiqlangan harf: ${txt}`);
    if (FORBIDDEN_WORDS.test(txt)) errors.push(`${sc.id}: ${label} da Whisper xatosi: ${txt}`);
  }
});
subtitles.forEach((c) => {
  if (FORBIDDEN_CHARS.test(c.text)) errors.push(`Sub ${c.id}: taqiqlangan harf: ${c.text}`);
  if (FORBIDDEN_WORDS.test(c.text)) errors.push(`Sub ${c.id}: Whisper xatosi: ${c.text}`);
  if (c.words.map((w) => w.w).join(' ') !== c.text) errors.push(`Sub ${c.id}: so'zlar mos emas`);
});
// Har bir audio cue qaysidir sahnaga tegishli bo'lishi kerak
subtitles.forEach((c) => {
  const v0 = c.start + AUDIO_OFFSET, v1 = c.end + AUDIO_OFFSET;
  const hit = scenes.some((s) => s.section === 'audio' && s.start < v1 - 0.01 && s.end > v0 + 0.01);
  if (!hit) errors.push(`Sub ${c.id} hech bir sahnaga tushmadi`);
});

if (errors.length) {
  console.error('VALIDATSIYA XATOLARI:\n' + errors.join('\n'));
  process.exit(1);
}

const counts = { total: scenes.length, intro: 0, audio: 0, outro: 0 };
const layoutCounts = Object.fromEntries(LAYOUTS.map((l) => [l, 0]));
const imageTime = {};
for (const s of scenes) {
  counts[s.section]++;
  layoutCounts[s.layout]++;
  if (s.image) imageTime[s.image] = round2((imageTime[s.image] || 0) + s.duration);
}

const plan = {
  meta: {
    title: "Iste'molga va jamg'arishga moyillik. Multiplikator samarasi",
    language: 'uz-Latn',
    duration: TOTAL,
    intro: 10.0,
    audio_offset: AUDIO_OFFSET,
    audio_duration: 555.34,
    outro: 40.0,
    resolution: '1920x1080',
    fps: 30,
    codec: 'H.264 yuv420p',
    palette: { bg: '#0F172A', cream: '#F1EEE1', emerald: '#10B981', amber: '#F59E0B', coral: '#EF4444' },
    fonts: ['Plus Jakarta Sans', 'Inter'],
    layouts: LAYOUTS,
    counts,
    layout_counts: layoutCounts,
    image_screen_time: imageTime,
    note: "timestamps.json dan faqat start/end olindi; barcha matnlar 100% toza o'zbek lotin yozuvida."
  },
  scenes,
  subtitles
};

fs.writeFileSync(path.join(ROOT, 'scenes_plan.json'), JSON.stringify(plan, null, 1), 'utf8');
fs.mkdirSync(path.join(ROOT, 'src'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'src', 'subs.json'), JSON.stringify(subtitles, null, 1), 'utf8');
const previewSubs = subtitles.filter((c) => c.start < 25.6);
fs.writeFileSync(path.join(ROOT, 'src', 'preview_subs.js'), 'window.PREVIEW_SUBS = ' + JSON.stringify(previewSubs) + ';\n', 'utf8');
console.log('OK scenes:', counts, 'layouts:', layoutCounts);
console.log('image screen time (s):', imageTime);
const imgTotal = Object.values(imageTime).reduce((a, b) => a + b, 0);
console.log('jpeg ulushi:', ((imgTotal / TOTAL) * 100).toFixed(1) + '%', '| kod ulushi:', (100 - (imgTotal / TOTAL) * 100).toFixed(1) + '%');
