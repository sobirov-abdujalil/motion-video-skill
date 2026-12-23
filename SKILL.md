---
name: motion-video-skill
description: Universal AI motion-video agent — Create Mode (script to fully coded GSAP/SVG motion-graphics video) and Enhance Mode (karaoke subtitles, progress bars, glassmorphism charts and SFX overlays on raw footage). Bilingual audio: EN via Edge TTS with WordBoundary timestamps (no Whisper), UZ via ElevenLabs + Whisper forced alignment to clean Uzbek Latin text. Use when asked to make, animate, subtitle or enhance a 16:9 or 9:16 video.
---

# SKILL.md — Universal AI Motion-Video Agent qo'llanmasi

Bu skill har qanday mavzuni tayyor videoga aylantiradi: **75–85% qismi kod bilan chizilgan**
(GSAP + HTML/CSS/SVG + Lucide) jonli motion-graphics + zarur bo'lsa yordamchi media qatlamlar.
Qat'iy qoidalar (slayd-shou taqiqi, 3–5 s qoidasi, palitra, Safe Zone, layout rotatsiyasi, Git)
`AGENTS.md` da — har ishdan oldin ularni o'qi.

## 0. Ishga tushirish (bir martalik)

```powershell
npm install
npx playwright-core install chromium   # render uchun Chromium
pip install edge-tts faster-whisper    # audio pipeline
# FFmpeg tizimda bo'lishi shart:  ffmpeg -version
```

Papka xaritasi: `src/` (GSAP sahnalar, preview/full/shorts namunalari) · `scripts/` (render,
validate, audio, alignment) · `assets/` (lokal fontlar + GSAP/Lucide vendor) · `skills/SKILL.md`
(5 layout shablonlari) · `workspace/` (har video uchun ish papkasi — gitga kirmaydi).

---

## 1. Ikki ish rejimi (Dual Mode)

### 1A. Create Mode — noldan video

```
Mavzu → Ssenariy & vizual reja → Audio → Alignment (so'z vaqtlari)
      → 20–30 s Preview Gate → Chunked Render → QA (stills + ffprobe)
```

