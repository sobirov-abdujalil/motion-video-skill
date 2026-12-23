# SKILL.md — Animatsiya shablonlari (5 layout)

> Universal skill qo'llanmasi repo ildizidagi `SKILL.md` da (Dual Mode, audio strategiyasi, render/QA).
> Bu fayl — 5 layoutning batafsil vizual shablonlari.

Bu fayl ushbu repodagi barcha mikro-sahnalar uchun vizual shablonlarni belgilaydi.
Har bir sahna `scenes_plan.json` dagi `layout` maydoni bo'yicha quyidagi 5 shablondan birini oladi.
**Rotatsiya qoidasi:** ketma-ket ikki marta bir xil layout ishlatilmaydi (`A → B → C → D → E → A ...` yoki boshqa tartibda, lekin `plan[i].layout !== plan[i-1].layout`).

Umumiy texnik asos: 1920×1080 stage, `#0F172A` fon, nozik grid + particle qatlami, `Plus Jakarta Sans` shrifti,
glassmorphism kartochkalar (`backdrop-filter: blur(12px)`), GSAP timeline bilan kadr-kadr `seek(t)`.
Barcha matnlar **toza o'zbek lotin** yozuvida.

---

## 1. `kinetic` — Kinetic Typography
**Vazifa:** katta raqam yoki kalit so'zni `scale + blur → sharp` bilan sahnaga kiritish; sahna ichida raqam o'zgarishi yoki so'z almashtirilishi.

- Markazda 1 ta katta raqam (160–260 px, weight 800, `font-variant-numeric: tabular-nums`) yoki 2–3 qatorli kalit so'z.
- Kirish: `scale: 1.35 → 1`, `filter: blur(18px) → blur(0px)`, `opacity: 0 → 1` (0.6 s, `power3.out`).
- Urg'u rangi: raqam oltin-amber `#F59E0B` yoki zumrad `#10B981`; atrofdagi izoh iliq krem `#F1EEE1`.
- Sub-beat (har ≤4 s): raqam counter bilan o'zgaradi (masalan `0 → 1 000 000`), so'z almashadi yoki orqa fondagi glow pulsatsiya qiladi.
- Pastda kichik label-chip (glassmorphism) va yuqorida bo'lim belgisi.
- **Ishlatish:** intro/bo'lim sarlavhalari, muhim raqamlar (1 000 000 so'm, 100 mlrd, 500 mlrd, 5x), ta'riflar.

## 2. `split` — Split-Screen (rasm + formula)
**Vazifa:** chapda `.jpeg` rasm Ken Burns zoom bilan, o'ngda glassmorphism formula/kartochka.

- Chap panel (52% kenglik): rasm `object-fit: cover`, doimiy Ken Burns (`scale: 1.06 → 1.16`, sekin pan), ustida navy gradient overlay va yorqinlik uchun nozik vignette.
- O'ng panel (48%): 1–2 glassmorphism kartochka — sarlavha, formula yoki 2–3 qatorli izoh; raqamlar katta va qalin.
- Rasm hech qachon 5–6 soniyadan ortiq qotib qolmaydi; sahna tugashi bilan layout almashadi.
- Kirish: chap panel `x: -60 → 0`, o'ng kartochkalar `x: 60 → 0` + stagger; ichki elementlar 2–3 s da birin-ketin yorqinlashadi.
- **Ishlatish:** hayotiy misollar (01–08 rasmlar): tanlov, ehtiyojlar, bozor, yo'l qurilishi, pul zanjiri, O'zbekiston iqtisodiyoti, sizib chiqish, bank.

## 3. `chart` — Live Data Chart
**Vazifa:** SVG/HTML bar-chart, progress ring yoki stacked bar + counter animation (`0 → 1 000 000`, `0 → 500 mlrd`).

