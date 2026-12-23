// scenes_plan.json + subtitrlar uchun avtomatik tekshiruv (render oldidan ishga tushadi).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LAYOUTS = ['kinetic', 'split', 'chart', 'flow', 'comparison'];
const FORBIDDEN_CHARS = /[əıİşŞçÇğĞöÖüÜåÅāĀēĒ]|[\u0400-\u04FF]/;
const FORBIDDEN_WORDS = /\b(milyon|som|xam|xos|bolib|qilingizge|istemal|jamgarish|multiplicator|kupaytiruvche|sizip|qolgen|qarakungi|kettibir|jamgarasiz|oilab|addi|dokange|bazarge|kechak|kafege|yasharip|qoyimaisiz|tushunte|buna|qosumche|memlekat|iqtisadiat|daraamad|daromadengizni|tasavur)\b/i;
const errors = [];
const plan = JSON.parse(fs.readFileSync(path.join(ROOT, 'scenes_plan.json'), 'utf8'));
const subs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'subs.json'), 'utf8'));
const scenes = plan.scenes || [];
const TOTAL = 605.34;
const OFFSET = 10.0;
const images = new Set(fs.readdirSync(path.join(ROOT, 'images')));

if (scenes.length < 65) errors.push(`Sahnalar soni 65 dan kam: ${scenes.length}`);
if (Math.abs(scenes[0].start) > 0.001) errors.push(`Birinchi sahna 0 dan boshlanmaydi: ${scenes[0].start}`);
if (Math.abs(scenes.at(-1).end - TOTAL) > 0.011) errors.push(`Oxirgi sahna ${TOTAL} da tugamaydi: ${scenes.at(-1).end}`);

let imgTotal = 0;
const usedImages = new Set();
const layoutCounts = Object.fromEntries(LAYOUTS.map((l) => [l, 0]));
scenes.forEach((sc, i) => {
  for (const k of ['start', 'end', 'layout', 'text_uz', 'animation', 'image']) {
    if (!(k in sc)) errors.push(`${sc.id}: '${k}' maydoni yo'q`);
  }
  if (!LAYOUTS.includes(sc.layout)) errors.push(`${sc.id}: notanish layout ${sc.layout}`);
  else layoutCounts[sc.layout]++;
  if (sc.duration < 2.9) errors.push(`${sc.id}: juda qisqa (${sc.duration}s)`);
  if (sc.duration > 9.01) errors.push(`${sc.id}: juda uzun (${sc.duration}s)`);
  if (i > 0) {
    const p = scenes[i - 1];
    if (Math.abs(p.end - sc.start) > 0.005) errors.push(`${p.id}→${sc.id}: vaqt uzilishi (${p.end} vs ${sc.start})`);
    if (p.layout === sc.layout) errors.push(`${p.id}→${sc.id}: bir xil layout ketma-ket (${sc.layout})`);
  }
  if (sc.image) {
    usedImages.add(sc.image);
    imgTotal += sc.duration;
    if (!images.has(sc.image)) errors.push(`${sc.id}: rasm topilmadi ${sc.image}`);
    if (sc.duration > 6.01) errors.push(`${sc.id}: rasm ${sc.duration}s (>6s) ko'rinadi`);
  }
  for (const [label, txt] of [['text_uz', sc.text_uz], ['animation', sc.animation]]) {
    if (typeof txt !== 'string') { errors.push(`${sc.id}: ${label} matn emas`); continue; }
    if (FORBIDDEN_CHARS.test(txt)) errors.push(`${sc.id}: ${label} da taqiqlangan harf`);
    if (FORBIDDEN_WORDS.test(txt)) errors.push(`${sc.id}: ${label} da Whisper xatosi`);
  }
});

if (subs.length !== 157) errors.push(`Subtitrlar soni 157 emas: ${subs.length}`);
let prevEnd = -1;
subs.forEach((c, i) => {
  if (FORBIDDEN_CHARS.test(c.text)) errors.push(`Sub ${c.id}: taqiqlangan harf: ${c.text}`);
  if (FORBIDDEN_WORDS.test(c.text)) errors.push(`Sub ${c.id}: Whisper xatosi: ${c.text}`);
  if (!Array.isArray(c.words) || !c.words.length) errors.push(`Sub ${c.id}: so'zlar yo'q`);
  else {
    if (c.words.map((w) => w.w).join(' ') !== c.text) errors.push(`Sub ${c.id}: so'zlar matnga mos emas`);
    for (const w of c.words) {
      if (w.start < c.start - 0.011 || w.end > c.end + 0.011 || w.end < w.start) errors.push(`Sub ${c.id}: so'z vaqti noto'g'ri (${w.w})`);
      if (FORBIDDEN_CHARS.test(w.w) || FORBIDDEN_WORDS.test(w.w)) errors.push(`Sub ${c.id}: so'zda xato: ${w.w}`);
    }
  }
  if (c.start < prevEnd - 0.01) errors.push(`Sub ${c.id}: oldingi cue bilan ustma-ust`);
  prevEnd = c.end;
  if (i > 0 && c.start < subs[i - 1].start) errors.push(`Sub ${c.id}: vaqtlar tartibsiz`);
  const hit = scenes.some((s) => s.section === 'audio' && s.start < c.end + OFFSET - 0.01 && s.end > c.start + OFFSET + 0.01);
  if (!hit) errors.push(`Sub ${c.id}: hech bir audio sahnaga tushmadi`);
});

// Preview subtitr fayli asosiy subtitrlarga mos bo'lishi shart
const pvPath = path.join(ROOT, 'src', 'preview_subs.js');
if (fs.existsSync(pvPath)) {
  const raw = fs.readFileSync(pvPath, 'utf8');
  const json = raw.slice(raw.indexOf('['), raw.lastIndexOf(']') + 1);
  const pv = JSON.parse(json);
  pv.forEach((c, i) => {
    if (!subs[i] || subs[i].text !== c.text || subs[i].start !== c.start || subs[i].end !== c.end) errors.push(`Preview sub ${c.id}: asosiy subtitrga mos emas`);
  });
  if (pv.length < 9) errors.push(`Preview subtitrlar soni kam: ${pv.length}`);
} else errors.push('src/preview_subs.js topilmadi');

const imgShare = imgTotal / TOTAL;
if (imgShare > 0.15) errors.push(`Rasm ulushi 15% dan ko'p (${(imgShare * 100).toFixed(1)}%) — kod ≥85% bo'lishi kerak`);

if (errors.length) {
  console.error('VALIDATSIYA XATOLARI:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`VALIDATSIYA OK | sahnalar: ${scenes.length} | subtitrlar: ${subs.length} | layoutlar: ${JSON.stringify(layoutCounts)} | rasm: ${(imgShare * 100).toFixed(1)}% | kod: ${(100 - imgShare * 100).toFixed(1)}% | ishlatilgan rasmlar: ${usedImages.size}/8`);
