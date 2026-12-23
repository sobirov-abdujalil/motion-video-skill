/* Bob 5 (379.26–460.42 s): S70–S82 — O'zbekiston, K=4, sizib chiqish */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.kin('s70', {
    kicker: 'O\'ZBEKISTON · AMALIYOT',
    title: "O'zbekiston iqtisodiyotida bu <span class=\"amber\">qanday ishlaydi?</span>",
    bigText: 'UZ',
    sub: 'Nazariyadan — real hayotga: O\'zbekiston misolida',
    chips: [['amber', 'Aholi daromadi'], ['emerald', 'Kundalik ehtiyojlar'], ['cream', 'Mahalliy bozor']],
    color: 'emerald'
  }));

  B.push(F.splt('s71', {
    image: '06_uzbekistan_economy.jpeg',
    tag: 'Sarflash ulushi yuqori', tagColor: 'amber',
    footSmall: 'O\'ZBEKISTON · AHOLI',
    foot: 'Kundalik ehtiyojlar',
    legs: [['amber', '75% sarf']],
    kicker: 'O\'ZBEKISTON · HOLAT',
    title: "Kundalik ehtiyojlarga sarf ulushi <span class=\"amber\">ancha yuqori</span>",
    sub: "Kundalik ehtiyojlarga sarf ulushi ancha yuqori — odamlar ko'proq sarflaydi.",
    stat: { to: 75, unit: '% sarf', color: 'amber', sfx: '%' },
    cards: [
      { icon: 'shopping-basket', ttl: 'Oziq-ovqat', sub: 'kundalik xarajat', c: 'a' },
      { icon: 'banknote', ttl: 'Daromadning 75% i', sub: 'iste\'molga ketadi', c: 'b' }
    ],
    note: 'Raqamlarni aniq ko\'ramiz — keyingi sahna'
  }));

  B.push(F.chart('s72', {
    kicker: 'O\'ZBEKISTON · AHOLI DAROMADI',
    title: "<span class=\"amber\">70–75%</span> iste'mol, <span class=\"emerald\">25%</span> jamg'arma",
    big: { to: 75, sfx: '%', color: 'amber' }, bigUnit: 'iste\'mol',
    chips: [['amber', '75% — sarf'], ['emerald', '25% — jamg\'arma']],
    desc: "Aholi daromadi: 70–75% iste'mol, 25% jamg'arma.",
    mode: 'stack', cardTitle: 'Aholi daromadi taqsimoti',
    bars: [
      { pct: 75, c: 'amber', lab: "Iste'mol — 70–75%" },
      { pct: 25, c: 'green', lab: "Jamg'arma — 25%" }
    ],
    legend: [
      { c: 'amber', t: "Iste'mol (C)", v: '70–75%' },
      { c: 'emerald', t: "Jamg'arma (S)", v: '25%', hl: true }
    ]
  }));

  B.push(F.cmp('s73', {
    kicker: 'O\'ZBEKISTON · MOYILLIKLAR',
    title: "O'zbekistonda: <span class=\"amber\">MPC ≈ 0,75</span> ↔ <span class=\"emerald\">MPS ≈ 0,25</span>",
    left: {
      c: 'amber', icon: 'shopping-cart', lab: 'MPC ≈ 0,75', word: 'Iste\'molga',
      stat: { to: 0.75, sfx: '', mode: 'd2' },
      items: [['Daromadning 75% i sarf'], ['Yuqori iste\'mol moyilligi']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: 'MPS ≈ 0,25', word: 'Jamg\'armaga',
      stat: { to: 0.25, sfx: '', mode: 'd2' },
      items: [['Daromadning 25% i qoladi'], ['K = 1 ÷ 0,25']]
    },
    winner: 'L'
  }));

  B.push(F.kin('s74', {
    kicker: 'O\'ZBEKISTON · HISOB',
    title: "Endi hisoblang: <span class=\"amber\">1 ÷ 0,25</span>",
    formula: '<span class="ftok amber">1 ÷ 0,25 = 4</span>',
    sub: 'O\'zbekiston multiplikatori taxminan 4 ga teng',
    chips: [['amber', 'MPS ≈ 0,25'], ['emerald', 'K = 4']],
    color: 'emerald'
  }));

  B.push(F.splt('s75', {
    image: '04_road_construction.jpeg',
    tag: 'Yo\'l · Maktab · Zavod', tagColor: 'emerald',
    footSmall: 'DAVLAT SARFI',
    foot: 'Yo\'l, maktab, zavod',
    legs: [['emerald', 'K = 4']],
    kicker: 'AMALIY MIQYOS',
    title: "Yo'l qurilishi, maktab, zavod yoki <span class=\"emerald\">kichik biznes</span>",
    sub: "Yo'l qurilishi, maktab, zavod yoki kichik biznes — har biri zanjir boshlaydi.",
    cards: [
      { icon: 'hard-hat', ttl: 'Yo\'l qurilishi', sub: 'infratuzilma', c: 'b' },
      { icon: 'graduation-cap', ttl: 'Maktab', sub: 'ta\'lim', c: 'b' },
      { icon: 'factory', ttl: 'Zavod va biznes', sub: 'ish o\'rinlari', c: 'a' }
    ],
    note: 'Har 1 mlrd — 4 mlrd YIM bo\'ladi'
  }));

  B.push(F.chart('s76', {
    kicker: 'O\'ZBEKISTON · SAMARA',
    title: "Har 1 mlrd so'm → <span class=\"amber\">4 mlrd</span> YIM o'sishi",
    big: { to: 4 }, bigUnit: 'mlrd so\'m',
    chips: [['amber', '1 mlrd → 4 mlrd'], ['emerald', 'K = 4']],
    desc: "Har 1 mlrd so'm → 4 mlrd so'm YIM o'sishi.",
    mode: 'v', cardTitle: '1 mlrd qanday ko\'payadi?',
    bars: [
      { v: 1, h: 25, lab: 'Kiritildi', sfx: ' mlrd', mode: 'd1', c: 'cream' },
      { v: 2, h: 50, lab: '×2', sfx: ' mlrd', mode: 'd1', c: 'amber' },
      { v: 3, h: 75, lab: '×3', sfx: ' mlrd', mode: 'd1', c: 'amber' },
      { v: 4, h: 100, lab: 'YIM o\'sishi', sfx: ' mlrd', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'K = 4 — O\'zbekiston uchun taxminiy qiymat'
  }));

  B.push(F.kin('s77', {
    kicker: 'REAL HAYOTDAGI TO\'SIQ',
    title: "Real hayotdagi to'siq: <span class=\"coral\">«SIZIB CHIQISH»</span>",
    huge: 118,
    sub: 'Pul zanjirdan chiqib ketsa, multiplikator kichrayadi',
    chips: [['coral', 'Import'], ['coral', 'Soliqlar'], ['coral', 'Yostiq ostidagi naqd']],
    color: 'coral'
  }));

  B.push(F.splt('s78', {
    image: '07_leakage_import.jpeg',
    tag: 'Import xarid', tagColor: 'coral',
    footSmall: 'SIZIB CHIQISH · MISOL',
    foot: 'Chet el tovari',
    legs: [['coral', 'Pul chet elga']],
    kicker: 'SIZIB CHIQISH · MISOL',
    title: "Maoshga mahalliy emas, <span class=\"coral\">chet eldan kelgan</span> telefon yoki mashina olindi",
    sub: "Maoshga mahalliy emas, chet eldan kelgan telefon yoki mashina olindi — pul mamlakatdan chiqdi.",
    cards: [
      { icon: 'smartphone', ttl: 'Telefon', sub: 'chet el brendi', c: 'c' },
      { icon: 'car', ttl: 'Mashina', sub: 'import mahsulot', c: 'c' }
    ],
    note: 'Pul zanjirdan uzilib ketdi — keyingi sahna'
  }));

  B.push(F.flow('s79', {
    kicker: 'SIZIB CHIQISH · ZANJIR',
    title: "Pul zanjirdan uzilib, <span class=\"coral\">chet el iqtisodiyotiga</span> chiqib ketadi",
    nodes: [
      { icon: 'wallet', ttl: 'Maosh', sub: 'Ishchi oladi', c: 'amber' },
      { icon: 'smartphone', ttl: 'Telefon', sub: 'Import xarid', c: 'coral' },
      { icon: 'ship', ttl: 'Chet eldan', sub: 'Mahsulot keladi', c: 'coral' },
      { icon: 'trending-down', ttl: 'Bizning K ↓', sub: 'Zanjir zaiflashadi', c: 'coral' }
    ],
    chip: 'Pul chet elga ketdi — bizning zanjir uzildi',
    chipColor: 'coral',
    leak: { icon: 'globe', ttl: 'Chet el iqtisodiyoti', sub: 'Pul u yerda aylanadi' }
  }));

  B.push(F.kin('s80', {
    kicker: 'XULOSA QISMI',
    title: "Pul chet elga ketdi — <span class=\"coral\">bizning zanjir uzildi</span>",
    bigText: 'UZILDI',
    sub: 'Mahalliy zanjirda qolmagan pul multiplikator yaratmaydi',
    chips: [['coral', 'Zanjir uzildi'], ['coral', 'K ↓']],
    color: 'coral'
  }));

  B.push(F.cmp('s81', {
    kicker: 'SIZIB CHIQISH · TA\'SIR',
    title: "Boshqa davlat multiplikatori ↑ ↔ <span class=\"coral\">Bizning multiplikator ↓</span>",
    left: {
      c: 'amber', icon: 'globe', lab: 'BOSHQA DAVLAT', word: 'K ↑',
      stat: { to: 5, sfx: '×', mode: 'd1' },
      items: [['Pul u yerda aylanadi'], ['Ularning K si o\'sadi']]
    },
    right: {
      c: 'coral', icon: 'trending-down', lab: 'BIZNING DAVLAT', word: 'K ↓',
      stat: { to: 2, sfx: '×', mode: 'd1' },
      items: [['Pul bizdan chiqib ketdi', 'x'], ['Bizning K kichraydi', 'x']]
    },
    winner: 'L'
  }));

  B.push(F.flow('s82', {
    kicker: 'BOSHQA TO\'SIQLAR',
    title: "Soliqlar va yostiq ostidagi naqd pullar ham <span class=\"coral\">multiplikatorni pasaytiradi</span>",
    nodes: [
      { icon: 'banknote', ttl: 'Daromad', sub: 'Pul qo\'lda', c: 'amber' },
      { icon: 'landmark', ttl: 'Soliqlar', sub: 'Davlat ulushi', c: 'coral' },
      { icon: 'bed', ttl: 'Yostiq osti', sub: 'Naqd pul yashirinadi', c: 'coral' },
      { icon: 'trending-down', ttl: 'K ↓', sub: 'Samara pasayadi', c: 'coral' }
    ],
    chip: 'Har bir sizib chiqish — kichikroq K',
    chipColor: 'coral',
    result: true
  }));

  PV.buildCh5 = function (tl) { B.forEach((fn) => fn(tl)); };
})();
