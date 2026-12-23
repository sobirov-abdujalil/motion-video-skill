/* Bob 6 (460.42–526.28 s): S83–S94 — 3 xulosa, 3 amaliy taklif */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.kin('s83', {
    kicker: 'XULOSALAR',
    title: "Uchta <span class=\"amber\">aniq xulosa</span>",
    big: { to: 3 },
    sub: 'Darsning eng muhim uch fikri',
    chips: [['amber', '1-xulosa'], ['emerald', '2-xulosa'], ['cream', '3-xulosa']],
    color: 'amber'
  }));

  B.push(F.cmp('s84', {
    kicker: '1-XULOSA',
    title: "Iste'mol ↔ jamg'arma — <span class=\"amber\">bir tanganing ikki tomoni</span>",
    left: {
      c: 'amber', icon: 'coins', lab: 'TANGA · 1-TOMON', word: "Iste'mol",
      stat: { to: 80, sfx: '%' },
      items: [['Bugungi xarajat'], ['Zanjirni harakatga keltiradi']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: 'TANGA · 2-TOMON', word: "Jamg'arma",
      stat: { to: 20, sfx: '%' },
      items: [['Kelajakdagi xarajat'], ['Hozircha aylanmaydi']]
    },
    winner: 'R'
  }));

  B.push(F.chart('s85', {
    kicker: '2-XULOSA',
    title: "Har bir to'g'ri xarajat → <span class=\"amber\">bir necha barobar foyda</span>",
    big: { to: 5, sfx: '×' }, bigUnit: 'foyda',
    chips: [['amber', "1 so'm → 5 so'm"]],
    desc: "2-xulosa: har bir to'g'ri xarajat → bir necha barobar foyda.",
    mode: 'v', cardTitle: "1 so'm qanday o'sadi?",
    bars: [
      { v: 1, h: 20, lab: "1 so'm", sfx: '', mode: 'd1', c: 'cream' },
      { v: 3, h: 58, lab: "3 so'm", sfx: '', mode: 'd1', c: 'amber' },
      { v: 5, h: 100, lab: "5 so'm", sfx: '', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'To\'g\'ri xarajat — ko\'payuvchi kuch'
  }));

  B.push(F.splt('s86', {
    image: '06_uzbekistan_economy.jpeg',
    tag: 'Iste\'mol talabi yuqori', tagColor: 'emerald',
    footSmall: '3-XULOSA · O\'ZBEKISTON',
    foot: 'Yuqori talab',
    legs: [['emerald', '75% iste\'mol']],
    kicker: '3-XULOSA',
    title: "O'zbekistonda iste'mol talabi <span class=\"emerald\">yuqori</span>",
    sub: "3-xulosa: O'zbekistonda iste'mol talabi yuqori — bu kuchli multiplikator demakdir.",
    stat: { to: 75, unit: '% iste\'mol', color: 'emerald', sfx: '%' },
    cards: [
      { icon: 'shopping-cart', ttl: 'Yuqori talab', sub: 'bozor jonli', c: 'b' },
      { icon: 'repeat', ttl: 'Kuchli zanjir', sub: 'K ≈ 4', c: 'a' }
    ],
    note: 'Endi: nima qilish kerak?'
  }));

  B.push(F.flow('s87', {
    kicker: '3-XULOSA · ZANJIR',
    title: "Iste'mol talabi → multiplikator → <span class=\"emerald\">iqtisodiy o'sish</span>",
    nodes: [
      { icon: 'shopping-cart', ttl: 'Iste\'mol talabi', sub: 'Aholi sarflaydi', c: 'amber' },
      { icon: 'repeat', ttl: 'Multiplikator', sub: 'K ≈ 4', c: 'amber', amt: { to: 4, sfx: '×', mode: 'd1' } },
      { icon: 'trending-up', ttl: "Iqtisodiy o'sish", sub: 'YIM oshadi', c: 'emerald' }
    ],
    chip: 'Talab — o\'sishning dvigateli',
    result: true
  }));

  B.push(F.kin('s88', {
    kicker: 'AMALIY QADAM',
    title: "Nima qilish kerak? <span class=\"amber\">Uchta amaliy taklif</span>",
    big: { to: 3 },
    sub: 'Har birimiz qila oladigan uchta qadam',
    chips: [['amber', '1-taklif'], ['emerald', '2-taklif'], ['cream', '3-taklif']],
    color: 'emerald'
  }));

  B.push(F.splt('s89', {
    image: '08_bank_invest.jpeg',
    tag: '1-taklif', tagColor: 'emerald',
    footSmall: '1-TAKLIF · PULNI ISHGA',
    foot: 'Yostiq ostidan — bankka',
    legs: [['emerald', 'Bank'], ['amber', 'Investitsiya']],
    kicker: '1-TAKLIF',
    title: "Bo'sh pullarni <span class=\"emerald\">yostiq ostidan</span> chiqarish",
    sub: "1-taklif: bo'sh pullarni yostiq ostidan chiqarish — pul ishlay boshlaydi.",
    cards: [
      { icon: 'landmark', ttl: 'Bank amanatlari', sub: 'xavfsiz va foydali', c: 'b' },
      { icon: 'trending-up', ttl: 'Kapital bozori', sub: 'investitsiya imkoniyati', c: 'a' }
    ],
    note: 'Pul ishlasa — zanjir ham ishlaydi'
  }));

  B.push(F.flow('s90', {
    kicker: '1-TAKLIF · ZANJIR',
    title: "Bank amanatlari va kapital bozori → tadbirkorlik → <span class=\"emerald\">ishlab chiqarish</span>",
    nodes: [
      { icon: 'landmark', ttl: 'Bank amanatlari', sub: 'Pul bankka keladi', c: 'emerald' },
      { icon: 'trending-up', ttl: 'Kapital bozori', sub: 'Mablag\' taqsimlanadi', c: 'emerald' },
      { icon: 'briefcase', ttl: 'Tadbirkorlik', sub: 'Biznes boshlanadi', c: 'amber' },
      { icon: 'factory', ttl: 'Ishlab chiqarish', sub: 'Mahsulot yaratiladi', c: 'emerald' }
    ],
    chip: 'Yostiq ostidagi pul — bank orqali iqtisodiyotda',
    result: true
  }));

  B.push(F.kin('s91', {
    kicker: '2-TAKLIF',
    title: "Sifatli <span class=\"emerald\">mahalliy mahsulotlarni</span> ko'paytirish",
    sub: "2-taklif: sifatli mahalliy mahsulotlarni ko'paytirish — pul uyda qoladi",
    chips: [['emerald', 'Mahalliy mahsulot', 'factory'], ['amber', 'Sifat', 'shield-check'], ['cream', 'Ish o\'rinlari', 'briefcase']],
    color: 'emerald'
  }));

  B.push(F.cmp('s92', {
    kicker: '2-TAKLIF · TANLOV',
    title: '<span class="emerald">Mahalliy mahsulot ↑</span> ↔ <span class="coral">Import ↓</span>',
    left: {
      c: 'emerald', icon: 'factory', lab: 'MAHALLIY', word: 'O\'sadi ↑',
      stat: { to: 75, sfx: '%', from: 40 },
      items: [['Pul mahalliy zanjirda qoladi'], ['Ish o\'rni yaratiladi']]
    },
    right: {
      c: 'coral', icon: 'ship', lab: 'IMPORT', word: 'Tushadi ↓',
      stat: { to: 25, sfx: '%', from: 60 },
      items: [['Sizib chiqish kamayadi'], ['K kattalashadi', 'check']]
    },
    winner: 'L'
  }));

  B.push(F.flow('s93', {
    kicker: '3-TAKLIF',
    title: "Davlat mablag'larini <span class=\"amber\">ta'lim va infratuzilmaga</span> yo'naltirish",
    nodes: [
      { icon: 'landmark', ttl: 'Davlat mablag\'i', sub: 'Byudjet resursi', c: 'amber' },
      { icon: 'graduation-cap', ttl: "Ta'lim", sub: 'Kadrlar tayyorlanadi', c: 'emerald' },
      { icon: 'hard-hat', ttl: 'Infratuzilma', sub: 'Yo\'l va tarmoqlar', c: 'amber' },
      { icon: 'laptop', ttl: 'Texnologiyalar', sub: 'Zamonaviy ishlab chiqarish', c: 'emerald' }
    ],
    chip: '3-taklif: investitsiya — kelajakka',
    result: true
  }));

  B.push(F.chart('s94', {
    kicker: '3-TAKLIF · NATIJA',
    title: "Uzoq muddatli natija: <span class=\"amber\">ta'lim, infratuzilma, texnologiyalar</span>",
    big: { to: 100, sfx: '%' }, bigUnit: 'samaradorlik',
    chips: [['emerald', 'Uzoq muddatli foyda']],
    desc: "Uzoq muddatli natija: ta'lim, infratuzilma, texnologiyalar — kelajak poydevori.",
    mode: 'v', cardTitle: 'Kelajakka investitsiya',
    bars: [
      { v: 35, h: 35, lab: "Ta'lim", sfx: '%', mode: 'd1', c: 'amber' },
      { v: 65, h: 65, lab: 'Infratuzilma', sfx: '%', mode: 'd1', c: 'amber' },
      { v: 100, h: 100, lab: 'Texnologiyalar', sfx: '%', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'Bugungi sarmoya — ertangi o\'sish'
  }));

  PV.buildCh6 = function (tl) { B.forEach((fn) => fn(tl)); };
})();
