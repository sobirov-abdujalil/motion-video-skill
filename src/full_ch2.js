/* Bob 2 (108.5–203.86 s): S23–S38 — Moyillik, MPC/MPS qonuni */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.kin('s23', {
    kicker: 'MOYILLIK · ODDIY TUSHUNCHA',
    title: "Moyillik — <span class=\"amber\">qo'rqinchli</span> termin emas",
    sub: "Bu shunchaki odamning odati: necha foiz sarflanadi, necha foiz qoladi",
    chips: [['amber', 'Odat'], ['emerald', 'Qaror'], ['cream', 'Taqsimot']],
    color: 'emerald'
  }));

  B.push(F.flow('s24', {
    kicker: 'PUL KELDI · SAVOL',
    title: "Pul keldi → necha foiz <span class=\"amber\">sarflanadi?</span> Necha foiz <span class=\"emerald\">qoladi?</span>",
    nodes: [
      { icon: 'banknote', ttl: 'Pul keldi', sub: 'Qo\'shimcha daromad', c: 'cream', amt: { to: 100, sfx: '%' } },
      { icon: 'shopping-cart', ttl: 'Sarflanadi', sub: 'Iste\'molga ketadi', c: 'amber', amt: { to: 80, sfx: '%' } },
      { icon: 'piggy-bank', ttl: 'Olib qo\'yiladi', sub: 'Jamg\'armaga qoladi', c: 'emerald', amt: { to: 20, sfx: '%' } },
      { icon: 'scale', ttl: 'Taqsimot tayyor', sub: '80% + 20% = 100%', c: 'amber' }
    ],
    chip: 'Har bir qo\'shimcha so\'m — shu savol bilan boshlanadi',
    result: true
  }));

  B.push(F.chart('s25', {
    kicker: "O'RTACHA MOYILLIK",
    title: "5 mln daromadning <span class=\"amber\">taqsimoti</span>",
    big: { to: 5000000 }, bigUnit: "so'm daromad",
    chips: [['amber', '4 mln — sarf'], ['emerald', '1 mln — jamg\'arma']],
    desc: "O'rtacha moyillik — jami daromadning taqsimoti.",
    mode: 'v', cardTitle: "5 mln so'm qanday bo'linadi?",
    bars: [
      { v: 5, h: 100, lab: 'Daromad', sfx: ' mln', mode: 'd1', c: 'cream' },
      { v: 4, h: 80, lab: "Iste'mol", sfx: ' mln', mode: 'd1', c: 'amber' },
      { v: 1, h: 22, lab: "Jamg'arma", sfx: ' mln', mode: 'd1', c: 'green' }
    ],
    foot: '5 mln → 4 mln sarf + 1 mln jamg\'arma'
  }));

  B.push(F.kin('s26', {
    kicker: "O'RTACHA MOYILLIK · MISOL",
    title: "5 000 000 so'm daromad → <span class=\"amber\">4 000 000 so'm sarf</span>",
    bigSeq: [{ to: 5000000 }, { to: 4000000 }], unit: "so'm",
    sub: 'Avval daromad, keyin — sarflangan qism',
    chips: [['cream', 'Daromad: 5 mln'], ['amber', 'Sarf: 4 mln'], ['emerald', 'Qolgani: 1 mln']],
    color: 'amber'
  }));

  B.push(F.cmp('s27', {
    kicker: "O'RTACHA MOYILLIK",
    title: "<span class=\"amber\">80% iste'mol</span> ↔ <span class=\"emerald\">20% jamg'arma</span>",
    left: {
      c: 'amber', icon: 'shopping-cart', lab: "ISTE'MOL ULUSHI", word: 'Sarflanadi',
      stat: { to: 80, sfx: '%' },
      items: [["Jami daromadning 80% i"], ['4 mln so\'m sarf'], ['Bugungi ehtiyojlar']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: "JAMG'ARMA ULUSHI", word: 'Qoladi',
      stat: { to: 20, sfx: '%' },
      items: [["Jami daromadning 20% i"], ['1 mln so\'m jamg\'arma'], ['Kelajak uchun']]
    },
    winner: 'L'
  }));

  B.push(F.kin('s28', {
    kicker: 'CHEKLI MOYILLIK · MA\'NO',
    title: "<span class=\"amber\">«Qo'shimcha»</span> degan ma'no",
    bigText: "+1 so'm",
    sub: "Chekli moyillik — qo'shimcha daromadning necha foizi sarflanishini ko'rsatadi",
    chips: [['amber', '+1 so\'m daromad'], ['cream', 'Necha % sarf?'], ['emerald', 'Necha % jamg\'arma?']],
    color: 'amber'
  }));

  B.push(F.splt('s29', {
    image: '01_money_choice.jpeg',
    tag: '1 mln so\'m qo\'shimcha', tagColor: 'amber',
    footSmall: 'OLDINGI MISOLGA QAYTAYLIK',
    foot: 'Qo\'shimcha million',
    legs: [['amber', '800 000 sarf'], ['emerald', '200 000 jamg\'arma']],
    kicker: "QO'SHIMCHA DAROMAD",
    title: "1 million so'm <span class=\"amber\">qo'shimcha pul</span>",
    sub: "Oldingi misolga qaytaylik: 1 million so'm qo'shimcha pul qo'lingizga keldi.",
    stat: { to: 1000000, unit: "so'm", color: 'amber' },
    cards: [
      { icon: 'shopping-cart', ttl: '800 000 so\'m sarf', sub: 'iste\'molga ketadi', c: 'a' },
      { icon: 'piggy-bank', ttl: '200 000 so\'m jamg\'arma', sub: 'olib qo\'yiladi', c: 'b' }
    ],
    note: 'Endi shu nisbatga nom beramiz — MPC'
  }));

  B.push(F.chart('s30', {
    kicker: "QO'SHIMCHA DAROMAD · 1 MLN",
    title: "<span class=\"amber\">800 000</span> sarf / <span class=\"emerald\">200 000</span> jamg'arma",
    big: { to: 1000000 }, bigUnit: "so'm qo'shimcha",
    chips: [['amber', 'MPC = 0,8'], ['emerald', 'MPS = 0,2']],
    desc: "1 000 000 so'm qo'shimcha daromad: 800 000 sarf / 200 000 jamg'arma.",
    mode: 'h', cardTitle: 'Qo\'shimcha 1 mln taqsimoti',
    bars: [
      { lab: 'Sarflanadi (C)', v: 800000, pct: 80, c: 'amber', sfx: " so'm", mode: 'int' },
      { lab: "Jamg'arma (S)", v: 200000, pct: 20, c: 'green', sfx: " so'm", mode: 'int' }
    ],
    foot: 'Nisbat: 80% sarf + 20% jamg\'arma'
  }));

  B.push(F.kin('s31', {
    kicker: "ISTE'MOLGA CHEKLI MOYILLIK",
    title: "<span class=\"amber\">MPC</span> — iste'molga chekli moyillik",
    formula: '<span class="ftok amber">MPC = 0,8</span>',
    sub: "Qo'shimcha daromadning 80% i iste'molga sarflanadi",
    chips: [['amber', 'MPC = 0,8'], ['emerald', '80% sarf']],
    color: 'amber'
  }));

  B.push(F.cmp('s32', {
    kicker: 'IKKI MOYILLIK · TAQQOSLASH',
    title: '<span class="amber">MPC 0,8</span> ↔ <span class="emerald">MPS 0,2</span>',
    left: {
      c: 'amber', icon: 'shopping-cart', lab: 'MPC · SARF', word: 'Iste\'molga',
      stat: { to: 0.8, sfx: '', mode: 'd1' },
      items: [['Har 1 so\'mdan 0,8 sarf'], ['80% iste\'molga ketadi']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: 'MPS · JAMG\'ARMA', word: 'Jamg\'armaga',
      stat: { to: 0.2, sfx: '', mode: 'd1' },
      items: [['Har 1 so\'mdan 0,2 qoladi'], ['20% jamg\'armaga ketadi']]
    },
    winner: 'L'
  }));

  B.push(F.kin('s33', {
    kicker: "O'ZGARMAS QONUN",
    title: "Ikki moyillik yig'indisi — <span class=\"amber\">1</span>",
    formula: '<span class="ftok amber">0,8</span><span class="ftok eq">+</span><span class="ftok emerald">0,2</span><span class="ftok eq">=</span><span class="ftok">1</span>',
    sub: "0,8 + 0,2 = 1 — o'zgarmas qonun",
    chips: [['amber', 'MPC + MPS = 1'], ['emerald', 'Har doim']],
    color: 'emerald'
  }));

  B.push(F.chart('s34', {
    kicker: 'MPC + MPS = 100%',
    title: 'MPC + MPS <span class="amber">doimo 1</span> ga teng',
    big: { to: 100, sfx: '%', color: 'emerald' }, bigUnit: 'jami',
    chips: [['amber', 'MPC 80%'], ['emerald', 'MPS 20%']],
    desc: 'MPC + MPS = 100% — doimo 1 ga teng.',
    mode: 'stack', cardTitle: 'MPC + MPS = 1',
    bars: [
      { pct: 80, c: 'amber', lab: 'MPC — 0,8 (80%)' },
      { pct: 20, c: 'green', lab: 'MPS — 0,2 (20%)' }
    ],
    legend: [
      { c: 'amber', t: 'MPC — sarf moyilligi', v: '0,8' },
      { c: 'emerald', t: 'MPS — jamg\'arma moyilligi', v: '0,2', hl: true }
    ]
  }));

  B.push(F.flow('s35', {
    kicker: "1 SO'M · TAQSIMOTI",
    title: "1 so'm qo'shimcha → bir qismi <span class=\"amber\">iste'molga</span>, qolgani <span class=\"emerald\">jamg'armaga</span>",
    nodes: [
      { icon: 'banknote', ttl: "+1 so'm", sub: "Qo'shimcha daromad", c: 'cream', amt: { to: 1, sfx: " so'm", mode: 'd1' } },
      { icon: 'shopping-cart', ttl: '0,8 so\'m', sub: "Iste'molga sarf", c: 'amber', amt: { to: 0.8, sfx: " so'm", mode: 'd1' } },
      { icon: 'piggy-bank', ttl: '0,2 so\'m', sub: "Avtomatik jamg'arma", c: 'emerald', amt: { to: 0.2, sfx: " so'm", mode: 'd1' } },
      { icon: 'check', ttl: 'Jami: 1 so\'m', sub: '0,8 + 0,2 = 1', c: 'emerald' }
    ],
    chip: "Yo'qolish yo'q — har tiyin o'rnida",
    result: true
  }));

  B.push(F.cmp('s36', {
    kicker: 'QARAMA-QARSHI HARAKAT',
    title: 'Xarajat ↑ → jamg\'arma ↓ <span class="muted">|</span> Jamg\'arma ↑ → xarajat ↓',
    left: {
      c: 'coral', icon: 'trending-up', lab: 'XARAJAT O\'SSA', word: 'Sarf ↑',
      stat: { to: 90, sfx: '%', from: 80 },
      items: [['Jamg\'arma ulushi kamayadi'], ['MPS pastlaydi', 'x']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: 'JAMG\'ARMA O\'SSA', word: 'Jamg\'arma ↑',
      stat: { to: 30, sfx: '%', from: 20 },
      items: [['Xarajat ulushi kamayadi'], ['MPC ham pastlaydi', 'x']]
    },
    winner: 'R'
  }));

  B.push(F.splt('s37', {
    image: '03_market_shop.jpeg',
    tag: 'Savdo sekinlashadi', tagColor: 'coral',
    footSmall: 'TASAVVUR QILING',
    foot: 'Ko\'proq yig\'ishni boshlasak?',
    legs: [['coral', 'Savdo ↓']],
    kicker: 'OQIBAT · SAVDO',
    title: "Odamlar pulini <span class=\"amber\">ko'proq</span> yig'ishni boshlasa...",
    sub: "Tasavvur qiling: hamma ko'proq yig'ishni boshladi.",
    cards: [
      { icon: 'store', ttl: 'Do\'konlar', sub: 'sotuv sekinlashadi', c: 'c' },
      { icon: 'shopping-basket', ttl: 'Bozorlar', sub: 'talab kamayadi', c: 'c' }
    ],
    note: 'Keyingi sahna — do\'konlardagi savdo'
  }));

  B.push(F.cmp('s38', {
    kicker: 'OQIBAT',
    title: "Do'konlardagi <span class=\"coral\">savdo sekinlashadi</span>",
    left: {
      c: 'coral', icon: 'store', lab: 'SAVDO', word: 'Sekinlashadi',
      stat: { to: 40, sfx: '%', from: 100 },
      items: [['Sotuv hajmi kamayadi', 'x'], ['Tovar sekin sotiladi', 'x']]
    },
    right: {
      c: 'coral', icon: 'trending-down', lab: 'DAROMAD', word: 'Pasayadi',
      stat: { to: 60, sfx: '%', from: 100 },
      items: [['Do\'kon daromadi tushadi', 'x'], ['Buyurtmalar qisqaradi', 'x']]
    }
  }));

  PV.buildCh2 = function (tl) { B.forEach((fn) => fn(tl)); };
})();