1. **Mavzu & ssenariy:** mavzu aniqlashtiriladi; nutq matni yoziladi (til bo'limiga qara).
   So'ng vizual reja tuziladi: har 3–9 s lik mikro-sahna (`scenes_plan.json` shakli —
   `start`, `end`, `layout`, `text`, `animation`, `image`), 5 layout rotatsiyasi bilan
   (**ketma-ket bir xil layout yo'q**), har sahnada kamida bitta animatsiya
   (counter, bar, `stroke-dashoffset`, particle, blur-reveal, scale-pop, progress).
2. **Audio + alignment:** EN yoki UZ strategiyasi (2-bo'lim).
3. **Preview Gate (majburiy):** avval faqat **20–30 s** lik `workspace/output/preview.mp4`
   chiqariladi, foydalanuvchi ko'rib tasdiqlaydi (shrift, rang, subtitr sinxronligi, ritm).
   Tasdiqlanmaguncha to'liq render qilinmaydi.
4. **Chunked Render:** to'liq video bo'limlab (chunk, masalan 60 s = 1800 kadr) render qilinib,
   FFmpeg concat bilan yig'iladi — xotira to'lib ketmaydi (`scripts/render_all_chunks.mjs` namunasi).
   Render: Playwright Chromium + CDP kadr-kadr, GSAP `seek(t)`; chiqish H.264 `yuv420p`,
   30 fps, AAC 48 kHz, `+faststart`.
5. **QA:** `ffprobe` bilan tekshiruv (davomiylik/o'lcham/fps/pix_fmt/audio) + kamida 6 ta stills
   (`scripts/stills.mjs`) ko'rib chiqiladi; xato bo'lsa tegishli sahna tuzatilib qayta render.

### 1B. Enhance Mode — raw videoni yaxshilash

Mavjud gapiruvchi video (`workspace/raw.mp4`) ustiga professional qatlamlar qo'shiladi:

1. **Audio ajratish:** `ffmpeg -i workspace/raw.mp4 -vn -c:a libmp3lame workspace/audio.mp3`
2. **Alignment:** `scripts/align_whisper.py` → `scripts/align_script.mjs` (UZ) yoki
   to'g'ridan-to'g'ri mavjud vaqtlar (EN).
3. **Overlay sahnalar:** shaffof PNG/WebM sifatida tayyorlanadi — karaoke subtitrlar,
   progress bar, glassmorphism formula/grafiklar, bob sarlavhalari; SFX (whoosh/pop/chime)
   `volume=0.10` bilan aralashtiriladi.
4. **Yig'ish:** FFmpeg overlay bilan: `ffmpeg -i raw.mp4 -i overlay.webm -filter_complex overlay ...`
   Yakuniy QA — Create Mode bilan bir xil (stills + ffprobe).

---

## 2. Ikki tilli audio strategiyasi

### EN — Edge TTS (Whisper kerak emas)

```powershell
python scripts/tts_edge.py --file workspace/script_en.txt
# yoki: python scripts/tts_edge.py --text "Hello world. ..."
```

- Ovoz: `en-US-AndrewNeural` (`--voice` bilan almashtirish mumkin).
- Natija: `workspace/audio.mp3` + `workspace/timestamps.json`
  (`[{"word": "...", "start": 0.0, "end": 0.25}, ...]`) — so'z vaqtlari aynan shu
  sintez oqimidagi WordBoundary hodisalaridan olinadi, shuning uchun sinxronlik mukammal.

### UZ — ElevenLabs + forced alignment

1. Agent ElevenLabs uchun **toza o'zbek lotin ssenariy** chiqaradi: raqamlar va formulalar
   so'z bilan yoziladi (`1 000 000` emas — «bir million», `5x` emas — «besh baravar»),
   qisqartmalar yoyiladi. Ssenariy `workspace/script_uz.txt` ga saqlanadi.
2. Foydalanuvchi ElevenLabsda ovozlab, tayyor faylni `workspace/audio.mp3` qilib joylaydi.
3. Vaqtlar olinadi va toza matnga ulanadi (Whisper matni ekranga hech qachon chiqmaydi):

```powershell
python scripts/align_whisper.py          # faqat start/end -> workspace/whisper_raw.json
node scripts/align_script.mjs            # toza so'zlar + vaqtlar -> workspace/subs.json
```

---

## 3. Uch qatlamli Hybrid vizual tizimi

| Qatlam | Ulush | Nima |
|---|---|---|
| 1. Kod bilan chizish | **75–85%** | GSAP + SVG + Lucide ikonkalari, counter/chart/flow sahnalar (`src/`, 5 layout) |
| 2. Stock media (ixtiyoriy) | — | Pexels/Unsplash — faqat API kaliti berilsa; Split-Screen panelida Ken Burns bilan, ≤5–6 s |
| 3. AI rasmlar (faqat zarur bo'lsa) | 10–15% | 3–5 ta **NO_TEXT** prompt (rasmda matn yo'q — matn hammasi kodda); fayllar `images/` ga |

Hech qachon butun video tayyor rasmlardan slayd-shou qilinmaydi (qoida: `AGENTS.md` §1).

## 4. Formatlar, Safe Zone, palitra

- **16:9 (1920×1080):** subtitr pastki margin ~80 px.
- **9:16 (1080×1920):** pastdan 340–380 px, tepadan 150 px Safe Zone.
- Palitra: `#0F172A` fon · `#F1EEE1` krem · `#10B981` yashil · `#F59E0B` amber · `#EF4444` korall.
- 3–5 s qoidasi: hech bir kadr 5 s dan ortiq o'zgarishsiz qolmaydi.

## 5. Buyruqlar ro'yxati

```powershell
# Audio
python scripts/tts_edge.py --text "..."            # EN TTS + timestamps.json
python scripts/align_whisper.py                    # UZ: faqat vaqtlar
node   scripts/align_script.mjs                    # UZ: subs.json

# Reja tekshiruvi va preview
node scripts/build_plan.mjs                        # scenes_plan + subs yig'ish
node scripts/validate_plan.mjs                     # harf/layout/vaqt tekshiruvi (renderdan oldin majburiy)
node scripts/make_audio.mjs                        # SFX sintez + mikslash
node scripts/render.mjs                            # preview render (35 s namuna)
node scripts/stills.mjs "2,5,9,12.5"               # nazorat kadrlari (QA stills)

# To'liq video (chunked)
node scripts/render_all_chunks.mjs                 # parallel chunklar + concat + mux
ffprobe output/final.mp4                           # QA: stream tekshiruvi
```

## 6. Git qoidasi

Foydalanuvchi "GitHub'ga push qil" desa yoki skill kodi yangilansa:
`.gitignore` ga qat'iy rioya qilib `git add .` → mazmunli `git commit -m "..."` →
`git push origin main` ni agent o'zi bajaradi. `.mp4/.mp3/.jpeg/.png/timestamps.json`
staginga tushmaganini har safar tekshiradi.
