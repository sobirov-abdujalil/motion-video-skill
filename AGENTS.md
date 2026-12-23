# AGENTS.md — Universal Motion-Video Skill: qat'iy qoidalar

Bu repoda ishlaydigan har qanday AI agent (yoki dasturchi) quyidagi qoidalarga qat'iy amal qiladi.
Maqsad: har qanday mavzu uchun tayyor, jonli motion-graphics videolar yaratish va mavjud videolarni
(karaoke subtitr, progress, glassmorphism grafiklar, SFX overlay) bilan boyitish.

## 1. Slayd-shou TAQIQLANADI
- Tayyor rasmlarni 5–6 s dan ortiq ekranda qotirib qoldirish qat'iyan man etiladi.
- Rasm faqat layoutning bir qismi bo'lishi mumkin (masalan Split-Screen chap panelida Ken Burns zoom bilan)
  va u ham doimiy harakatda bo'lishi shart.
- Har bir rasm ko'rinishi 5–6 s dan oshmasligi kerak; undan keyin boshqa layout yoki vizual yechim boshlanadi.
- **Videoning 75–85% qismi kod orqali** (GSAP + HTML/CSS/SVG + Lucide ikonkalari) chizilgan jonli
  motion-graphics bo'lishi SHART. Tayyor media faqat yordamchi qatlam.

## 2. «3–5 soniya qoidasi»
- **Hech bir kadr 5 soniyadan ortiq o'zgarishsiz qolmasin.**
- Har 3–5 s da kamida bitta jonlanish: mikro-animatsiya, counter o'sishi, highlight almashuvi,
  `stroke-dashoffset` chizig'i, particle harakati yoki layout o'zgarishi.
- Mikro-sahna odatda 3–9 s; undan uzun bo'lsa, ichida kamida bitta vizual yangilanish (sub-beat) rejalashtiriladi.

## 3. Dizayn palitrasi (qat'iy)
| Vazifa | Rang | HEX |
|---|---|---|
| Fon (chuqur dark-navy) + nozik grid/particle/bokeh | dark navy | `#0F172A` |
| Subtitr foni / iliq accent | iliq krem | `#F1EEE1` |
| Daromad / o'sish | zumrad yashil | `#10B981` |
| Multiplikator / asosiy urg'u | oltin-amber | `#F59E0B` |
| Xavf / sizib chiqish / import | korall qizil | `#EF4444` |
- Fon doim chuqur dark-navy bo'lishi shart, ustida nozik grid va sekin harakatlanuvchi particle/bokeh qatlami.
- Faqat shu palitra va uning neytral oqimlari (oq, slate-300/400, navy-800/900) ishlatiladi.

## 4. Formatlar va Safe Zone
- **16:9 (1920×1080, YouTube Long):** pastki subtitr margin ~80 px; muhim matn pastki 80 px dan yuqorida.
- **9:16 (1080×1920, Shorts/Reels/TikTok):** pastdan **340–380 px**, tepadan **150 px** bo'sh joy (Safe Zone) —
  platforma UI (tugmalar, izohlar) shu zonalarni egallaydi, muhim kontentni u yerga qo'yma.

## 5. Layoutlar rotatsiyasi (5 ta)
`kinetic` (Kinetic Typography) · `split` (Split-Screen Ken Burns) · `chart` (Live Data Chart) ·
`flow` (Flow Diagram) · `comparison` (Comparison Grid).
- **Ketma-ket ikki marta bir xil layout takrorlanmaydi.**
- Batafsil shablonlar: `SKILL.md` va `skills/SKILL.md`.

## 6. Tipografika va kartochkalar
- Shrift: **Plus Jakarta Sans** (asosiy) yoki **Inter** (yordamchi), lokal yuklanadi (`assets/fonts/`).
- Sarlavhalar qalin (700–800), katta; raqamlar tabular (`font-variant-numeric: tabular-nums`).
- Kartochkalar glassmorphism: `backdrop-filter: blur(12px)`, yarim shaffof fon, nozik chegara, yumshoq soya.
- Matn kontrasti fonda kamida 4.5:1.

