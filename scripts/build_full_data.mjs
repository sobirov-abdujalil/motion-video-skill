// To'liq render uchun window.FULL_WINS (sahna ваqt oynalari) + window.FULL_SUBS (157 subtitr) generatori.
// Manba: scenes_plan.json + src/subs.json (matnlar o'zgartirilmaydi, faqat vaqtlar olinadi).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plan = JSON.parse(fs.readFileSync(path.join(ROOT, 'scenes_plan.json'), 'utf8'));
const subs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'subs.json'), 'utf8'));
const wins = {};
for (const s of plan.scenes) wins[s.id.toLowerCase()] = [s.start, s.end];
const out =
  'window.FULL_WINS = ' + JSON.stringify(wins) + ';\n' +
  'window.FULL_SUBS = ' + JSON.stringify(subs) + ';\n';
fs.writeFileSync(path.join(ROOT, 'src', 'full_data.js'), out, 'utf8');
console.log('full_data.js yozildi: wins', Object.keys(wins).length, '| subs', subs.length);