- 4–7 ta bar (yoki 2–3 gorizontal stacked bar); balandlik/kenglik GSAP bilan `scaleY/scaleX: 0 → 1` yoki `width: 0 → N%`.
- Har bir bar yonida/tagida tabular counter: `0 → yakuniy qiymat` (masalan 100 → 80 → 64 → 51.2 → 41 ...).
- Ranglar: o'sish/daromad `#10B981`, natija/multiplikator `#F59E0B`, xarajat/sizib chiqish `#EF4444`, neytral `#F1EEE1`.
- Grid chiziqlari va o'qlar nozik; legend glassmorphism chip ko'rinishida.
- Sub-beat: har 1.5–2.5 s da keyingi bar/counter yangilanadi; sahna oxirida yakuniy katta raqam pop bo'ladi.
- **Ishlatish:** 80/20 taqsimot, multiplikator zanjiri (100, 80, 64, 51.2...), 5x va 2x taqqoslash, O'zbekiston 70–75% / 25%, 500 mlrd va 200 mlrd natijalar.

## 4. `flow` — Flow Diagram (pul oqimi)
**Vazifa:** Lucide ikonkalari + SVG `stroke-dashoffset` chiziqlar bilan pul oqimini ko'rsatish.

- 3–5 ta tugun (kartochka/doira) gorizontal yoki yoy bo'ylab joylashadi; har birida Lucide ikonka (`hard-hat`, `store`, `wheat`, `laptop`, `landmark`, `ship`, `smartphone`, `banknote`, `piggy-bank`, `factory`...).
- Tugunlar orasida SVG path: `stroke-dasharray = uzunlik`, `stroke-dashoffset: uzunlik → 0` (0.8–1.2 s), so'ng yorug' nuqta (coin particle) path bo'ylab oqadi.
- Har bir tugun navbat bilan `scale: 0.9 → 1` + glow bilan faollashadi; summalar counter bilan oshadi.
- "Sizib chiqish" sahnasida chiziq korall `#EF4444` rangda chetga (import tomonga) uziladi va uzilish nuqtasi X bilan belgilanadi.
- **Ishlatish:** multiplikator zanjiri bosqichlari, davlat → qurilish → do'kon → dehqon → xizmatlar, bank orqali investitsiya, import sizib chiqishi, soliq/yostiq ostidagi pul.

## 5. `comparison` — Comparison Grid
**Vazifa:** ikki ustunli dinamik taqqoslash kartochkalari (chap/o'ng yoki yuqori/pastki).

- 2 ustunli grid; har ustunda sarlavha, katta raqam/foiz, 2–3 ta bullet va Lucide ikonka.
- Chap ustun ko'pincha iliq krem/amber yoki zumrad; o'ng ustun korall yoki slate; muhim farq glow bilan ajratiladi.
- Kirish: ustunlar `y: 40 → 0` + stagger; raqamlar counter bilan to'ladi; g'olib tomon (yoki muvozanat) 0.4 s kechikish bilan yorqinlashadi.
- Sub-beat: qarama-qarshi ustun lahzada o'zgaradi (masalan MPC 0.8 ↔ MPS 0.2; 500 mlrd ↔ 200 mlrd; 80% ↔ 20%).
- **Ishlatish:** iste'mol ↔ jamg'arma, MPC ↔ MPS, 80/20, 5x ↔ 2x, mahalliy ↔ import, "yostiq ostida" ↔ "bankda".

---

## Umumiy vaqt va ritm qoidalari
1. Sahna kirishi 0.5–0.8 s, asosiy rivojlanish 2–4 s, chiqishi 0.3–0.5 s.
2. Har bir sahnada kamida bitta **raqamli o'zgarish** yoki **yangi element** bo'ladi — 5 soniyalik statik kadr taqiqlanadi.
3. Subtitrlar pastda alohida qatlamda (`.subtitle-layer`), progress bar yuqorida (`.topbar`), ular sahna layoutiga ta'sir qilmaydi.
4. Layout almashinuvi 0.25–0.4 s crossfade + slight scale bilan amalga oshiriladi; ketma-ket bir xil layout ishlatilmaydi.
5. Har bir sahnaning `animation` maydonida ishlatilgan effektlar kalit so'zlar bilan yoziladi: `blur-reveal`, `counter`, `ken-burns`, `bars`, `stroke-dashoffset`, `stagger-cards`, `pulse-glow`, `pop`, `shimmer`.
