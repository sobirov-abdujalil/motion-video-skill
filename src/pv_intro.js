/* Intro (0–10 s): S01 kinetic, S02 chart, S03 flow */
(function () {
  const { el, icon, enter, wire, coinRun, counter, fmt1, showScene, win } = PV;
  const host = document.getElementById('scenes');
  function addScene(id, html) {
    const s = el('div', 'scene');
    s.id = id;
    s.innerHTML = '<div class="inner">' + html + '</div>';
    host.appendChild(s);
    return s;
  }

  // ================= S01 =================
  const s01 = addScene('s01', `
    <div class="s01-bignum">01</div>
    <svg class="s01-orbit" viewBox="0 0 980 980">
      <circle cx="490" cy="490" r="470" fill="none" stroke="rgba(241,238,225,.10)" stroke-width="2"/>
      <circle cx="490" cy="490" r="392" fill="none" stroke="rgba(245,158,11,.34)" stroke-width="3" stroke-dasharray="4 18" stroke-linecap="round"/>
      <circle cx="490" cy="490" r="310" fill="none" stroke="rgba(16,185,129,.28)" stroke-width="2" stroke-dasharray="120 26"/>
      <circle cx="490" cy="18" r="9" fill="#F59E0B"/>
      <circle cx="882" cy="490" r="7" fill="#10B981"/>
      <circle cx="110" cy="640" r="5" fill="#F1EEE1" opacity=".7"/>
    </svg>
    <div class="kicker center s01-kicker">MAKROIQTISODIYOT · 01-DARS</div>
    <div class="s01-l1"><span class="w">ISTE'MOLGA</span><span class="w">VA</span><span class="w">JAMG'ARISHGA</span></div>
    <div class="s01-l2 grad-amber"><span class="w">MOYILLIK</span><div class="glowbar"></div></div>
    <div class="s01-chips">
      <div class="chip"><span class="dot" style="background:#10B981;box-shadow:0 0 12px #10B981"></span>Iste'mol (C)</div>
      <div class="chip"><span class="dot" style="background:#F59E0B;box-shadow:0 0 12px #F59E0B"></span>Jamg'arma (S)</div>
      <div class="chip"><span class="s01-clock" style="display:flex"></span>10 daqiqalik dars</div>
    </div>`);
  s01.querySelector('.s01-clock').appendChild(icon('clock', 24, 2.2));

  // ================= S02 =================
  const s02 = addScene('s02', `
    <div class="s02-left">
      <div class="kicker">2-TUSHUNCHA · ASOSIY G'OYA</div>
      <div class="s02-t1 grad-cream" id="s02-t1">MULTIPLIKATOR</div>
      <div class="s02-t2 grad-amber" id="s02-t2">SAMARASI</div>
      <div class="s02-desc" id="s02-desc">1 so'm qo'shimcha xarajat — bir necha barobar katta natija.</div>
      <div class="s02-badges" id="s02-badges">
        <div class="s02-five num" id="s02-five">5×</div>
        <div class="txt" id="s02-btxt">o'sish<br>koeffitsiyenti</div>
        <div class="chip" id="s02-bchip" style="margin-left:8px"><span class="dot" style="background:#10B981;box-shadow:0 0 12px #10B981"></span>MPC = 0,8</div>
      </div>
    </div>
    <div class="glass s02-card" id="s02-card">
      <div class="s02-cardhead">
        <div class="t">100 mlrd so'm qanday ko'payadi?</div>
        <div class="chip" style="font-size:20px;padding:8px 18px">har bosqichda 80% sarf</div>
      </div>
      <div class="s02-chart" id="s02-chart"></div>
      <div class="s02-foot" id="s02-foot"><span>Pulning 80% i har bosqichda qayta sarflanadi</span><span class="amber" style="font-weight:800">100 → 80 → 64 → 51,2 → 41</span></div>
    </div>`);
  const s02vals = [100, 80, 64, 51.2, 41];
  const s02h = [300, 240, 192, 154, 123];
  const s02lbl = ['1-bosqich', '2-bosqich', '3-bosqich', '4-bosqich', '5-bosqich'];
  const s02chart = s02.querySelector('#s02-chart');
  s02vals.forEach((v, i) => {
    const col = el('div', 's02-col', `<div class="s02-val" id="s02-v${i}">0</div><div class="s02-bar" id="s02-b${i}" style="height:${s02h[i]}px"></div><div class="s02-lbl">${s02lbl[i]}</div>`);
    s02chart.appendChild(col);
  });

  // ================= S03 =================
  const s03 = addScene('s03', `
    <div class="kicker center" id="s03-kicker">BUGUN NIMA O'RGANAMIZ?</div>
    <div class="s03-title" id="s03-title">Bir qaror — <span class="amber">butun iqtisodiyotga</span> ta'sir</div>
    <div class="s03-flow" id="s03-flow">
      <svg class="wires" viewBox="0 0 1752 540">
        <path class="wire-base" d="M380,270 C470,270 520,150 620,150"/>
        <path class="wire-base" d="M380,270 C470,270 520,390 620,390"/>
        <path class="wire-base" d="M1070,150 C1160,150 1200,270 1290,270"/>
        <path class="wire-base" d="M1070,390 C1160,390 1200,270 1290,270"/>
        <path id="s03-w1" class="wire amber" d="M380,270 C470,270 520,150 620,150"/>
        <path id="s03-w2" class="wire green" d="M380,270 C470,270 520,390 620,390"/>
        <path id="s03-w3" class="wire amber" d="M1070,150 C1160,150 1200,270 1290,270"/>
        <path id="s03-w4" class="wire green" d="M1070,390 C1160,390 1200,270 1290,270"/>
      </svg>
      <div class="glass s03-node" id="s03-node">
        <div class="top"><div class="ibadge cream"></div><div class="ttl">Daromad</div></div>
        <div class="sub">Qo'lingizdagi sof daromad</div>
      </div>
      <div class="glass s03-mid m1" id="s03-m1">
        <div class="ibadge emerald"></div>
        <div><div class="ttl">Iste'mol (C)</div><div class="sub">xarajatlarga ketadi</div></div>
      </div>
      <div class="glass s03-mid m2" id="s03-m2">
        <div class="ibadge amber"></div>
        <div><div class="ttl">Jamg'arma (S)</div><div class="sub">kelajak uchun qoladi</div></div>
      </div>
      <div class="glass s03-right" id="s03-right">
        <div class="ibadge amber"></div>
        <div class="ttl">Multiplikator samarasi</div>
        <div class="ratio" id="s03-ratio"><b class="grad-amber num">1 → 5</b><span>barobar</span></div>
      </div>
      <div class="s03-coin" id="s03-c1"></div><div class="s03-coin" id="s03-c2"></div><div class="s03-coin" id="s03-c3"></div>
      <div class="s03-coin" id="s03-c4"></div><div class="s03-coin" id="s03-c5"></div><div class="s03-coin" id="s03-c6"></div>
    </div>`);
  s03.querySelector('#s03-node .ibadge').appendChild(icon('wallet', 40, 2.1));
  s03.querySelector('#s03-m1 .ibadge').appendChild(icon('shopping-cart', 44, 2.1));
  s03.querySelector('#s03-m2 .ibadge').appendChild(icon('piggy-bank', 44, 2.1));
  s03.querySelector('#s03-right .ibadge').appendChild(icon('repeat', 42, 2.2));

  PV.buildIntro = function (tl) {
    // ---------- S01 ----------
    showScene(tl, s01, win.s01, { inDur: 0.4 });
    const q = (sel) => s01.querySelector(sel);
    enter(tl, q('.s01-bignum'), { x: 90, scale: 1.06 }, { x: 0, scale: 1, duration: 1.2, ease: 'power3.out' }, 0.02);
    enter(tl, q('.s01-kicker'), { y: 22 }, { y: 0, duration: 0.55, ease: 'power2.out' }, 0.18);
    enter(tl, s01.querySelectorAll('.s01-l1 .w'), { y: 36, scale: 1.3, filter: 'blur(16px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.11 }, 0.30);
    enter(tl, q('.s01-l2'), { y: 50, scale: 1.5, filter: 'blur(28px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 1.05, ease: 'expo.out' }, 0.52);
    gsap.set(q('.s01-l2 .glowbar'), { scaleX: 0, transformOrigin: '50% 50%' });
    tl.to(q('.s01-l2 .glowbar'), { scaleX: 1, duration: 0.8, ease: 'power3.out' }, 1.12);
    enter(tl, s01.querySelectorAll('.s01-chips .chip'), { y: 26, scale: 0.88 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)', stagger: 0.14 }, 1.38);
    gsap.set(q('.s01-orbit'), { rotation: -32 });
    tl.to(q('.s01-orbit'), { rotation: 26, duration: 3.4, ease: 'none' }, 0);
    tl.to(q('.inner'), { scale: 1.035, duration: 3.4, ease: 'none' }, 0);

    // ---------- S02 ----------
    showScene(tl, s02, win.s02, { inDur: 0.3 });
    const t = (sel) => s02.querySelector(sel);
    enter(tl, t('.s02-left .kicker'), { x: -30 }, { x: 0, duration: 0.5, ease: 'power2.out' }, 3.46);
    enter(tl, t('#s02-t1'), { x: -70, filter: 'blur(16px)' }, { x: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' }, 3.52);
    enter(tl, t('#s02-t2'), { scale: 1.45, y: 22, filter: 'blur(24px)' }, { scale: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out' }, 3.66);
    enter(tl, t('#s02-desc'), { y: 24 }, { y: 0, duration: 0.55, ease: 'power2.out' }, 4.0);
    enter(tl, t('#s02-card'), { x: 80 }, { x: 0, duration: 0.75, ease: 'power3.out' }, 3.56);
    enter(tl, t('.s02-cardhead'), { y: 18 }, { y: 0, duration: 0.5, ease: 'power2.out' }, 3.96);
    s02vals.forEach((v, i) => {
      const bar = t('#s02-b' + i), vEl = t('#s02-v' + i);
      const st = 4.14 + i * 0.27;
      gsap.set(bar, { scaleY: 0 });
      tl.to(bar, { scaleY: 1, duration: 0.62, ease: 'power3.out' }, st);
      counter(tl, st, 0.66, 0, v, 'power2.out', (x) => { vEl.textContent = fmt1(x); });
    });
    enter(tl, t('#s02-five'), { scale: 0.3, y: 18 }, { scale: 1, y: 0, duration: 0.55, ease: 'back.out(2)' }, 5.44);
    enter(tl, t('#s02-btxt'), { x: -14 }, { x: 0, duration: 0.45, ease: 'power2.out' }, 5.52);
    enter(tl, t('#s02-bchip'), { scale: 0.8 }, { scale: 1, duration: 0.42, ease: 'back.out(1.8)' }, 5.62);
    tl.to(t('#s02-five'), { scale: 1.07, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 6.0);
    enter(tl, t('#s02-foot'), { y: 14 }, { y: 0, duration: 0.45, ease: 'power2.out' }, 5.74);

    // ---------- S03 ----------
    showScene(tl, s03, win.s03, { inDur: 0.3 });
    const u = (sel) => s03.querySelector(sel);
    enter(tl, u('#s03-kicker'), { y: 18 }, { y: 0, duration: 0.45, ease: 'power2.out' }, 6.86);
    enter(tl, u('#s03-title'), { y: 28, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }, 6.92);
    enter(tl, u('#s03-node'), { scale: 0.82, y: 24 }, { scale: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)' }, 7.2);
    wire(tl, u('#s03-w1'), 7.46, 0.45);
    wire(tl, u('#s03-w2'), 7.58, 0.45);
    enter(tl, u('#s03-m1'), { scale: 0.85, x: 30 }, { scale: 1, x: 0, duration: 0.5, ease: 'back.out(1.5)' }, 7.74);
    enter(tl, u('#s03-m2'), { scale: 0.85, x: 30 }, { scale: 1, x: 0, duration: 0.5, ease: 'back.out(1.5)' }, 7.88);
    wire(tl, u('#s03-w3'), 8.2, 0.45);
    wire(tl, u('#s03-w4'), 8.32, 0.45);
    enter(tl, u('#s03-right'), { scale: 0.82, y: 24 }, { scale: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)' }, 8.58);
    enter(tl, u('#s03-ratio'), { scale: 0.4 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' }, 9.0);
    coinRun(tl, u('#s03-c1'), u('#s03-w1'), 7.98, 0.8);
    coinRun(tl, u('#s03-c2'), u('#s03-w2'), 8.1, 0.8);
    coinRun(tl, u('#s03-c3'), u('#s03-w3'), 8.78, 0.75);
    coinRun(tl, u('#s03-c4'), u('#s03-w4'), 8.9, 0.75);
    coinRun(tl, u('#s03-c5'), u('#s03-w1'), 8.96, 0.8);
    coinRun(tl, u('#s03-c6'), u('#s03-w2'), 9.08, 0.8);
    tl.to(u('#s03-right'), { scale: 1.035, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 9.24);
  };
})();
