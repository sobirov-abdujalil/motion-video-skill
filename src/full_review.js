/* Mustahkamlash (526.28–565.34 s): S95–S100 — 3 nazorat savoli (audio davomida) */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.kin('s95', {
    kicker: 'MUSTAHKAMLASH',
    title: "Darsni mustahkamlash: <span class=\"amber\">3 ta savol</span>",
    big: { to: 3 },
    sub: 'O\'ylab ko\'ring — javoblar outroda beriladi',
    chips: [['amber', '1-savol'], ['emerald', '2-savol'], ['cream', '3-savol']],
    color: 'amber'
  }));

  B.push(F.cmp('s96', {
    kicker: '1-SAVOL',
    title: "Nega <span class=\"amber\">MPC + MPS</span> doimo 1 ga teng?",
    left: {
      c: 'amber', icon: 'search', lab: 'SAVOL', word: 'Nega?',
      stat: { text: '1' },
      items: [['Har bir so\'m qayerga ketadi?'], ['O\'ylab ko\'ring...']]
    },
    right: {
      c: 'emerald', icon: 'scale', lab: 'QOIDANI ESLANG',
      word: 'MPC + MPS',
      stat: { text: '= 1' },
      items: [["Yo C, yo S — uchinchi yo'l yo'q"], ['Javob outroda']]
    },
    winner: 'R'
  }));

  B.push(F.kin('s97', {
    kicker: '2-SAVOL',
    title: "<span class=\"emerald\">20% jamg'arish</span>, <span class=\"amber\">80% sarflash</span>",
    bigSeq: [{ to: 20, sfx: '%' }, { to: 80, sfx: '%' }],
    sub: '2-savol: 20% jamg\'arish, 80% sarflash — multiplikator nechiga teng?',
    chips: [['emerald', 'MPS = 0,2'], ['amber', 'MPC = 0,8'], ['cream', 'K = ?']],
    color: 'amber'
  }));

  B.push(F.chart('s98', {
    kicker: '2-SAVOL · HISOB',
    title: "Multiplikator? 100 mlrd → <span class=\"amber\">?</span>",
    big: { to: 500, delayFrac: 0.55, durFrac: 0.35 }, bigUnit: 'mlrd so\'m',
    chips: [['amber', '100 mlrd × K']],
    desc: 'Multiplikator? 100 mlrd → ? — javob shu sahnada ochiladi.',
    mode: 'v', cardTitle: 'K = ?',
    bars: [
      { v: 100, h: 22, lab: '100 mlrd', sfx: '', mode: 'd1', c: 'cream' },
      { v: 200, h: 42, lab: '×2', sfx: '', mode: 'd1', c: 'amber' },
      { v: 300, h: 62, lab: '×3', sfx: '', mode: 'd1', c: 'amber' },
      { v: 500, h: 100, lab: '×5 = 500', sfx: '', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'Javob: K = 5 → 500 mlrd (outroda batafsil)'
  }));

  B.push(F.kin('s99', {
    kicker: '3-SAVOL',
    title: "Import ko'paysa, multiplikator <span class=\"coral\">qanday o'zgaradi?</span>",
    bigText: 'K ↓ ?',
    sub: "3-savol: import ko'paysa, multiplikator qanday o'zgaradi?",
    chips: [['coral', 'Import ↑'], ['coral', 'Sizib chiqish ↑'], ['coral', 'K ↓']],
    color: 'coral'
  }));

  B.push(F.flow('s100', {
    kicker: '3-SAVOL · ZANJIR',
    title: "Import ↑ → sizib chiqish ↑ → <span class=\"coral\">multiplikator ↓</span>",
    nodes: [
      { icon: 'ship', ttl: 'Import ↑', sub: 'Chet el tovari ko\'payadi', c: 'coral' },
      { icon: 'log-out', ttl: 'Sizib chiqish ↑', sub: 'Pul mamlakatdan chiqadi', c: 'coral' },
      { icon: 'trending-down', ttl: 'Multiplikator ↓', sub: 'K kichrayadi', c: 'coral' }
    ],
    chip: "Import ko'paysa — K tushadi",
    chipColor: 'coral',
    leak: { icon: 'globe', ttl: 'Chet el iqtisodiyoti', sub: 'Pul u yerda qoladi' },
    result: true
  }));

  PV.buildReview = function (tl) { B.forEach((fn) => fn(tl)); };
})();
