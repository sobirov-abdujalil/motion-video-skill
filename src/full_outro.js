/* Outro (565.34–605.34 s): S101–S106 — Nazorat savollari javobi, manbalar, rahmat */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.kin('s101', {
    kicker: 'NAZORAT SAVOLLARI',
    title: "Nazorat savollari — <span class=\"amber\">3 ta savol</span>",
    big: { to: 3 },
    sub: 'Har bir savol — javobi bilan',
    chips: [['amber', '1-savol'], ['emerald', '2-savol'], ['coral', '3-savol']],
    color: 'amber'
  }));

  B.push(F.cmp('s102', {
    kicker: '1-SAVOL · JAVOB',
    title: "Nega <span class=\"amber\">MPC + MPS = 1?</span>",
    left: {
      c: 'amber', icon: 'search', lab: 'SAVOL', word: 'Nega?',
      stat: { text: '?' },
      items: [["Har bir so'm qayerga ketadi?"], ['Fikringizni solishtiring']]
    },
    right: {
      c: 'emerald', icon: 'check', lab: 'JAVOB', word: 'Yo C, yo S',
      stat: { text: '= 1' },
      items: [["Har bir so'm yo iste'molga,"], ["yo jamg'armaga ketadi."]]
    },
    winner: 'R'
  }));

  B.push(F.chart('s103', {
    kicker: '2-SAVOL · JAVOB',
    title: "K = 1 ÷ 0,2 = <span class=\"amber\">5</span>; 100 × 5 = <span class=\"emerald\">500 mlrd</span>",
    big: { to: 500 }, bigUnit: 'mlrd so\'m',
    chips: [['emerald', 'K = 5'], ['amber', '100 mlrd × 5']],
    desc: "Javob: K = 1 ÷ 0,2 = 5; 100 mlrd × 5 = 500 mlrd.",
    mode: 'v', cardTitle: 'Javob: 500 mlrd',
    bars: [
      { v: 100, h: 22, lab: '100 mlrd', sfx: '', mode: 'd1', c: 'cream' },
      { v: 200, h: 42, lab: '×2', sfx: '', mode: 'd1', c: 'amber' },
      { v: 300, h: 62, lab: '×3', sfx: '', mode: 'd1', c: 'amber' },
      { v: 500, h: 100, lab: '×5 = 500', sfx: '', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'MPS = 0,2 → K = 5 → 500 mlrd'
  }));

  B.push(F.flow('s104', {
    kicker: '3-SAVOL · JAVOB',
    title: "Import ↑ → sizib chiqish ↑ → <span class=\"coral\">multiplikator ↓</span>",
    nodes: [
      { icon: 'ship', ttl: 'Import ↑', sub: 'Chet el tovari oshadi', c: 'coral' },
      { icon: 'log-out', ttl: 'Sizib chiqish ↑', sub: 'Pul chet elga ketadi', c: 'coral' },
      { icon: 'trending-down', ttl: 'Multiplikator ↓', sub: 'K kichrayadi', c: 'coral' },
      { icon: 'check', ttl: 'Javob tayyor', sub: 'Zanjir zaiflashadi', c: 'amber' }
    ],
    chip: 'Import ko\'paysa nima bo\'ladi? — K tushadi',
    chipColor: 'coral',
    leak: { icon: 'globe', ttl: 'Chet el iqtisodiyoti', sub: 'Pul u yerda aylanadi' },
    result: true
  }));

  B.push(F.cmp('s105', {
    kicker: 'MANBALAR',
    title: "Foydalanilgan <span class=\"amber\">manbalar</span>",
    left: {
      c: 'amber', icon: 'book-open', lab: 'DARSLIK', word: 'Menkyu',
      stat: { text: '01' },
      items: [['Makroiqtisodiyot darsligi'], ['Iste\'mol va jamg\'arma boblari']]
    },
    right: {
      c: 'emerald', icon: 'library', lab: 'NAZARIYA VA STATISTIKA', word: 'Keyns · Statistika',
      stat: { text: '02' },
      items: [['J. M. Keyns nazariyasi'], ["O'zbekiston Statistika agentligi"]]
    },
    winner: 'R'
  }));

  B.push(F.kin('s106', {
    kicker: "01-DARS · YAKUN",
    title: "E'tiboringiz uchun <span class=\"amber\">rahmat!</span>",
    huge: 120,
    sub: "Iste'molga va jamg'arishga moyillik. Multiplikator samarasi",
    chips: [['amber', 'MPC + MPS = 1'], ['emerald', 'K = 1 ÷ MPS'], ['cream', 'Yd = C + S']],
    color: 'emerald'
  }));

  PV.buildOutro = function (tl) { B.forEach((fn) => fn(tl)); };
})();
