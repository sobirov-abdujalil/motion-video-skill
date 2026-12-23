/* Audio bo'limi A (10.0–24.6 s): S04 kinetic, S05 split, S06 comparison, S07 chart */
(function () {
  const { el, icon, enter, counter, showScene, win, fmt } = PV;
  const host = document.getElementById('scenes');
  function addScene(id, html) {
    const s = el('div', 'scene');
    s.id = id;
    s.innerHTML = '<div class="inner">' + html + '</div>';
    host.appendChild(s);
    return s;
  }

  // ================= S04 — 1 000 000 so'm =================
  const s04 = addScene('s04', `
    <div class="s04-glow" id="s04-glow"></div>
    <div class="s04-ring" id="s04-ring1"></div>
    <div class="s04-ring" id="s04-ring2"></div>
    <div class="kicker center s04-kicker" id="s04-kicker">TASAVVUR QILING · SIZNING QO'LINGIZDA</div>
    <div class="s04-numrow" id="s04-numrow">
      <div class="num grad-amber" id="s04-num">0</div>
      <div class="s04-cur">so'm</div>
    </div>
    <div class="s04-sub" id="s04-sub">kutilmaganda qo'lingizga kelib tushdi</div>
    <div class="s04-chips">
      <div class="chip" id="s04-c1"><span class="dot" style="background:#F59E0B;box-shadow:0 0 12px #F59E0B"></span><b class="num">80%</b>&nbsp;— xarajat</div>
      <div class="chip" id="s04-c2"><span class="dot" style="background:#10B981;box-shadow:0 0 12px #10B981"></span><b class="num">20%</b>&nbsp;— jamg'arma</div>
    </div>`);
  const coinPos = [[150, 170], [360, 560], [600, 150], [1130, 150], [1450, 175], [1650, 450], [1330, 590], [880, 600]];
  const s04coins = coinPos.map(([x, y]) => {
    const c = el('div', 'coin');
    c.style.left = x + 'px';
    c.style.top = y + 'px';
    s04.querySelector('.inner').appendChild(c);
    return c;
  });

  // ================= S05 — Split: 01_money_choice.jpeg =================
  const s05 = addScene('s05', `
    <div class="split-left" id="s05-left">
      <img id="s05-img" src="../images/01_money_choice.jpeg" alt="">
      <div class="shade"></div>
      <div class="chip split-tag"><span class="dot" style="background:#F59E0B;box-shadow:0 0 12px #F59E0B"></span>1 000 000 so'm</div>
      <div class="split-foot">
        <div class="big"><small>IKKI YO'L</small>Sarflash yoki jamg'arish?</div>
        <div class="legs">
          <div class="leg"><span class="dot" style="background:#F59E0B"></span>Xarajat</div>
          <div class="leg"><span class="dot" style="background:#10B981"></span>Jamg'arma</div>
        </div>
      </div>
    </div>
    <div class="split-right">
      <div class="kicker" id="s05-kicker">BIRINCHI TANLOV</div>
      <div class="s05-title" id="s05-title">Nima <span class="grad-amber">qilasiz?</span></div>
      <div class="s05-sub" id="s05-sub">Xo'sh, birinchi bo'lib nima qilasiz? Oldingizda ikki yo'l bor.</div>
      <div class="s05-opts">
        <div class="glass-soft opt a" id="s05-a">
          <div class="ibadge amber"></div>
          <div class="txt"><div class="ttl">Darhol sarflash</div><div class="sub">barcha pulni xarajatga</div></div>
          <div class="go amber"></div>
        </div>
        <div class="glass-soft opt b" id="s05-b">
          <div class="ibadge emerald"></div>
          <div class="txt"><div class="ttl">Bir qismini jamg'arish</div><div class="sub">kelajak uchun olib qo'yish</div></div>
          <div class="go emerald"></div>
        </div>
      </div>
      <div class="s05-note"><div class="chip" id="s05-note" style="font-size:23px"><span class="dot" style="background:#F1EEE1"></span>Tanlov sizniki — endi hisoblab ko'ramiz</div></div>
    </div>`);
  s05.querySelector('#s05-a .ibadge').appendChild(icon('shopping-bag', 46, 2.1));
  s05.querySelector('#s05-b .ibadge').appendChild(icon('piggy-bank', 46, 2.1));
  s05.querySelector('#s05-a .go').appendChild(icon('arrow-right', 26, 2.4));
  s05.querySelector('#s05-b .go').appendChild(icon('arrow-right', 26, 2.4));

  // ================= S06 — Comparison =================
  const s06 = addScene('s06', `
    <div class="kicker center" id="s06-kicker">TANLOVNI TAHLIL QILAMIZ</div>
    <div class="s06-title" id="s06-title">Yostiq ostiga yashirish — <span class="coral">yechim emas</span></div>
    <div class="s06-grid">
      <div class="glass cmp cmp-left" id="s06-left">
        <div class="cmp-head"><div class="ibadge coral"></div><div class="lab coral">Yostiq ostiga</div></div>
        <div class="cmp-big"><div class="word">Yashirish</div><div class="stat coral num" id="s06-stat1">0%</div></div>
        <ul>
          <li><span class="ic"></span>Pul muomalada ishlamaydi</li>
          <li><span class="ic"></span>Hech qanday daromad keltirmaydi</li>
          <li><span class="ic"></span>Inflyatsiya qadrini pasaytiradi</li>
        </ul>
      </div>
      <div class="glass cmp cmp-right" id="s06-right">
        <div class="cmp-head"><div class="ibadge emerald"></div><div class="lab emerald">Aqlli yo'l</div></div>
        <div class="cmp-big"><div class="word">Taqsimlash</div><div class="stat emerald num" id="s06-stat2">0%</div></div>
        <ul>
          <li><span class="ic"></span>Bir qismi xarajatga ketadi</li>
          <li><span class="ic"></span>Bir qismi jamg'armaga qoladi</li>
          <li><span class="ic"></span>Pul ishlaydi va ko'payadi</li>
        </ul>
      </div>
      <div class="vs" id="s06-vs">VS</div>
    </div>`);
  s06.querySelector('#s06-left .cmp-head .ibadge').appendChild(icon('bed', 36, 2.1));
  s06.querySelector('#s06-right .cmp-head .ibadge').appendChild(icon('split', 36, 2.1));
  s06.querySelectorAll('#s06-left li .ic').forEach((n) => n.appendChild(icon('x', 18, 3)));
  s06.querySelectorAll('#s06-right li .ic').forEach((n) => n.appendChild(icon('check', 18, 3)));

  // ================= S07 — Chart: 800 000 so'm (80%) =================
  const s07 = addScene('s07', `
    <div class="chart2" style="height:100%">
      <div class="left">
        <div class="kicker" id="s07-kicker">XARAJAT ULUSHI</div>
        <div class="title" id="s07-title">Sakkiz yuz ming so'm</div>
        <div class="bignumrow" id="s07-big"><div class="n grad-amber num" id="s07-num">0</div><div class="c">so'm</div></div>
        <div class="chipsrow" id="s07-chips">
          <div class="chip big" id="s07-c1"><span class="dot" style="background:#F59E0B;box-shadow:0 0 12px #F59E0B"></span><span class="num">80%</span></div>
          <div class="chip big" id="s07-c2"><span class="dot" style="background:#F1EEE1"></span>MPC = 0,8</div>
        </div>
        <div class="desc" id="s07-desc">Darhol xarajatga ketadi: do'kon, bozor, kino yoki kafe.</div>
      </div>
      <div class="glass chartcard" id="s07-card">
        <div class="badge20 amber" id="s07-badge" style="border-color:rgba(245,158,11,.55);color:#F59E0B;background:linear-gradient(160deg, rgba(245,158,11,.34), rgba(245,158,11,.08));box-shadow:0 16px 40px rgba(245,158,11,.25)">0%</div>
        <div class="head"><div class="t">1 000 000 so'm taqsimoti</div></div>
        <div class="brow">
          <div class="top"><div class="lab">Xarajatga sarflanadi</div><div class="val amber" id="s07-v1">0 so'm</div></div>
          <div class="track"><div class="fill" id="s07-f1"></div></div>
        </div>
        <div class="brow">
          <div class="top"><div class="lab">Qolgan qism</div><div class="val emerald" id="s07-v2">0 so'm</div></div>
          <div class="track"><div class="fill green" id="s07-f2" style="opacity:.55"></div></div>
        </div>
        <div class="legend">
          <div class="lrow"><div class="l"><span class="dot" style="background:#F59E0B"></span>Xarajat (C)</div><div class="amber">800 000 so'm</div></div>
          <div class="lrow hl" id="s07-l2"><div class="l"><span class="dot" style="background:#10B981"></span>Jamg'arma (S)</div><div class="emerald">200 000 so'm</div></div>
        </div>
      </div>
    </div>`);

  PV.buildAudioA = function (tl) {
    // ================= S04 =================
    showScene(tl, s04, win.s04, { inDur: 0.25 });
    const q = (s) => s04.querySelector(s);
    const num = q('#s04-num');
    gsap.set(q('#s04-glow'), { autoAlpha: 0 });
    tl.to(q('#s04-glow'), { autoAlpha: 1, duration: 1.0, ease: 'power1.out' }, 10.4);
    enter(tl, q('#s04-kicker'), { y: 20 }, { y: 0, duration: 0.5, ease: 'power2.out' }, 10.08);
    enter(tl, q('#s04-numrow'), { y: 44, scale: 1.22, filter: 'blur(18px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' }, 10.48);
    counter(tl, 10.75, 2.6, 0, 1000000, 'power2.inOut', (v) => { num.textContent = fmt(v); });
    [['#s04-ring1', 13.3], ['#s04-ring2', 13.44]].forEach(([sel, st]) => {
      const r = q(sel);
      gsap.set(r, { scale: 0.45, autoAlpha: 0 });
      tl.to(r, { scale: 1.9, autoAlpha: 0.85, duration: 0.12, ease: 'power1.out' }, st);
      tl.to(r, { scale: 2.6, autoAlpha: 0, duration: 0.78, ease: 'power2.out' }, st + 0.12);
    });
    tl.to(q('#s04-numrow'), { scale: 1.06, duration: 0.16, ease: 'power2.out' }, 13.3);
    tl.to(q('#s04-numrow'), { scale: 1, duration: 0.32, ease: 'power2.inOut' }, 13.46);
    enter(tl, q('#s04-sub'), { y: 18 }, { y: 0, duration: 0.45, ease: 'power2.out' }, 13.38);
    enter(tl, q('#s04-c1'), { y: 22, scale: 0.82 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 13.62);
    enter(tl, q('#s04-c2'), { y: 22, scale: 0.82 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 13.84);
    s04coins.forEach((c, i) => {
      const st = 11.0 + i * 0.31;
      const dx = (i % 2 ? 1 : -1) * (18 + (i % 3) * 12);
      tl.fromTo(c, { y: 70, x: 0, autoAlpha: 0, scale: 0.5, rotation: 0 }, { y: -110, x: dx, autoAlpha: 1, scale: 1, rotation: i % 2 ? 200 : -200, duration: 1.8, ease: 'power1.out' }, st);
      tl.to(c, { autoAlpha: 0, duration: 0.35, ease: 'power1.in' }, st + 1.42);
    });

    // ================= S05 =================
    showScene(tl, s05, win.s05, { inDur: 0.28 });
    const l = (s) => s05.querySelector(s);
    const img = l('#s05-img');
    gsap.set(img, { scale: 1.06, x: 12, y: 8 });
    tl.to(img, { scale: 1.17, x: -14, y: -10, duration: 3.5, ease: 'none' }, 14.86);
    enter(tl, l('#s05-left'), { x: -70 }, { x: 0, duration: 0.65, ease: 'power3.out' }, 14.92);
    enter(tl, l('#s05-kicker'), { y: 18 }, { y: 0, duration: 0.45, ease: 'power2.out' }, 15.02);
    enter(tl, l('#s05-title'), { y: 34, filter: 'blur(14px)' }, { y: 0, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' }, 15.08);
    enter(tl, l('#s05-sub'), { y: 20 }, { y: 0, duration: 0.5, ease: 'power2.out' }, 15.3);
    enter(tl, l('#s05-a'), { x: 50, scale: 0.94 }, { x: 0, scale: 1, duration: 0.55, ease: 'back.out(1.5)' }, 15.82);
    enter(tl, l('#s05-b'), { x: 50, scale: 0.94 }, { x: 0, scale: 1, duration: 0.55, ease: 'back.out(1.5)' }, 16.14);
    gsap.set(l('#s05-b'), { boxShadow: '0 0 0 0px rgba(16,185,129,0)' });
    enter(tl, l('#s05-note'), { y: 18, scale: 0.9 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.7)' }, 16.62);
    tl.to(l('#s05-b'), { scale: 1.03, boxShadow: '0 0 0 2px rgba(16,185,129,.6), 0 18px 54px rgba(16,185,129,.26)', duration: 0.36, ease: 'power2.out' }, 17.5);
    tl.to(l('#s05-a'), { opacity: 0.66, duration: 0.4, ease: 'power1.out' }, 17.55);
    tl.to(l('#s05-note'), { scale: 1.05, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 17.85);

    // ================= S06 =================
    showScene(tl, s06, win.s06, { inDur: 0.26 });
    const m = (s) => s06.querySelector(s);
    enter(tl, m('#s06-kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 18.36);
    enter(tl, m('#s06-title'), { y: 26, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 18.42);
    enter(tl, m('#s06-left'), { x: -60, scale: 0.96 }, { x: 0, scale: 1, duration: 0.6, ease: 'power3.out' }, 18.56);
    enter(tl, m('#s06-right'), { x: 60, scale: 0.96 }, { x: 0, scale: 1, duration: 0.6, ease: 'power3.out' }, 18.7);
    enter(tl, m('#s06-vs'), { scale: 0.2, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, 18.92);
    enter(tl, m('#s06-stat1'), { scale: 0.3 }, { scale: 1, duration: 0.45, ease: 'back.out(2)' }, 18.96);
    const stat2 = m('#s06-stat2');
    counter(tl, 19.12, 0.85, 0, 100, 'power2.out', (v) => { stat2.textContent = Math.round(v) + '%'; });
    enter(tl, m('#s06-left').querySelectorAll('li'), { x: -18 }, { x: 0, duration: 0.4, ease: 'power2.out', stagger: 0.1 }, 19.02);
    enter(tl, m('#s06-right').querySelectorAll('li'), { x: 18 }, { x: 0, duration: 0.4, ease: 'power2.out', stagger: 0.1 }, 19.26);
    tl.to(m('#s06-left'), { scale: 1.02, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 19.98);
    tl.to(m('#s06-right'), { scale: 1.02, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 20.5);
    tl.to(m('#s06-vs'), { scale: 1.12, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 20.82);

    // ================= S07 =================
    showScene(tl, s07, win.s07, { inDur: 0.28 });
    const c = (s) => s07.querySelector(s);
    enter(tl, c('#s07-card'), { x: 80 }, { x: 0, duration: 0.7, ease: 'power3.out' }, 21.34);
    enter(tl, c('#s07-kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 21.4);
    enter(tl, c('#s07-title'), { y: 26, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 21.44);
    enter(tl, c('#s07-big'), { scale: 1.18, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' }, 21.5);
    const n7 = c('#s07-num'), v1 = c('#s07-v1'), v2 = c('#s07-v2'), badge = c('#s07-badge');
    counter(tl, 21.62, 1.85, 0, 800000, 'power2.out', (v) => { n7.textContent = fmt(v); });
    counter(tl, 21.62, 1.85, 0, 80, 'power2.out', (v) => { badge.textContent = Math.round(v) + '%'; });
    counter(tl, 21.72, 1.7, 0, 800000, 'power2.out', (v) => { v1.textContent = fmt(v) + ' so\'m'; });
    counter(tl, 22.4, 1.25, 0, 200000, 'power2.out', (v) => { v2.textContent = fmt(v) + ' so\'m'; });
    gsap.set(c('#s07-f1'), { width: '0%' });
    tl.to(c('#s07-f1'), { width: '80%', duration: 1.7, ease: 'power2.out' }, 21.72);
    gsap.set(c('#s07-f2'), { width: '0%' });
    tl.to(c('#s07-f2'), { width: '20%', duration: 1.25, ease: 'power2.out' }, 22.4);
    tl.to(badge, { scale: 1.14, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 23.5);
    enter(tl, c('#s07-c1'), { y: 20, scale: 0.8 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 23.54);
    enter(tl, c('#s07-c2'), { y: 20, scale: 0.8 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 23.72);
    enter(tl, c('#s07-desc'), { y: 16 }, { y: 0, duration: 0.45, ease: 'power2.out' }, 23.86);
    tl.to(c('#s07-l2'), { scale: 1.025, duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 23.82);
  };
})();
