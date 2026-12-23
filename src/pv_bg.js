/* Fon: particle, grid, rings, topbar progress, karaoke subtitrlar */
(function () {
  const { el, addRenderer, timecode, icon, mulberry32, win } = PV;

  // Brand mark
  document.getElementById('brandMark').appendChild(icon('trending-up', 22, 2.6));

  // --- Particles ---
  const rnd = mulberry32(20261222);
  const colors = ['rgba(16,185,129,.9)', 'rgba(245,158,11,.9)', 'rgba(241,238,225,.8)', 'rgba(245,158,11,.65)', 'rgba(16,185,129,.65)'];
  const pts = [];
  const pc = document.getElementById('particles');
  for (let i = 0; i < 30; i++) {
    const size = 3 + rnd() * 8;
    const d = el('div', 'pt');
    const c = colors[Math.floor(rnd() * colors.length)];
    d.style.width = d.style.height = size.toFixed(1) + 'px';
    d.style.background = c;
    d.style.boxShadow = `0 0 ${(size * 2.4).toFixed(1)}px ${c}`;
    if (rnd() < 0.35) d.style.filter = `blur(${(1 + rnd() * 2).toFixed(1)}px)`;
    pc.appendChild(d);
    pts.push({ d, x: rnd() * 1920, y: rnd() * 1080, ax: 30 + rnd() * 70, ay: 24 + rnd() * 60, sx: 0.12 + rnd() * 0.25, sy: 0.1 + rnd() * 0.22, ph: rnd() * Math.PI * 2, vx: (rnd() - 0.5) * 14, vy: -4 - rnd() * 10, base: 0.25 + rnd() * 0.35 });
  }
  const grid = document.getElementById('grid');
  const rings = document.getElementById('rings');
  const g1 = document.querySelector('.g1');
  const g2 = document.querySelector('.g2');

  // --- Topbar ---
  const pfill = document.getElementById('pfill');
  const tcEl = document.getElementById('timecode');
  const chEl = document.getElementById('chapterText');
  let lastChapter = '';
  function chapterFor(t) {
    if (t < 10) return 'KIRISH · 01-DARS';
    if (t < win.s07[0]) return "1 000 000 SO'M TANLOVI";
    if (t < win.s09[0]) return "XARAJAT · 800 000 SO'M";
    return "JAMG'ARMA · 200 000 SO'M";
  }

  // --- Karaoke subtitrlar ---
  const subsEl = document.getElementById('subs');
  const rawCues = window.PREVIEW_SUBS || [];
  const cues = rawCues.map((c, i) => ({
    id: c.id,
    vs: 10 + c.start / PV.TEMPO,
    ve: 10 + c.end / PV.TEMPO,
    words: c.words.map((w) => ({ w: w.w, vs: 10 + w.start / PV.TEMPO, ve: 10 + w.end / PV.TEMPO }))
  }));
  cues.forEach((c, i) => {
    c.showIn = c.vs - 0.06;
    const next = cues[i + 1];
    c.showOut = next ? Math.min(c.ve + 0.7, next.vs - 0.03) : c.ve + 0.3;
  });
  let curId = -2;
  let spans = [];
  function renderSubs(t) {
    let cue = null;
    for (const c of cues) if (t >= c.showIn && t <= c.showOut) { cue = c; break; }
    if (!cue) {
      if (curId !== -1) { curId = -1; subsEl.style.opacity = '0'; subsEl.innerHTML = ''; spans = []; }
      return;
    }
    if (curId !== cue.id) {
      curId = cue.id;
      subsEl.innerHTML = '';
      spans = cue.words.map((w) => {
        const s = document.createElement('span');
        s.className = 'w';
        s.textContent = w.w;
        subsEl.appendChild(s);
        return s;
      });
    }
    const aIn = Math.max(0, Math.min(1, (t - cue.showIn) / 0.11));
    const aOut = Math.max(0, Math.min(1, (cue.showOut - t) / 0.10));
    const a = Math.min(aIn, aOut);
    subsEl.style.opacity = a.toFixed(3);
    subsEl.style.transform = `translateY(${((1 - a) * 8).toFixed(2)}px)`;
    for (let i = 0; i < spans.length; i++) {
      const w = cue.words[i];
      const cls = t >= w.ve ? 'w done' : (t >= w.vs ? 'w on' : 'w');
      if (spans[i].className !== cls) spans[i].className = cls;
    }
  }

  PV.addRenderer(function (t) {
    // background motion
    for (const p of pts) {
      const x = (((p.x + p.vx * t + p.ax * Math.sin(p.sx * t + p.ph)) % 1980) + 1980) % 1980 - 30;
      const y = (((p.y + p.vy * t + p.ay * Math.cos(p.sy * t + p.ph)) % 1140) + 1140) % 1140 - 30;
      const op = p.base * (0.55 + 0.45 * Math.sin(0.9 * t + p.ph * 1.7));
      p.d.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      p.d.style.opacity = Math.max(0.05, op).toFixed(3);
    }
    grid.style.transform = `translate3d(${(Math.sin(t * 0.07) * 22).toFixed(1)}px,${(Math.cos(t * 0.055) * 16).toFixed(1)}px,0) scale(1.03)`;
    rings.style.transform = `rotate(${(t * 2.0).toFixed(2)}deg)`;
    g1.style.transform = `translate3d(${(Math.sin(t * 0.21) * 40).toFixed(1)}px,${(Math.cos(t * 0.17) * 30).toFixed(1)}px,0)`;
    g2.style.transform = `translate3d(${(Math.cos(t * 0.19) * 44).toFixed(1)}px,${(Math.sin(t * 0.23) * 30).toFixed(1)}px,0)`;

    // topbar
    const p = Math.max(0, Math.min(1, t / PV.DURATION));
    pfill.style.width = (p * 100).toFixed(3) + '%';
    PV.setHTML(tcEl, timecode(t) + ' / 00:35');
    const ch = chapterFor(t);
    if (ch !== lastChapter) { lastChapter = ch; chEl.textContent = ch; }

    // subtitles
    renderSubs(t);
  });
})();
