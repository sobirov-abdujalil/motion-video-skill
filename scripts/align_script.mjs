// Forced alignment for Uzbek: take ONLY start/end times from Whisper output
// and re-attach them to the clean Uzbek Latin script words.
//
//   Input : workspace/whisper_raw.json   (from scripts/align_whisper.py)
//           workspace/script_uz.txt      (clean Uzbek Latin text, your script)
//   Output: workspace/subs.json          [{"word": "...", "start": 0.0, "end": 0.25}, ...]
//
// The Whisper-recognized text is NEVER shown on screen — display text always
// comes from script_uz.txt. Token similarity is used internally only to pair
// timings when word counts differ.
//
// Usage:  node scripts/align_script.mjs
//         node scripts/align_script.mjs --whisper <path> --script <path> --out <path>
// Relative paths are resolved against the repo root (parent of scripts/).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function opt(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
function resolveRel(p) {
  return path.isAbsolute(p) ? p : path.join(ROOT, p);
}

const whisperPath = resolveRel(opt('whisper', 'workspace/whisper_raw.json'));
const scriptPath = resolveRel(opt('script', 'workspace/script_uz.txt'));
const outPath = resolveRel(opt('out', 'workspace/subs.json'));

// ---------- normalize (internal matching only, never for display) ----------
function normalize(token) {
  return token
    .toLowerCase()
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[.,!?;:"()[\]{}«»\-—–]/g, '')
    .replace(/\s+/g, '');
}

function similarity(a, b) {
  if (!a || !b) return -1;
  if (a === b) return 2;
  if (a.includes(b) || b.includes(a)) return 1;
  if (a.startsWith(b.slice(0, 3)) || b.startsWith(a.slice(0, 3))) return 0.25;
  return -1;
}

// ---------- flatten Whisper output into [{word,start,end}] ----------
function flattenWhisper(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.words)) return data.words;
  const segments = data?.segments;
  if (!Array.isArray(segments)) {
    throw new Error('whisper_raw.json: "words" yoki "segments" topilmadi');
  }
  const words = [];
  for (const seg of segments) {
    if (Array.isArray(seg.words) && seg.words.length) {
      words.push(...seg.words);
    } else if (seg.text) {
      // No word-level timing: spread segment time proportionally to word length.
      const parts = seg.text.trim().split(/\s+/).filter(Boolean);
      const totalLen = parts.reduce((s, w) => s + w.length, 0) || 1;
      let cursor = Number(seg.start) || 0;
      const segEnd = Number(seg.end) || cursor;
      for (const part of parts) {
        const span = (segEnd - (Number(seg.start) || 0)) * (part.length / totalLen);
        words.push({ word: part, start: cursor, end: cursor + span });
        cursor += span;
      }
    }
  }
  return words;
}

// ---------- align script words to Whisper timings ----------
function align(scriptWords, whisperWords) {
  const normScript = scriptWords.map(normalize);
  const normWhisper = whisperWords.map((w) => normalize(String(w.word ?? '')));
  const n = whisperWords.length;
  const m = scriptWords.length;
  const assigned = new Array(m).fill(null); // scriptIdx -> {start,end}

  if (n === m) {
    // Fast path: counts match -> sequential pairing.
    for (let j = 0; j < m; j++) {
      assigned[j] = { start: Number(whisperWords[j].start), end: Number(whisperWords[j].end) };
    }
  } else {
    // DP sequence alignment (match score vs gap penalty), then traceback.
    const GAP = -1;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++) dp[i][0] = i * GAP;
    for (let j = 1; j <= m; j++) dp[0][j] = j * GAP;
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        dp[i][j] = Math.max(
          dp[i - 1][j - 1] + similarity(normWhisper[i - 1], normScript[j - 1]),
          dp[i - 1][j] + GAP, // whisper word skipped
          dp[i][j - 1] + GAP, // script word without whisper match (interpolate later)
        );
      }
    }
    let i = n;
    let j = m;
    while (i > 0 && j > 0) {
      const diag = dp[i - 1][j - 1] + similarity(normWhisper[i - 1], normScript[j - 1]);
      if (dp[i][j] === diag) {
        assigned[j - 1] = {
          start: Number(whisperWords[i - 1].start),
          end: Number(whisperWords[i - 1].end),
        };
        i--; j--;
      } else if (dp[i][j] === dp[i - 1][j] + GAP) {
        i--;
      } else {
        j--; // leave assigned[j-1] = null for interpolation
      }
    }
  }

  // Interpolate any script words that got no direct Whisper timing.
  for (let j = 0; j < m; j++) {
    if (assigned[j]) continue;
    let prev = null;
    let next = null;
    for (let k = j - 1; k >= 0; k--) if (assigned[k]) { prev = assigned[k]; break; }
    for (let k = j + 1; k < m; k++) if (assigned[k]) { next = assigned[k]; break; }
    if (prev && next) {
      const mid = (prev.end + next.start) / 2;
      assigned[j] = { start: mid, end: mid + 0.05 };
    } else if (prev) {
      assigned[j] = { start: prev.end, end: prev.end + 0.2 };
    } else if (next) {
      assigned[j] = { start: Math.max(0, next.start - 0.2), end: next.start };
    } else {
      assigned[j] = { start: j * 0.3, end: j * 0.3 + 0.2 };
    }
  }

  // Build monotonic output with a minimum 0.01 s duration per word.
  const round3 = (v) => Math.round(v * 1000) / 1000;
  const out = [];
  let prevEnd = 0;
  for (let j = 0; j < m; j++) {
    let { start, end } = assigned[j];
    if (!Number.isFinite(start)) start = prevEnd;
    if (!Number.isFinite(end) || end <= start) end = start + 0.05;
    start = Math.max(start, prevEnd);
    end = Math.max(end, start + 0.01);
    out.push({ word: scriptWords[j], start: round3(start), end: round3(end) });
    prevEnd = end;
  }
  return out;
}

// ---------- main ----------
function main() {
  if (!fs.existsSync(whisperPath)) {
    console.error(`Whisper vaqtlar topilmadi: ${whisperPath}\nAvval: python scripts/align_whisper.py`);
    process.exit(1);
  }
  if (!fs.existsSync(scriptPath)) {
    console.error(`Toza o'zbek lotin ssenariy topilmadi: ${scriptPath}\nFaylni yaratib, so'zlarni shu faylga yozing.`);
    process.exit(1);
  }

  const stripBom = (s) => s.replace(/^\uFEFF/, ''); // Windows editors often add a BOM
  const whisperWords = flattenWhisper(JSON.parse(stripBom(fs.readFileSync(whisperPath, 'utf8'))))
    .filter((w) => w && Number.isFinite(Number(w.start)) && Number.isFinite(Number(w.end)));
  const scriptWords = stripBom(fs.readFileSync(scriptPath, 'utf8')).split(/\s+/).map((s) => s.trim()).filter(Boolean);

  if (!whisperWords.length) { console.error('Whisper so\'z vaqtlari bo\'sh.'); process.exit(1); }
  if (!scriptWords.length) { console.error('script_uz.txt bo\'sh.'); process.exit(1); }

  const subs = align(scriptWords, whisperWords);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(subs, null, 2) + '\n', 'utf8');

  console.log(`Whisper words: ${whisperWords.length} | Script words: ${scriptWords.length} | Aligned: ${subs.length}`);
  console.log(`-> ${outPath}`);
}

main();
