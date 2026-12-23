/* Bob 4 (296.3–379.26 s): S55–S69 — Yig'indi 500 mlrd, K formulasi, qo'rquv */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.flow('s55', {
    kicker: 'PUL AYLANADI',
    title: "Pul qo'ldan qo'lga o'tadi — <span class=\"amber\">aylanaveradi</span>",
    nodes: [
      { icon: 'handshake', ttl: 'Qo\'ldan qo\'lga', sub: 'Har bosqich — yangi egasi', c: 'amber' },
      { icon: 'store', ttl: 'Yangi savdo', sub: 'Do\'kon yana sotadi', c: 'amber' },
      { icon: 'banknote', ttl: 'Yangi maosh', sub: 'Ishchi yana oladi', c: 'emerald' },
      { icon: 'repeat', ttl: 'Yana aylanadi', sub: '64 → 51,2 → 41 ...', c: 'emerald', amt: { to: 41, sfx: ' mlrd', mode: 'd1' } }
    ],
    chip: 'Har aylanishda — yangi daromad, yangi savdo',
    result: true
  }));

  B.push(F.kin('s56', {
    kicker: 'YANADA · YANADA',
    title: '<span class="wl">Yangi <span class="amber">savdo.</span></span><span class="wl">Yangi <span class="emerald">maosh.</span></span><span class="wl">Yangi <span class="amber">daromad.</span></span>',
    words: true,
    sub: 'Zanjir to\'xtamaydi — har bosqichda yangi imkoniyat',
    chips: [['amber', 'Savdo'], ['emerald', 'Maosh'], ['amber', 'Daromad']],
    color: 'emerald'
  }));

  B.push(F.chart('s57', {
    kicker: 'BARCHA BOSQICHLAR',
    title: "Yig'indi: 100 + 80 + 64 + 51,2 + ... = <span class=\"amber\">?</span>",
    big: { to: 336.2, mode: 'd1', delayFrac: 0.45, durFrac: 0.4 }, bigUnit: 'mlrd so\'m',
    chips: [['amber', 'Hali davom etadi...']],
    desc: 'Barcha bosqichlar yig\'indisi kutilmaganda katta chiqadi.',
    mode: 'v', cardTitle: 'Bosqichlar yig\'indisi',
    bars: [
      { v: 100, h: 100, lab: '1-bosqich', sfx: '', mode: 'd1', c: 'cream' },
      { v: 80, h: 80, lab: '2-bosqich', sfx: '', mode: 'd1', c: 'amber' },
      { v: 64, h: 64, lab: '3-bosqich', sfx: '', mode: 'd1', c: 'amber' },
      { v: 51.2, h: 52, lab: '4-bosqich', sfx: '', mode: 'd1', c: 'amber' },
      { v: 41, h: 42, lab: '5-bosqich', sfx: '', mode: 'd1', c: 'green' }
    ],
    foot: '100 + 80 + 64 + 51,2 + 41 = 336,2 mlrd (hali tugamadi)'
  }));

  B.push(F.kin('s58', {
    kicker: 'BOSHLANG\'ICH SUMMA',
    title: "Davlat <span class=\"amber\">atigi</span> 100 milliard so'm kiritdi",
    big: { to: 100 }, unit: 'mlrd so\'m',
    sub: 'Boshlanishi — atigi 100 mlrd. Kuzatib boring...',
    chips: [['amber', 'Kiritildi: 100 mlrd']],
    color: 'amber'
  }));

  B.push(F.cmp('s59', {
    kicker: 'KUTILMAGAN NATIJA',
    title: 'Kiritildi: <span class="muted">100 mlrd</span> ↔ Yaratildi: <span class="amber">500 mlrd</span>',
    left: {
      c: 'cream', icon: 'landmark', lab: 'KIRITILDI', word: 'Davlat',
      stat: { to: 100, sfx: ' mlrd', mode: 'd1' },
      items: [['Boshlang\'ich summa'], ['Atigi 100 mlrd']]
    },
    right: {
      c: 'amber', icon: 'trending-up', lab: 'YARATILDI', word: 'Iqtisodiyotda',
      stat: { to: 500, sfx: ' mlrd', mode: 'd1' },
      items: [['Jami yaratilgan daromad'], ['5 barobar ko\'p']]
    },
    winner: 'R'
  }));

  B.push(F.chart('s60', {
    kicker: '5 BAROBAR O\'SISH',
    title: "100 mlrd → <span class=\"amber\">500 mlrd</span>",
    big: { to: 500 }, bigUnit: 'mlrd so\'m',
    chips: [['amber', '5× o\'sish'], ['emerald', 'K = 5']],
    desc: "5 barobar o'sish: 100 mlrd → 500 mlrd.",
    mode: 'v', cardTitle: 'Boshlanish va natija',
    bars: [
      { v: 100, h: 22, lab: 'Kiritildi', sfx: ' mlrd', mode: 'd1', c: 'cream' },
      { v: 500, h: 100, lab: 'Yaratildi', sfx: ' mlrd', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'Natija — boshlang\'ichidan 5 barobar katta'
  }));

  B.push(F.kin('s61', {
    kicker: 'FORMULA · MULTIPLIKATOR',
    title: 'Multiplikator <span class="amber">formulasi</span>',
    formula: '<span class="ftok amber">K = 1 ÷ (1 − MPC)</span><span class="ftok eq">=</span><span class="ftok emerald">1 ÷ MPS</span>',
    sub: "Formula: K = 1 ÷ (1 − MPC) = 1 ÷ MPS",
    chips: [['amber', 'K — koeffitsiyent'], ['emerald', 'MPS — kalit']],
    color: 'emerald'
  }));

  B.push(F.cmp('s62', {
    kicker: 'FORMULAGA QO\'YAMIZ',
    title: '<span class="amber">MPC = 0,8</span> ↔ <span class="emerald">MPS = 0,2</span>',
    left: {
      c: 'amber', icon: 'shopping-cart', lab: '1 − MPC', word: '1 − 0,8',
      stat: { to: 0.2, sfx: '', mode: 'd1' },
      items: [['Maxraj: 1 − 0,8 = 0,2'], ['Demak, K = 1 ÷ 0,2']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: 'MPS', word: '0,2',
      stat: { to: 0.2, sfx: '', mode: 'd1' },
      items: [['MPS — jamg\'arma ulushi'], ['K = 1 ÷ MPS']]
    },
    winner: 'R'
  }));

  B.push(F.chart('s63', {
    kicker: 'HISOBLAYMIZ',
    title: "1 ÷ 0,2 = <span class=\"amber\">5</span> → multiplikator 5",
    big: { to: 5, sfx: '', color: 'amber' }, bigUnit: '×',
    chips: [['emerald', 'K = 5']],
    desc: '1 ÷ 0,2 = 5 → multiplikator 5.',
    mode: 'v', cardTitle: '1 dan 5 gacha',
    bars: [
      { v: 1, h: 20, lab: '1 ÷ 0,2', sfx: '', mode: 'd1', c: 'cream' },
      { v: 2, h: 40, lab: '×2', sfx: '', mode: 'd1', c: 'amber' },
      { v: 3, h: 60, lab: '×3', sfx: '', mode: 'd1', c: 'amber' },
      { v: 5, h: 100, lab: 'K = 5', sfx: '', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'Multiplikator = 5'
  }));

  B.push(F.cmp('s64', {
    kicker: 'QO\'RQUV · XAVOTIR',
    title: "Qo'rquv: <span class=\"emerald\">20% jamg'arma</span> ↔ <span class=\"coral\">50% jamg'arma</span>",
    left: {
      c: 'emerald', icon: 'piggy-bank', lab: 'XOTIRJAMLIK', word: 'MPS = 0,2',
      stat: { to: 0.2, sfx: '', mode: 'd1' },
      items: [['K = 1 ÷ 0,2 = 5'], ['Zanjir kuchli aylanadi']]
    },
    right: {
      c: 'coral', icon: 'shield', lab: 'QO\'RQUV', word: 'MPS = 0,5',
      stat: { from: 0.2, to: 0.5, sfx: '', mode: 'd1' },
      items: [['Yarim pul yig\'iladi', 'x'], ['K = 1 ÷ 0,5 = 2', 'x']]
    },
    winner: 'L'
  }));

  B.push(F.kin('s65', {
    kicker: 'QO\'RQUV HOLATI',
    title: "Endi hisoblang: <span class=\"coral\">1 ÷ 0,5</span>",
    formula: '<span class="ftok coral">1 ÷ 0,5 = 2</span>',
    sub: 'Jamg\'arma 50% bo\'lsa, multiplikator ikki barobar tushadi',
    chips: [['coral', 'MPS = 0,5'], ['coral', 'K = 2']],
    color: 'coral'
  }));

  B.push(F.chart('s66', {
    kicker: 'QO\'RQUV OQIBATI',
    title: "100 mlrd → <span class=\"coral\">200 mlrd</span> <span class=\"muted\">(500 emas!)</span>",
    big: { to: 200, color: 'amber' }, bigUnit: 'mlrd so\'m',
    chips: [['coral', 'K = 2'], ['amber', '500 emas — 200']],
    desc: "100 mlrd → 200 mlrd (500 emas!) — qo'rquv zanjirni qisqa qiladi.",
    mode: 'v', cardTitle: 'Ikki stsenariy taqqoslovi',
    bars: [
      { v: 500, h: 100, lab: 'Xotirjamlikda', sfx: ' mlrd', mode: 'd1', c: 'coral', cross: true },
      { v: 200, h: 42, lab: "Qo'rquvda", sfx: ' mlrd', mode: 'd1', c: 'amber' }
    ],
    foot: 'Farq: 500 mlrd ↔ 200 mlrd'
  }));

  B.push(F.kin('s67', {
    kicker: 'QOIDA',
    title: "Ko'p sarflash → <span class=\"amber\">katta multiplikator</span>",
    bigText: 'K ↑',
    sub: "Qoida: ko'p sarflash → katta multiplikator",
    chips: [['amber', 'Sarflash ↑'], ['emerald', 'K ↑'], ['cream', 'Iqtisodiyot tez jonlanadi']],
    color: 'emerald'
  }));

  B.push(F.flow('s68', {
    kicker: 'TEZ JONLANISH',
    title: "Multiplikator katta → iqtisodiyot <span class=\"emerald\">tez jonlanadi</span>",
    nodes: [
      { icon: 'trending-up', ttl: 'Sarflash ↑', sub: 'Ko\'proq xarajat', c: 'amber' },
      { icon: 'repeat', ttl: 'Multiplikator ↑', sub: 'K katta bo\'ladi', c: 'amber' },
      { icon: 'banknote', ttl: 'Daromadlar ↑', sub: 'Ko\'pchilikka yetadi', c: 'emerald' },
      { icon: 'factory', ttl: 'Iqtisodiy o\'sish', sub: 'Ishlab chiqarish jonlanadi', c: 'emerald' }
    ],
    chip: 'Katta K — tez jonlanadigan iqtisodiyot',
    result: true
  }));

  B.push(F.splt('s69', {
    image: '03_market_shop.jpeg',
    tag: 'Bozor sekinlashadi', tagColor: 'coral',
    footSmall: 'AGAR HAMMA YIG\'SA',
    foot: 'Uyda saqlangan pul',
    legs: [['coral', 'Savdo ↓'], ['coral', 'K ↓']],
    kicker: 'TESKARI STSENARIY',
    title: "Hamma pulni yig'ib uyda saqlasa — <span class=\"coral\">bozor sekinlashadi</span>",
    sub: "Hamma pulni yig'ib uyda saqlasa — bozor sekinlashadi, zanjir uziladi.",
    cards: [
      { icon: 'bed', ttl: 'Yostiq ostida', sub: 'pul aylanmaydi', c: 'c' },
      { icon: 'store', ttl: 'Bozor jim', sub: 'talab kamayadi', c: 'c' }
    ],
    note: 'Endi: O\'zbekiston iqtisodiyotida bu qanday ishlaydi?'
  }));

  PV.buildCh4 = function (tl) { B.forEach((fn) => fn(tl)); };
})();
