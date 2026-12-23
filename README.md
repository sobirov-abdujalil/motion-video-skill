# motion-video-skill

**by [@sobirov-abdujalil](https://github.com/sobirov-abdujalil)**

A universal, open-source **AI motion-video agent skill**: turn any topic into a polished
explainer video — or upgrade raw footage with karaoke subtitles, progress bars, glassmorphism
charts and sound effects. 75–85% of every frame is **drawn in code** (GSAP + HTML/CSS/SVG +
Lucide icons), never a slideshow of static pictures.

> **O'zbekcha qisqa:** Mavzudan tayyor videogacha — Create Mode (noldan kodli motion-graphics)
> va Enhance Mode (raw videoga karaoke subtitr + grafik overlay). EN ovozi Edge TTS bilan,
> UZ uchun ElevenLabs + Whisper forced alignment (toza o'zbek lotin matn). Qoidalar: `AGENTS.md`,
> to'liq qo'llanma: `SKILL.md`.

## Features

- **Create Mode** — topic → script & visual plan → audio → alignment → 20–30 s **Preview Gate** →
  chunked render → QA (stills + `ffprobe`).
- **Enhance Mode** — `workspace/raw.mp4` → extract audio → transparent PNG/WebM overlays
  (karaoke subtitles, progress bar, glassmorphism formulas/charts, SFX) → FFmpeg compositing.
- **Bilingual audio pipeline**
  - **EN:** Edge TTS (`en-US-AndrewNeural`) writes `workspace/audio.mp3` *and* word-level
    `workspace/timestamps.json` from the same stream (`WordBoundary`) — **no Whisper needed**.
  - **UZ:** clean Uzbek Latin script (numbers spelled out) for ElevenLabs; after you drop in
    `workspace/audio.mp3`, Whisper extracts **only timings** and they are re-attached to your
    clean text (forced alignment → `workspace/subs.json`). Whisper's garbled text never reaches the screen.
- **Hybrid visuals in 3 layers:** code-drawn motion graphics (75–85%) · optional stock
  photo/video (Pexels/Unsplash, Ken Burns split-screen) · a few NO_TEXT AI images only when needed.
- **Formats & safe zones:** 16:9 (1920×1080, ~80 px subtitle margin) and 9:16 (1080×1920,
  340–380 px bottom / 150 px top safe zone for Shorts/Reels/TikTok UI).
- **Anti-slideshow rules:** no frame sits still for 5 s — a counter, highlight, stroke draw or
  layout change lands every 3–5 s; 5 rotating layouts (Kinetic Typography, Split-Screen Ken Burns,
  Live Data Chart, Flow Diagram, Comparison Grid), never the same layout twice in a row.
- **Design system:** dark-navy `#0F172A` + warm cream `#F1EEE1` + emerald `#10B981` +
  amber `#F59E0B` + coral `#EF4444`, Plus Jakarta Sans / Inter, glassmorphism cards.
- **Privacy-safe repo:** personal media (`.mp4/.mp3/.wav/.webm`, photos, timestamps, `workspace/`)
  is git-ignored by default — only code, templates and examples are published.

## Install

```powershell
git clone https://github.com/sobirov-abdujalil/motion-video-skill.git
cd motion-video-skill

npm install
npx playwright-core install chromium     # browser for frame-accurate rendering
pip install edge-tts faster-whisper      # audio pipeline
# FFmpeg must be on PATH:
ffmpeg -version
```

## Quick start

### Create Mode (from scratch)

```powershell
# 1) English narration + word timestamps in one step (or use --file workspace/script_en.txt)
python scripts/tts_edge.py --text "Welcome. Today we will see how money multiplies."

# 2) Build the scene plan, validate it, render a 20–30 s preview and check stills (QA gate)
node scripts/build_plan.mjs
node scripts/validate_plan.mjs
node scripts/render.mjs
node scripts/stills.mjs "2,5,9,12.5"
ffprobe output/preview_30s.mp4

# 3) After approval: full video, rendered in chunks and concatenated with FFmpeg
node scripts/render_all_chunks.mjs
```

### Enhance Mode (upgrade raw footage)

```powershell
# 1) Put your raw take at workspace/raw.mp4, extract its audio
ffmpeg -i workspace/raw.mp4 -vn -c:a libmp3lame workspace/audio.mp3

# 2) Uzbek forced alignment: timings only -> clean Latin subtitles
python scripts/align_whisper.py        # -> workspace/whisper_raw.json
node   scripts/align_script.mjs        # -> workspace/subs.json

# 3) Build transparent overlay scenes (karaoke subs, progress, charts, SFX), then composite
ffmpeg -i workspace/raw.mp4 -i workspace/output/overlay.webm `
  -filter_complex "[0:v][1:v]overlay=0:0" -c:a copy workspace/output/final.mp4
```

### Uzbek narration (ElevenLabs)

1. Write the script in clean Uzbek Latin — numbers and formulas **spelled out**
   («bir million», «besh baravar») — and save it as `workspace/script_uz.txt`.
2. Generate the voice in ElevenLabs and save it as `workspace/audio.mp3`.
3. Run the two alignment commands from *Enhance Mode* step 2 above.

## Project layout

| Path | Purpose |
|---|---|
| `SKILL.md` | Universal agent manual: Dual Mode, audio strategies, render & QA workflow |
| `AGENTS.md` | Strict design/quality rules every agent must follow |
| `skills/SKILL.md` | The 5 layout templates in detail |
| `src/` | GSAP scene examples (preview / full / shorts), karaoke subs engine |
| `scripts/` | `tts_edge.py`, `align_whisper.py`, `align_script.mjs`, render/validate/stills pipeline |
| `assets/` | Local fonts (Plus Jakarta Sans, Inter) + vendored GSAP / Lucide |
| `workspace/` | Per-video working folder (git-ignored; bring your own `raw.mp4` / `audio.mp3`) |

## Key scripts

| Script | What it does |
|---|---|
| `scripts/tts_edge.py` | EN text → MP3 + WordBoundary `timestamps.json` (`--text`/`--file`, `--voice`, `--out`, `--timestamps`) |
| `scripts/align_whisper.py` | faster-whisper (turbo, CPU int8) → word timings only (`whisper_raw.json`) |
| `scripts/align_script.mjs` | Timings + clean `script_uz.txt` → `workspace/subs.json` (forced alignment) |
| `scripts/validate_plan.mjs` | Pre-render gate: forbidden letters/words, layout rotation, timing checks |
| `scripts/render.mjs` / `render_all_chunks.mjs` | Preview render / chunked full render (Playwright Chromium → FFmpeg H.264) |
| `scripts/stills.mjs` | QA stills at chosen timestamps |

## License

MIT — see `LICENSE`. Built and maintained by [@sobirov-abdujalil](https://github.com/sobirov-abdujalil).
