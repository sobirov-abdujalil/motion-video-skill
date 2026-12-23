/* Audio bo'limi B (24.6–35.0 s): S08 flow, S09 chart, S10 flow */
(function () {
  const { el, icon, enter, wire, coinRun, counter, showScene, win, fmt } = PV;
  const host = document.getElementById('scenes');
  function addScene(id, html) {
    const s = el('div', 'scene');
    s.id = id;
    s.innerHTML = '<div class="inner">' + html + '</div>';
    host.appendChild(s);
    return s;
  }

  // ================= S08 — Flow: 800 000 so'm yo'nalishlari =================
  const s08paths = [
    'M876,160 C876,238 205.5,228 205.5,304',
    'M876,160 C876,238 652.5,228 652.5,304',
    'M876,160 C876,238 1099.5,228 1099.5,304',
    'M876,160 C876,238 1546.5,228 1546.5,304'
  ];
  const s08 = addScene('s08', `
    <div class="kicker" id="s08-kicker">XARAJAT YO'NALISHLARI</div>
    <div class="flow-title" id="s08-title"><span class="amber">800 000 so'm</span> qayerga ketadi?</div>
    <div class="s08-flow" id="s08-flow">
      <svg class="wires" viewBox="0 0 1752 620">
        ${s08paths.map((d) => `<path class="wire-base" d="${d}"/>`).join('')}
        ${s08paths.map((d, i) => `<path id="s08-w${i + 1}" class="wire amber" d="${d}"/>`).join('')}
      </svg>
      <div class="glass s08-src" id="s08-src">
        <div class="ibadge amber"></div>
        <div><div class="k">Xarajat</div><div class="v">800 000 <span style="font-size:38px">so'm</span></div></div>
      </div>
      <div class="glass dest" id="s08-d1" style="left:0"><span class="tag">01</span><div class="ibadge amber"></div><div class="ttl">Do'kon</div><div class="sub">kundalik xaridlar</div></div>
      <div class="glass dest" id="s08-d2" style="left:447px"><span class="tag">02</span><div class="ibadge amber"></div><div class="ttl">Bozor</div><div class="sub">oziq-ovqat mahsulotlari</div></div>
      <div class="glass dest" id="s08-d3" style="left:894px"><span class="tag">03</span><div class="ibadge amber"></div><div class="ttl">Kino kecha</div><div class="sub">dam olish va madaniyat</div></div>
      <div class="glass dest" id="s08-d4" style="left:1341px"><span class="tag">04</span><div class="ibadge amber"></div><div class="ttl">Kafe</div><div class="sub">do'stlar bilan uchrashuv</div></div>
      <div class="s08-chip"><div class="chip big" id="s08-chip" style="border-color:rgba(245,158,11,.42)"><span class="dot" style="background:#F59E0B;box-shadow:0 0 12px #F59E0B"></span>Xarajat = iste'mol (C)</div></div>
      ${Array.from({ length: 8 }, (_, i) => `<div class="fcoin" id="s08-c${i + 1}"></div>`).join('')}
    </div>`);
  s08.querySelector('#s08-src .ibadge').appendChild(icon('wallet', 46, 2.1));
  ['store', 'shopping-basket', 'clapperboard', 'coffee'].forEach((n, i) => {
    s08.querySelector(`#s08-d${i + 1} .ibadge`).appendChild(icon(n, 46, 2.1));
  });

  // ================= S09 — Chart: 200 000 so'm (20%) =================
  const s09 = addScene('s09', `
    <div class="chart2" style="height:100%">
      <div class="left">
        <div class="kicker" id="s09-kicker">JAMG'ARMA ULUSHI</div>
        <div class="title" id="s09-title">Qolgan ikki yuz ming so'm</div>
        <div class="bignumrow" id="s09-big"><div class="n grad-emerald num" id="s09-num">0</div><div class="c">so'm</div></div>
        <div class="chipsrow" id="s09-chips">
          <div class="chip big" id="s09-c1"><span class="dot" style="background:#10B981;box-shadow:0 0 12px #10B981"></span><span class="num">20%</span></div>
          <div class="chip big" id="s09-c2"><span class="dot" style="background:#F1EEE1"></span>MPS = 0,2</div>
        </div>
        <div class="desc" id="s09-desc">Kelajak uchun olib qo'yiladi — qora kun yoki kutilmagan maqsadga.</div>
      </div>
      <div class="glass chartcard" id="s09-card">
        <div class="badge20" id="s09-badge">0%</div>
        <div class="head"><div class="t">Taqsimot: 80% xarajat + 20% jamg'arma</div></div>
        <div class="stack"><div class="seg x" id="s09-x"></div><div class="seg s" id="s09-s"></div></div>
        <div class="stacklabels"><span class="amber">Xarajat — 800 000 so'm (80%)</span><span class="emerald">Jamg'arma — 200 000 so'm (20%)</span></div>
        <div class="legend">
          <div class="lrow"><div class="l"><span class="dot" style="background:#F59E0B"></span>Iste'mol (C)</div><div class="amber">800 000 so'm</div></div>
          <div class="lrow hl" id="s09-l2"><div class="l"><span class="dot" style="background:#10B981"></span>Jamg'arma (S)</div><div class="emerald">200 000 so'm</div></div>
        </div>
      </div>
    </div>`);

  // ================= S10 — Flow: 200 000 so'm → JAMG'ARASIZ =================
  const s10 = addScene('s10', `
    <div class="kicker" id="s10-kicker">JAMG'ARMA MAQSADI</div>
    <div class="flow-title" id="s10-title">Nega <span class="emerald">jamg'aramiz?</span></div>
    <div class="s10-flow" id="s10-flow">
      <svg class="wires" viewBox="0 0 1752 610">
        <path class="wire-base" d="M430,162 C520,162 520,104 600,104"/>
        <path class="wire-base" d="M430,162 C520,162 520,356 600,356"/>
        <path class="wire-base" d="M1120,104 C1215,104 1210,230 1300,230"/>
        <path class="wire-base" d="M1120,356 C1215,356 1210,230 1300,230"/>
        <path id="s10-w1" class="wire green" d="M430,162 C520,162 520,104 600,104"/>
        <path id="s10-w2" class="wire amber" d="M430,162 C520,162 520,356 600,356"/>
        <path id="s10-w3" class="wire green" d="M1120,104 C1215,104 1210,230 1300,230"/>
        <path id="s10-w4" class="wire amber" d="M1120,356 C1215,356 1210,230 1300,230"/>
      </svg>
      <div class="glass s10-src" id="s10-src">
        <div class="top"><div class="ibadge emerald"></div><div class="k">Qolgan pul</div></div>
        <div class="v">200 000<small>so'm</small></div>
      </div>
      <div class="glass s10-card c1" id="s10-c1">
        <div class="ibadge emerald"></div>
        <div><div class="ttl">Qora kun</div><div class="sub">kutilmagan xarajat uchun</div></div>
      </div>
      <div class="glass s10-card c2" id="s10-c2">
        <div class="ibadge amber"></div>
        <div><div class="ttl">Kutilmagan maqsad</div><div class="sub">yangi imkoniyat uchun</div></div>
      </div>
      <div class="glass s10-result" id="s10-res">
        <div class="ring" id="s10-ring"></div>
        <div class="k">NATIJA</div>
        <div class="word grad-emerald" id="s10-word">JAMG'ARASIZ</div>
        <div class="amt num" id="s10-amt">0 so'm</div>
        <div class="note">kelajak uchun olib qo'yiladi</div>
      </div>
      <div class="s10-chip"><div class="chip big" id="s10-chip"><span class="dot" style="background:#10B981;box-shadow:0 0 12px #10B981"></span>Jamg'arma (S) = kelajakdagi xarajat</div></div>
      ${Array.from({ length: 10 }, (_, i) => `<div class="fcoin" id="s10-f${i + 1}"></div>`).join('')}
    </div>`);
  s10.querySelector('#s10-src .ibadge').appendChild(icon('coins', 38, 2.1));
  s10.querySelector('#s10-c1 .ibadge').appendChild(icon('shield-check', 44, 2.1));
  s10.querySelector('#s10-c2 .ibadge').appendChild(icon('target', 44, 2.1));
  s10.querySelector('#s10-ring').appendChild(icon('piggy-bank', 62, 2));

  PV.buildAudioB = function (tl) {
    // ================= S08 =================
    showScene(tl, s08, win.s08, { inDur: 0.28 });
    const q = (s) => s08.querySelector(s);
    enter(tl, q('#s08-kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 24.66);
    enter(tl, q('#s08-title'), { y: 24, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 24.7);
    enter(tl, q('#s08-src'), { y: -26, scale: 0.85 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, 24.76);
    const wireAt = [24.92, 25.42, 25.94, 26.84];
    wireAt.forEach((st, i) => {
      wire(tl, q('#s08-w' + (i + 1)), st, 0.38, 'power2.out');
      enter(tl, q('#s08-d' + (i + 1)), { y: 44, scale: 0.86 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, st + 0.1);
      tl.to(q('#s08-d' + (i + 1)), { scale: 1.03, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, st + 0.78);
    });
    const runs = [[1, 25.3], [2, 25.84], [3, 26.32], [4, 27.2], [1, 25.72], [2, 26.28], [3, 26.78], [4, 27.56]];
    runs.forEach(([w, st], i) => coinRun(tl, q('#s08-c' + (i + 1)), q('#s08-w' + w), st, 0.58, { ease: 'power1.inOut' }));
    enter(tl, q('#s08-chip'), { y: 20, scale: 0.84 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 27.5);
    tl.to(q('#s08-src'), { scale: 1.03, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 25.0);

    // ================= S09 =================
    showScene(tl, s09, win.s09, { inDur: 0.28 });
    const r = (s) => s09.querySelector(s);
    enter(tl, r('#s09-card'), { x: 80 }, { x: 0, duration: 0.65, ease: 'power3.out' }, 28.34);
    enter(tl, r('#s09-kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 28.4);
    enter(tl, r('#s09-title'), { y: 26, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 28.44);
    enter(tl, r('#s09-big'), { scale: 1.18, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' }, 28.5);
    const n9 = r('#s09-num'), b9 = r('#s09-badge');
    counter(tl, 28.6, 1.45, 0, 200000, 'power2.out', (v) => { n9.textContent = fmt(v); });
    counter(tl, 28.6, 1.45, 0, 20, 'power2.out', (v) => { b9.textContent = Math.round(v) + '%'; });
    gsap.set(r('#s09-x'), { scaleX: 0, transformOrigin: '0% 50%' });
    tl.to(r('#s09-x'), { scaleX: 1, duration: 0.7, ease: 'power2.out' }, 28.5);
    gsap.set(r('#s09-s'), { width: '0%' });
    tl.to(r('#s09-s'), { width: '20%', duration: 1.45, ease: 'power2.out' }, 28.62);
    tl.to(b9, { scale: 1.14, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 30.04);
    tl.to(r('#s09-l2'), { scale: 1.025, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 30.08);
    enter(tl, r('#s09-c1'), { y: 20, scale: 0.8 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 30.02);
    enter(tl, r('#s09-c2'), { y: 20, scale: 0.8 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 30.2);
    enter(tl, r('#s09-desc'), { y: 16 }, { y: 0, duration: 0.45, ease: 'power2.out' }, 30.32);

    // ================= S10 =================
    showScene(tl, s10, win.s10, { inDur: 0.28 });
    const u = (s) => s10.querySelector(s);
    enter(tl, u('#s10-kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 31.36);
    enter(tl, u('#s10-title'), { y: 24, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 31.4);
    enter(tl, u('#s10-src'), { x: -50, scale: 0.88 }, { x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, 31.46);
    wire(tl, u('#s10-w1'), 31.74, 0.34, 'power2.out');
    enter(tl, u('#s10-c1'), { x: 40, scale: 0.88 }, { x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, 31.86);
    wire(tl, u('#s10-w2'), 32.2, 0.34, 'power2.out');
    enter(tl, u('#s10-c2'), { x: 40, scale: 0.88 }, { x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, 32.32);
    wire(tl, u('#s10-w3'), 32.82, 0.34, 'power2.out');
    wire(tl, u('#s10-w4'), 32.92, 0.34, 'power2.out');
    enter(tl, u('#s10-res'), { scale: 0.84, y: 22 }, { scale: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)' }, 33.02);
    const amt = u('#s10-amt');
    counter(tl, 33.12, 1.0, 0, 200000, 'power2.out', (v) => { amt.textContent = fmt(v) + ' so\'m'; });
    const w10 = u('#s10-word');
    enter(tl, w10, { scale: 0.5, filter: 'blur(16px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.55, ease: 'back.out(1.7)' }, 33.92);
    tl.to(u('#s10-ring'), { scale: 1.12, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 33.1);
    tl.to(u('#s10-ring'), { scale: 1.14, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 34.12);
    tl.to(u('#s10-res'), { scale: 1.035, duration: 0.24, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 34.3);
    enter(tl, u('#s10-chip'), { y: 20, scale: 0.84 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 34.4);
    tl.to(u('#s10-word'), { scale: 1.05, duration: 0.26, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 34.62);
    const runs10 = [[1, 32.0, 0.5], [2, 32.46, 0.5], [3, 33.28, 0.46], [4, 33.4, 0.46], [1, 33.58, 0.46], [2, 33.7, 0.46], [3, 34.04, 0.42], [4, 34.14, 0.42], [1, 34.36, 0.42], [2, 34.46, 0.42]];
    runs10.forEach(([w, st, d], i) => coinRun(tl, u('#s10-f' + (i + 1)), u('#s10-w' + w), st, d, { ease: 'power1.inOut' }));
  };
})();
