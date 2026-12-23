/* Bob 3 (203.86–296.3 s): S39–S54 — Multiplikator zanjiri bosqichlari */
(function () {
  const F = PVF;
  const B = [];

  B.push(F.kin('s39', {
    kicker: 'YANGI MAVZU',
    title: 'MULTIPLIKATOR',
    huge: 210,
    bigText: '<span class="grad-amber">SAMARASI</span>',
    sub: "«Ko'paytiruvchi» — kichik xarajat, katta natija",
    chips: [['amber', '1 so\'m → 5 so\'m'], ['emerald', 'Zanjir harakati']],
    color: 'amber'
  }));

  B.push(F.chart('s40', {
    kicker: '«KO\'PAYTIRUVCHI»',
    title: '1 so\'m → <span class="amber">5 so\'m</span>',
    big: { to: 5, sfx: '×' }, bigUnit: 'natija',
    chips: [['amber', 'MPC = 0,8'], ['emerald', 'K = 5']],
    desc: "«Ko'paytiruvchi»: 1 so'm → 5 so'm. Qanday qilib?",
    mode: 'v', cardTitle: "1 so'mning sayohati",
    bars: [
      { v: 1, h: 20, lab: "1 so'm", sfx: '', mode: 'd1', c: 'cream' },
      { v: 2, h: 40, lab: "2 so'm", sfx: '', mode: 'd1', c: 'amber' },
      { v: 3, h: 60, lab: "3 so'm", sfx: '', mode: 'd1', c: 'amber' },
      { v: 4, h: 80, lab: "4 so'm", sfx: '', mode: 'd1', c: 'amber' },
      { v: 5, h: 100, lab: "5 so'm", sfx: '', mode: 'd1', c: 'green', prog: true }
    ],
    foot: 'Har bosqich — yangi daromad'
  }));

  B.push(F.flow('s41', {
    kicker: 'ZANJIR HARAKATI',
    title: "Bitta kichik xarajat → <span class=\"amber\">bir necha barobar katta</span> boylik",
    nodes: [
      { icon: 'wallet', ttl: 'Xarajat', sub: 'Boshlang\'ich summa', c: 'amber', amt: { to: 100, sfx: ' mlrd', mode: 'd1' } },
      { icon: 'store', ttl: 'Savdo', sub: '80% qayta sarflanadi', c: 'amber', amt: { to: 80, sfx: ' mlrd', mode: 'd1' } },
      { icon: 'coins', ttl: 'Daromad', sub: 'Yangi qo\'llarga o\'tadi', c: 'emerald', amt: { to: 64, sfx: ' mlrd', mode: 'd1' } },
      { icon: 'repeat', ttl: 'Yana sarf', sub: 'Zanjir davom etadi', c: 'amber', amt: { to: 51.2, sfx: ' mlrd', mode: 'd1' } }
    ],
    chip: '100 → 80 → 64 → 51,2 → ...',
    result: true
  }));

  B.push(F.splt('s42', {
    image: '05_money_chain.jpeg',
    tag: 'Xarajat → Daromad', tagColor: 'amber',
    footSmall: 'ASOSIY G\'OYA',
    foot: 'Bir kishining xarajati',
    legs: [['amber', 'Xarajat'], ['emerald', 'Daromad']],
    kicker: 'ZANJIRNING MA\'NOSI',
    title: "Bir kishining xarajati — <span class=\"emerald\">boshqa kishining daromadi</span>",
    sub: 'Har bir xarajat — kimningdir daromadi, har bir daromad — yangi xarajat.',
    cards: [
      { icon: 'shopping-bag', ttl: 'Sizning xarajatingiz', sub: 'do\'kon uchun daromad', c: 'a' },
      { icon: 'banknote', ttl: 'Ularning daromadi', sub: 'yana sarflashga aylanadi', c: 'b' }
    ],
    note: 'Endi shu zanjirni katta miqyosda ko\'ramiz'
  }));

  B.push(F.kin('s43', {
    kicker: 'TASAVVUR QILING',
    title: "Iste'molga moyillik — <span class=\"amber\">80%</span>",
    big: { to: 80, sfx: '%' },
    sub: "Tasavvur qiling: iste'molga moyillik 80%",
    chips: [['amber', 'MPC = 0,8'], ['emerald', 'MPS = 0,2']],
    color: 'amber'
  }));

  B.push(F.cmp('s44', {
    kicker: 'TASDIQLANGAN NISBAT',
    title: '<span class="amber">80% iste\'mol</span> ↔ <span class="emerald">20% jamg\'arish</span>',
    left: {
      c: 'amber', icon: 'shopping-cart', lab: "ISTE'MOL", word: 'Sarflash',
      stat: { to: 80, sfx: '%' },
      items: [['Har 1 so\'mdan 0,8'], ['Zanjirni harakatlantiradi']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: "JAMG'ARISH", word: 'Yig\'ish',
      stat: { to: 20, sfx: '%' },
      items: [['Har 1 so\'mdan 0,2'], ['Zanjirni sekinlashtiradi']]
    },
    winner: 'L'
  }));

  B.push(F.splt('s45', {
    image: '04_road_construction.jpeg',
    tag: '100 mlrd so\'m', tagColor: 'amber',
    footSmall: 'DAVLAT KIRITMASI',
    foot: 'Yangi katta yo\'l',
    legs: [['amber', '100 mlrd']],
    kicker: '1-BOSQICH · DAVLAT',
    title: "Davlat <span class=\"amber\">100 milliard</span> so'm kiritdi",
    sub: "Davlat yangi katta yo'l qurilishi uchun 100 milliard so'm kiritdi.",
    stat: { to: 100, unit: "mlrd so'm", color: 'amber', sfx: '' },
    cards: [
      { icon: 'landmark', ttl: 'Davlat', sub: 'mablag\' kiritadi', c: 'a' },
      { icon: 'hard-hat', ttl: 'Qurilish', sub: 'yo\'l qurilishi boshlanadi', c: 'b' }
    ],
    note: 'Bu pul endi zanjir bo\'ylab yuradi'
  }));

  B.push(F.flow('s46', {
    kicker: '1-BOSQICH · PUL HARAKATI',
    title: "Davlat <span class=\"amber\">100 mlrd</span> → qurilish firmasi va ishchilarga daromad",
    nodes: [
      { icon: 'landmark', ttl: 'Davlat', sub: '100 mlrd kiritdi', c: 'amber', amt: { to: 100, sfx: ' mlrd', mode: 'd1' } },
      { icon: 'hard-hat', ttl: 'Qurilish firmasi', sub: 'ishlar boshlanadi', c: 'amber', amt: { to: 100, sfx: ' mlrd', mode: 'd1' } },
      { icon: 'users', ttl: 'Ishchilar', sub: 'maosh oladilar', c: 'emerald', amt: { to: 100, sfx: ' mlrd', mode: 'd1' } }
    ],
    chip: '1-bosqich: 100 mlrd daromadga aylandi',
    result: true
  }));

  B.push(F.chart('s47', {
    kicker: '2-BOSQICH',
    title: "100 mlrdning <span class=\"amber\">80%</span> = <span class=\"emerald\">80 mlrd</span> iste'molga",
    big: { to: 80 }, bigUnit: 'mlrd so\'m',
    chips: [['amber', '80% sarf'], ['emerald', '20 mlrd jamg\'arma']],
    desc: "Ishchilar pulning 80% ini iste'molga sarflaydilar.",
    mode: 'v', cardTitle: '100 mlrd → yana sarf',
    bars: [
      { v: 100, h: 100, lab: 'Olingan', sfx: ' mlrd', mode: 'd1', c: 'cream' },
      { v: 80, h: 80, lab: "Iste'mol", sfx: ' mlrd', mode: 'd1', c: 'amber' },
      { v: 20, h: 22, lab: "Jamg'arma", sfx: ' mlrd', mode: 'd1', c: 'green' }
    ],
    foot: '80 mlrd — zanjirning 2-bosqichi'
  }));

  B.push(F.flow('s48', {
    kicker: '2-BOSQICH · YO\'NALISHLAR',
    title: "<span class=\"amber\">80 mlrd</span> → oziq-ovqat, kiyim, telefon va xizmatlar",
    nodes: [
      { icon: 'wallet', ttl: '80 mlrd', sub: 'Ishchilar qo\'lida', c: 'amber', amt: { to: 80, sfx: ' mlrd', mode: 'd1' } },
      { icon: 'wheat', ttl: 'Oziq-ovqat', sub: 'Kundalik ehtiyoj', c: 'amber' },
      { icon: 'shirt', ttl: 'Kiyim', sub: 'Do\'konlardan xarid', c: 'amber' },
      { icon: 'smartphone', ttl: 'Telefon', sub: 'Aloqa vositalari', c: 'amber' },
      { icon: 'briefcase', ttl: 'Xizmatlar', sub: 'Turli servislar', c: 'emerald' }
    ],
    chip: '80 mlrd — yangi daromadlarga tarqaladi'
  }));

  B.push(F.cmp('s49', {
    kicker: '2-BOSQICH · TAQSIMOT',
    title: '<span class="amber">80 mlrd sarf</span> ↔ <span class="emerald">20 mlrd jamg\'arma</span>',
    left: {
      c: 'amber', icon: 'shopping-cart', lab: 'SARFLANADI', word: 'Iste\'mol',
      stat: { to: 80, sfx: ' mlrd', mode: 'd1' },
      items: [['80% — keyingi bosqichga'], ['Zanjir davom etadi']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: 'JAMG\'ARILADI', word: 'Qoladi',
      stat: { to: 20, sfx: ' mlrd', mode: 'd1' },
      items: [['20% — 20 mlrd'], ['Vaqtincha to\'xtaydi']]
    },
    winner: 'L'
  }));

  B.push(F.kin('s50', {
    kicker: '3-BOSQICH',
    title: "80 mlrd — <span class=\"amber\">do'kon, dehqon</span> va xizmatchilarga",
    big: { to: 80 }, unit: 'mlrd so\'m',
    sub: "3-bosqich: 80 000 000 000 so'm do'kon, dehqon va xizmatchilarga yetib boradi",
    chips: [['amber', 'Do\'kon', 'store'], ['emerald', 'Dehqon', 'wheat'], ['cream', 'Xizmatchi', 'briefcase']],
    color: 'emerald'
  }));

  B.push(F.flow('s51', {
    kicker: '3-BOSQICH · DAROMAD',
    title: "Bu ularning <span class=\"emerald\">daromadi</span>: 80 mlrd → 80% iste'mol",
    nodes: [
      { icon: 'store', ttl: "Do'kon egasi", sub: 'Savdo daromadi', c: 'amber' },
      { icon: 'wheat', ttl: 'Dehqon', sub: 'Mahsulot daromadi', c: 'emerald' },
      { icon: 'briefcase', ttl: 'Xizmatchi', sub: 'Xizmat daromadi', c: 'amber' },
      { icon: 'shopping-cart', ttl: '64 mlrd sarf', sub: '80% iste\'molga', c: 'emerald', amt: { to: 64, sfx: ' mlrd', mode: 'd1' } }
    ],
    chip: 'Yangi daromad — yangi sarf boshlanadi',
    result: true
  }));

  B.push(F.chart('s52', {
    kicker: '3-BOSQICH · HISOB',
    title: "80 mlrd → <span class=\"amber\">64 mlrd</span> iste'mol + <span class=\"emerald\">16 mlrd</span> jamg'arma",
    big: { to: 64 }, bigUnit: 'mlrd so\'m',
    chips: [['amber', '64 mlrd sarf'], ['emerald', '16 mlrd jamg\'arma']],
    desc: "80 mlrd → 64 mlrd iste'mol + 16 mlrd jamg'arma.",
    mode: 'v', cardTitle: '80 mlrd taqsimoti',
    bars: [
      { v: 80, h: 100, lab: 'Olingan', sfx: ' mlrd', mode: 'd1', c: 'cream' },
      { v: 64, h: 80, lab: "Iste'mol", sfx: ' mlrd', mode: 'd1', c: 'amber' },
      { v: 16, h: 22, lab: "Jamg'arma", sfx: ' mlrd', mode: 'd1', c: 'green' }
    ],
    foot: '64 mlrd — 4-bosqichga o\'tadi'
  }));

  B.push(F.kin('s53', {
    kicker: '4-BOSQICH',
    title: "<span class=\"amber\">64 mlrd</span> → 51,2 mlrd",
    bigSeq: [{ to: 64, mode: 'd1' }, { to: 51.2, mode: 'd1' }], unit: 'mlrd so\'m',
    sub: "4-bosqich: 64 mlrd → 51,2 mlrd — zanjir qisqarib boradi",
    chips: [['cream', '64 mlrd'], ['amber', '51,2 mlrd sarf'], ['emerald', '12,8 mlrd jamg\'arma']],
    color: 'amber'
  }));

  B.push(F.cmp('s54', {
    kicker: '4-BOSQICH · TAQSIMOT',
    title: '64 mlrd: <span class="amber">51,2 mlrd sarf</span> ↔ <span class="emerald">12,8 mlrd jamg\'arma</span>',
    left: {
      c: 'amber', icon: 'shopping-cart', lab: 'SARF', word: '51,2 mlrd',
      stat: { to: 51.2, sfx: '', mode: 'd1' },
      items: [['80% — keyingi bosqichga'], ['Zanjir davom etadi']]
    },
    right: {
      c: 'emerald', icon: 'piggy-bank', lab: "JAMG'ARMA", word: '12,8 mlrd',
      stat: { to: 12.8, sfx: '', mode: 'd1' },
      items: [['20% — qoladi'], ['Hozircha aylanmaydi']]
    },
    winner: 'L'
  }));

  PV.buildCh3 = function (tl) { B.forEach((fn) => fn(tl)); };
})();
