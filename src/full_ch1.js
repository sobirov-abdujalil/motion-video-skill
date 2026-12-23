/* Bob 1 (36.04–108.5 s): S11–S22 — Daromad = Iste'mol + Jamg'arma, avtonom iste'mol */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.kin('s11', {
    kicker: 'KICHIK QAROR · KATTA TA\'SIR',
    title: "Oddiy qaroringiz — <span class=\"amber\">butun mamlakatni</span> harakatga keltiradi",
    big: { to: 1, sfx: '' }, unit: 'qaror',
    sub: 'Bitta oddiy tanlov — minglab odamlarning daromadi',
    chips: [['amber', 'Sizning daromadingiz'], ['emerald', 'Mamlakat iqtisodiyoti'], ['cream', 'Multiplikator samarasi']],
    color: 'emerald'
  }));

  B.push(F.flow('s12', {
    kicker: "IKKI MOYILLIK · BITTA NATIJA",
    title: "Iste'molga moyillik + jamg'arishga moyillik → <span class=\"amber\">multiplikator</span>",
    nodes: [
      { icon: 'wallet', ttl: 'Daromad', sub: "Qo'shimcha pul", c: 'cream' },
      { icon: 'shopping-cart', ttl: "Iste'mol (C)", sub: 'Sarflashga moyillik', c: 'amber' },
      { icon: 'piggy-bank', ttl: "Jamg'arma (S)", sub: "Yig'ishga moyillik", c: 'emerald' },
      { icon: 'repeat', ttl: 'Multiplikator', sub: 'Samara kuchayadi', c: 'amber', amt: { to: 5, sfx: '×' } }
    ],
    chip: "Ikki yo'l — bitta natija: samarali multiplikator",
    result: true
  }));

  B.push(F.chart('s13', {
    kicker: "DARSNING ASOSIY G'OYASI",
    title: 'Multiplikator <span class="amber">samarasi</span>',
    big: { to: 5, sfx: '×' }, bigUnit: 'o\'sish',
    chips: [['amber', '1 so\'m → 5 so\'m']],
    desc: "1 so'm qo'shimcha xarajat — bir necha barobar katta natija.",
    mode: 'v', cardTitle: "1 so'm qanday ko'payadi?",
    bars: [
      { v: 1, h: 18, lab: "Boshlang'ich", sfx: " so'm", mode: 'd1', c: 'cream' },
      { v: 2, h: 36, lab: '2-bosqich', sfx: " so'm", mode: 'd1', c: 'amber' },
      { v: 3, h: 54, lab: '3-bosqich', sfx: " so'm", mode: 'd1', c: 'amber' },
      { v: 4, h: 74, lab: '4-bosqich', sfx: " so'm", mode: 'd1', c: 'amber' },
      { v: 5, h: 100, lab: 'Natija', sfx: " so'm", mode: 'd1', c: 'green' }
    ],
    foot: "Har bosqichda 80% sarf — zanjir o'sib boradi"
  }));

  B.push(F.cmp('s14', {
    kicker: 'ASOSIY QOIDA',
    title: "Daromad ikki joyga ketadi: <span class=\"amber\">iste'mol</span> va <span class=\"emerald\">jamg'arma</span>",
    left: {
      c: 'amber', icon: 'shopping-cart', lab: "ISTE'MOL (C)", word: 'Sarflanadi',
      stat: { text: 'C' },
      items: [['Do\'kon va bozor'], ['Xizmatlar va to\'lovlar'], ['Bugungi ehtiyojlar']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: "JAMG'ARMA (S)", word: 'Olib qo\'yiladi',
      stat: { text: 'S' },
      items: [['Kelajakdagi xarajat'], ['Qora kun fondi'], ['Yangi maqsadlar uchun']]
    },
    winner: 'R'
  }));

  B.push(F.chart('s15', {
    kicker: 'FORMULA',
    title: 'Sof daromad = <span class="amber">C + S</span>',
    big: { to: 100, sfx: '%', color: 'emerald' }, bigUnit: 'taqsimot',
    chips: [['amber', 'C = 80%'], ['emerald', 'S = 20%']],
    desc: "Har bir so'm: yo iste'molga, yo jamg'armaga ketadi.",
    mode: 'stack', cardTitle: "Yd = C + S",
    bars: [
      { pct: 80, c: 'amber', lab: "Iste'mol (C) — 80%" },
      { pct: 20, c: 'green', lab: "Jamg'arma (S) — 20%" }
    ],
    legend: [
      { c: 'amber', t: "Iste'mol (C)", v: '80%' },
      { c: 'emerald', t: "Jamg'arma (S)", v: '20%', hl: true }
    ],
    foot: 'Boshqa yo\'l yo\'q — faqat C va S'
  }));

  B.push(F.flow('s16', {
    kicker: 'DAROMAD OQIMI',
    title: "Daromad oqimi: <span class=\"amber\">C</span> va <span class=\"emerald\">S</span> — boshqa yo'l yo'q",
    nodes: [
      { icon: 'wallet', ttl: 'Sof daromad', sub: 'Yd — qo\'lingizda', c: 'amber', amt: { to: 100, sfx: '%' } },
      { icon: 'shopping-cart', ttl: "Iste'mol (C)", sub: 'Xarajatga ketadi', c: 'amber' },
      { icon: 'piggy-bank', ttl: "Jamg'arma (S)", sub: 'Kelajakka qoladi', c: 'emerald' },
      { icon: 'ban', ttl: "Boshqa yo'l yo'q", sub: 'Yd = C + S', c: 'cream' }
    ],
    chip: 'Yd = C + S — o\'zgarmas taqsimot',
    result: true
  }));

  B.push(F.kin('s17', {
    kicker: 'FORMULA · YODLAB QOLING',
    title: "Ixtiyoriy daromad = <span class=\"amber\">iste'mol</span> + <span class=\"emerald\">jamg'arma</span>",
    formula: '<span class="ftok amber">Yd</span><span class="ftok eq">=</span><span class="ftok">C</span><span class="ftok eq">+</span><span class="ftok emerald">S</span>',
    sub: "Ixtiyoriy daromadning har bir so'mi shu ikki joyga bo'linadi",
    chips: [['amber', 'Yd — daromad'], ['amber', "C — iste'mol"], ['emerald', "S — jamg'arma"]],
    color: 'amber'
  }));

  B.push(F.splt('s18', {
    image: '02_basic_needs.jpeg',
    tag: 'Daromad: 0 so\'m', tagColor: 'coral',
    footSmall: 'TASAVVUR QILING',
    foot: 'Pul kelmadi',
    legs: [['coral', 'Daromad = 0']],
    kicker: 'EKSPERIMENT · DAROMAD NOL',
    title: 'Daromadingiz <span class="coral">nolga</span> teng bo\'ldi',
    sub: "Aytaylik, daromadingiz nolga teng bo'ldi. Pul kelmadi.",
    stat: { to: 0, unit: "so'm daromad", color: 'amber' },
    cards: [
      { icon: 'wallet', ttl: 'Hozirgi mablag\'lar', sub: 'bor puldan yashash davom etadi', c: 'a' },
      { icon: 'credit-card', ttl: 'Qarz imkoniyati', sub: 'keyin to\'lash sharti bilan', c: 'c' }
    ],
    note: 'Endi savol: xarajat ham nol bo\'ladimi?'
  }));

  B.push(F.kin('s19', {
    kicker: 'SAVOL',
    title: 'Xarajatingiz ham <span class="coral">nol</span> bo\'ladimi?',
    bigText: "YO'Q!",
    sub: 'Yeyish, ichish, kommunal to\'lovlar — barchasi baribir kerak',
    chips: [['coral', 'Avtonom iste\'mol'], ['cream', 'Minimal xarajatlar']],
    color: 'coral'
  }));

  B.push(F.flow('s20', {
    kicker: 'BARIBIR KERAK',
    title: "Yeyish, ichish va <span class=\"amber\">kommunal to'lovlar</span> kerak",
    nodes: [
      { icon: 'wallet', ttl: 'Minimal xarajat', sub: 'Daromad nol bo\'lsa ham', c: 'amber' },
      { icon: 'wheat', ttl: 'Yeyish', sub: 'Oziq-ovqat mahsulotlari', c: 'amber' },
      { icon: 'droplets', ttl: 'Ichish', sub: 'Suv va ichimliklar', c: 'amber' },
      { icon: 'receipt', ttl: 'Kommunal', sub: 'To\'lovlar kelaveradi', c: 'coral' },
      { icon: 'zap', ttl: 'Yorug\'lik', sub: 'Gaz, elektr, suv', c: 'amber' }
    ],
    chip: 'Daromad nol bo\'lsa ham hayot davom etadi'
  }));

  B.push(F.kin('s21', {
    kicker: 'YANGI TUSHUNCHA',
    title: "<span class=\"amber\">Avtonom iste'mol</span>",
    formula: '<span class="ftok">Daromad = 0</span><span class="ftok eq">→</span><span class="ftok coral">C &gt; 0</span>',
    sub: 'Daromad nol bo\'lganda ham minimal xarajatlar mavjud',
    chips: [['amber', 'Yeyish'], ['amber', 'Ichish'], ['coral', 'Kommunal to\'lovlar']],
    color: 'amber'
  }));

  B.push(F.splt('s22', {
    image: '02_basic_needs.jpeg',
    tag: 'Minimal xarajat', tagColor: 'amber',
    footSmall: 'QOPLANISH MANBASI',
    foot: 'Jamg\'arma yoki qarz',
    legs: [['emerald', 'Eski jamg\'arma'], ['coral', 'Qarz']],
    kicker: 'QANDAY QOPLANADI?',
    title: 'Bu qanday <span class="amber">qoplanadi?</span>',
    sub: "Bu — eski jamg'arma yoki qarz hisobiga qoplanadi.",
    cards: [
      { icon: 'piggy-bank', ttl: 'Eski jamg\'arma', sub: 'oldingi yig\'ilgan pullar', c: 'b' },
      { icon: 'credit-card', ttl: 'Qarz', sub: 'keyinchalik qaytarish bilan', c: 'c' }
    ],
    note: 'Vaqtinchalik yechim — endi moyillikka o\'tamiz'
  }));

  PV.buildCh1 = function (tl) { B.forEach((fn) => fn(tl)); };
})();