## 7. Matn va subtitrlar — 100% TOZA O'ZBEK LOTIN (UZ ishlarida)
- Ekrandagi barcha matn, sarlavha, kartochka va karaoke subtitrlar **100% toza o'zbek lotin**da:
  `o'`, `g'`, `sh`, `ch`, `ng`, tutuq belgisi kerak bo'lsa `'`.
- Whisper vaqtlari (`whisper_raw.json`) faqat **START/END** uchun ishlatiladi. Whisper matni
  (buzuq turkcha/ozarbayjoncha shakllar) hech qachon ekranga chiqarilmaydi —
  ko'rinadigan so'zlar doim `workspace/script_uz.txt` dan olinadi (`scripts/align_script.mjs`).
- Taqiqlangan harflar: `ə, ı, İ, ş, Ş, ç, Ç, ğ, Ğ, ö, Ö, ü, Ü, å, ā, ē`.
  Taqiqlangan shakllar: `milyon, som, xam, istemal, jamgarish, multiplicator` →
  to'g'risi: `million, so'm, ham, iste'mol, jamg'arish, multiplikator`.
- Subtitrlar karaoke uslubida: so'zlar gapirilayotgan vaqtda iliq krem rangda yonadi.

## 8. Audio strategiyasi
- **EN:** `scripts/tts_edge.py` (Edge TTS `en-US-AndrewNeural`) → `workspace/audio.mp3` +
  so'zma-so'z `workspace/timestamps.json` (WordBoundary). Whisper kerak emas.
- **UZ:** ElevenLabs uchun toza o'zbek lotin ssenariys (raqamlar/formulalar so'z bilan yozilgan) chiqariladi;
  tayyor `workspace/audio.mp3` kelgach `scripts/align_whisper.py` + `scripts/align_script.mjs` (forced alignment).

## 9. Preview Gate va Chunked Render (majburiy)
1. Har doim avval **20–30 s lik** `workspace/output/preview.mp4` chiqariladi va foydalanuvchi tasdiqlaydi.
2. Tasdiqlangach, xotira to'lmasligi uchun bo'limlab (chunklab) render qilinib FFmpeg bilan yig'iladi.
3. Har renderdan keyin QA: `ffprobe` (davomiylik, o'lcham, fps, pix_fmt, audio stream) + kamida 6 ta stills tekshiruvi.

## 10. Ovoz va SFX
- Asosiy ovoz nutq; SFX (whoosh/pop/chime) FFmpeg orqali `volume=0.10` darajasida aralashtiriladi.
- Yakuniy miksdagi nutq aniq eshitilishi, clipping bo'lmasligi shart (`loudnorm` yoki qo'lda tekshiruv).

## 11. Render texnikasi
- Playwright Chromium + CDP orqali kadr-kadr (frame-accurate), GSAP timeline `seek(t)` bilan boshqariladi;
  CSS `animation` yoki real vaqtga bog'liq effektlar ishlatilmaydi.
- Yakuniy: H.264 High, `yuv420p` (bt709), 30 fps, AAC 48 kHz stereo, `-movflags +faststart`.
- Vaqtinchalik fayllar `output/tmp/`, yakuniy fayllar `output/` (yangi ishlar uchun `workspace/output/`).

## 12. Shaxsiy fayllar va Git (avtomatik qoida)
- `.gitignore` ga qat'iy rioya qil: `node_modules/`, `workspace/*` (`.gitkeep` dan tashqari), `output/`,
  `audio/`, `images/*.jpeg|jpg|png`, `*.mp4|mp3|wav|webm`, `timestamps.json`, `whisper_raw.json`, `.env` — **hech qachon stage qilinmaydi**.
- Foydalanuvchi "GitHub'ga push qil" desa yoki skill kodi yangilansa, agent o'zi bajaradi:
  `git add .` → mazmunli `git commit -m "..."` → `git push origin main`.
- Har push oldidan `git status` bilan tekshir: birorta ham `.mp4/.mp3/.jpeg/.png/timestamps.json`
  staged bo'lmasligi 100% shart.
