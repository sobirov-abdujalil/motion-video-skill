/* Shorts 03 — 1080x1920, 35.1s. GSAP paused timeline + seek(t). */
(function () {
  if (window.MotionPathPlugin) gsap.registerPlugin(window.MotionPathPlugin);
  const DUR = 35.1;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  /* ---- Lucide ikonkalar ---- */
  const pascal = (s) => s.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');
  function icon(name, size, sw) {
    const data = (window.lucide && lucide[pascal(name)]) || [];
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'luc');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', size); svg.setAttribute('height', size);
    svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', sw || 2);
    svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round');
    for (const [tag, attrs] of data) {
      const el = document.createElementNS(ns, tag);
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      svg.appendChild(el);
    }
    return svg;
  }
  function mountIcons() {
    const sizeFor = (el) => {
      if (el.closest('#s1phone')) return [92, 1.7];
      if (el.closest('.s5-globe')) return [106, 1.4];
      if (el.closest('.cta-arrow')) return [72, 2.2];
      if (el.closest('.cmp-card .ibadge')) return [46, 2.1];
      if (el.closest('.fnode .ibadge')) return [48, 2.0];
      if (el.closest('.factor-card .ibadge')) return [50, 1.9];
      if (el.closest('.cmp-spin') || el.closest('.cmp-out')) return [56, 2.2];
      if (el.closest('.s2-badge')) return [46, 2.2];
      if (el.closest('.break-badge')) return [32, 2.2];
      if (el.closest('.s5-arrowhead')) return [66, 2.4];
      if (el.closest('.meter-down')) return [46, 2.2];
      return [44, 2.0];
    };
    $$('[data-icon]').forEach((el) => {
      const [sz, sw] = sizeFor(el);
      el.appendChild(icon(el.getAttribute('data-icon'), sz, sw));
    });
    $('#s1phone').appendChild(icon('smartphone', 92, 1.6));
  }
  mountIcons();

  /* ---- Yordamchilar ---- */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 14)) >>> 0) / 4294967296;
      return t;
    };
  }
  // Deterministik particle maydoni
  const rnd = mulberry32(20261223);
  const pColors = ['rgba(16,185,129,.9)', 'rgba(245,158,11,.9)', 'rgba(241,238,225,.8)', 'rgba(239,68,68,.75)'];
  const pts = [];
  const pc = $('#particles');
  for (let i = 0; i < 26; i++) {
    const size = 3 + rnd() * 8;
    const d = document.createElement('div');
    d.className = 'pt';
    const c = pColors[Math.floor(rnd() * pColors.length)];
    d.style.width = d.style.height = size.toFixed(1) + 'px';
    d.style.background = c;
    d.style.boxShadow = `0 0 ${(size * 2.4).toFixed(1)}px ${c}`;
    if (rnd() < 0.35) d.style.filter = `blur(${(1 + rnd() * 2).toFixed(1)}px)`;
    pc.appendChild(d);
    pts.push({ d, x: rnd() * 1080, y: rnd() * 1920, ax: 24 + rnd() * 60, ay: 24 + rnd() * 60, sx: 0.12 + rnd() * 0.25, sy: 0.1 + rnd() * 0.22, ph: rnd() * Math.PI * 2, vx: (rnd() - 0.5) * 12, vy: -4 - rnd() * 10, base: 0.25 + rnd() * 0.35 });
  }

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
  function showScene(el, a, b) {
    tl.set(el, { autoAlpha: 1 }, a);
    tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'power1.out' }, a);
    tl.to(el, { autoAlpha: 0, duration: 0.2, ease: 'power1.in' }, b - 0.2);
    tl.set(el, { autoAlpha: 0 }, b + 0.001);
  }
  function enter(target, fromVars, toVars, pos) {
    gsap.set(target, Object.assign({}, fromVars, { autoAlpha: 0 }));
    return tl.to(target, Object.assign({ autoAlpha: 1 }, toVars), pos);
  }
  function wire(pathEl, start, dur) {
    const L = pathEl.getTotalLength();
    gsap.set(pathEl, { strokeDasharray: L, strokeDashoffset: L });
    tl.to(pathEl, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' }, start);
    return L;
  }
  function coinRun(coin, pathEl, start, dur) {
    gsap.set(coin, { autoAlpha: 0 });
    tl.to(coin, { autoAlpha: 1, duration: 0.08 }, start);
    tl.to(coin, { motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5] }, duration: dur, ease: 'power1.inOut' }, start);
    tl.to(coin, { autoAlpha: 0, duration: 0.12 }, start + dur - 0.1);
  }

  /* ================= S1 HOOK 0-2.5 ================= */
  showScene($('#s1'), 0, 2.5);
  enter('#s1chip', { y: -30, scale: 0.8 }, { y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.8)' }, 0.12);
  enter('#s1phone', { y: 40, scale: 0.6, rotation: -8 }, { y: 0, scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(1.7)' }, 0.28);
  tl.fromTo('#s1title', { scale: 1.32, filter: 'blur(16px)', autoAlpha: 0.4 }, { scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.85, ease: 'power3.out' }, 0.35);
  tl.fromTo('.hl2', { scale: 0.85 }, { scale: 1.06, duration: 0.3, ease: 'power2.out' }, 1.2);
  tl.to('.hl2', { scale: 1, duration: 0.3 }, 1.5);
  [['.hc1', -70, 60], ['.hc2', 0, -56], ['.hc3', 80, 64]].forEach(([sel, dx, dy], i) => {
    enter(sel, { x: 0, y: 0, scale: 0.4, rotation: 0 }, { x: dx, y: dy, scale: 1, rotation: 180 + i * 40, duration: 0.8, ease: 'power2.out' }, 1.45 + i * 0.08);
  });

  /* ================= S2 IMAGE 2.5-6.0 ================= */
  showScene($('#s2'), 2.5, 6.0);
  tl.fromTo('#s2img', { scale: 1.06, xPercent: 1.5 }, { scale: 1.22, xPercent: -2, duration: 3.5, ease: 'power1.out' }, 2.5);
  enter('#s2badge', { scale: 0.55, y: 30 }, { scale: 1, y: 0, duration: 0.55, ease: 'back.out(2.0)' }, 4.25);
  tl.to('#s2badge', { scale: 1.05, duration: 0.22, ease: 'power2.out' }, 4.85);
  tl.to('#s2badge', { scale: 1, duration: 0.3 }, 5.07);
  enter('#s2sub', { y: 24 }, { y: 0, duration: 0.45 }, 4.95);

  /* ================= S3 COMPARISON 6.0-12.0 ================= */
  showScene($('#s3'), 6.0, 12.0);
  enter('#s3kick', { y: -24 }, { y: 0, duration: 0.4 }, 6.15);
  enter('#s3local', { x: -90, autoAlpha: 0 }, { x: 0, duration: 0.55, ease: 'back.out(1.4)' }, 6.35);
  tl.fromTo('#s3barL', { width: '0%' }, { width: '88%', duration: 1.4, ease: 'power2.out' }, 6.9);
  tl.fromTo('#s3spin', { rotation: 0 }, { rotation: 540, duration: 3.6, ease: 'power1.inOut' }, 7.2);
  tl.to('#s3local', { scale: 1.035, duration: 0.22, ease: 'power2.out' }, 10.0);
  tl.to('#s3local', { scale: 1, duration: 0.35 }, 10.22);
  enter('#s3vs', { scale: 0.4 }, { scale: 1, duration: 0.4, ease: 'back.out(2.2)' }, 8.3);
  enter('#s3foreign', { x: 90 }, { x: 0, duration: 0.55, ease: 'back.out(1.4)' }, 8.7);
  tl.fromTo('#s3barR', { width: '0%' }, { width: '26%', duration: 1.2, ease: 'power2.out' }, 9.4);
  tl.fromTo('#s3out', { x: 0 }, { x: 16, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 10.6);
  tl.to('#s3foreign', { scale: 1.03, duration: 0.2 }, 11.45);
  tl.to('#s3foreign', { scale: 1, duration: 0.3 }, 11.65);
  enter('#s3note', { y: 30 }, { y: 0, duration: 0.45 }, 11.05);

  /* ================= S4 FLOW 12.0-17.5 ================= */
  showScene($('#s4'), 12.0, 17.5);
  enter('#s4kick', { y: -24 }, { y: 0, duration: 0.4 }, 12.15);
  enter('#s4n1', { y: -40, scale: 0.9 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, 12.3);
  wire($('#fpath1'), 12.55, 1.7);
  coinRun($('.fc1'), $('#fpath1'), 13.0, 2.1);
  coinRun($('.fc2'), $('#fpath1'), 13.45, 2.1);
  coinRun($('.fc3'), $('#fpath1'), 13.9, 2.1);
  enter('#s4n2', { x: -70, scale: 0.9 }, { x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, 13.7);
  tl.to('#s4n2', { scale: 1.06, duration: 0.2, ease: 'power2.out' }, 14.45);
  tl.to('#s4n2', { scale: 1, duration: 0.3 }, 14.65);
  tl.to('#s4n2', { scale: 1.05, duration: 0.2 }, 15.25);
  tl.to('#s4n2', { scale: 1, duration: 0.3 }, 15.45);
  gsap.set('#fpath2', { autoAlpha: 0, strokeDashoffset: 64 });
  tl.to('#fpath2', { autoAlpha: 1, duration: 0.4 }, 15.4);
  tl.to('#fpath2', { strokeDashoffset: 0, duration: 1.3, ease: 'power1.inOut' }, 15.4);
  coinRun($('.fc1'), $('#fpath2'), 15.9, 1.3);
  enter('#s4break', { scale: 0.5, rotation: -10 }, { scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(2.2)' }, 15.85);
  enter('#s4n3', { x: 70, scale: 0.9 }, { x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, 16.15);
  enter('#s4q', { y: 30 }, { y: 0, duration: 0.45 }, 16.7);
  tl.to('#s4q', { scale: 1.05, duration: 0.2 }, 17.05);
  tl.to('#s4q', { scale: 1, duration: 0.3 }, 17.25);

  /* ================= S5 KINETIC 17.5-23.0 ================= */
  showScene($('#s5'), 17.5, 23.0);
  enter('#s5globe', { scale: 0.5, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.55, ease: 'back.out(1.6)' }, 17.65);
  enter('#s5chip', { y: -26, scale: 0.85 }, { y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.8)' }, 18.0);
  [['#s5w1', 18.55], ['#s5w2', 18.95], ['#s5w3', 19.4]].forEach(([sel, t]) => {
    enter(sel, { y: 70, scale: 0.82, filter: 'blur(10px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.6)' }, t);
  });
  wire($('#s5path'), 20.1, 1.25);
  gsap.set('#s5ahead', { autoAlpha: 0 });
  tl.to('#s5ahead', { autoAlpha: 1, duration: 0.1 }, 20.1);
  tl.to('#s5ahead', { motionPath: { path: '#s5path', align: '#s5path', alignOrigin: [0.5, 0.5] }, duration: 1.25, ease: 'power2.inOut' }, 20.1);
  enter('#s5sub', { y: 26 }, { y: 0, duration: 0.5 }, 21.5);
  [['.sc1', -40, 16], ['.sc2', -10, 4], ['.sc3', 30, 14], ['.sc4', 58, 2]].forEach(([sel, dx, dy], i) => {
    enter(sel, { x: 0, y: 0, scale: 0.4 }, { x: dx, y: dy, scale: 1, rotation: 200, duration: 0.85, ease: 'power2.out' }, 20.3 + i * 0.12);
  });

  /* ================= S6 CARDS 23.0-31.0 ================= */
  showScene($('#s6'), 23.0, 31.0);
  enter('#s6kick', { y: -24 }, { y: 0, duration: 0.4 }, 23.15);
  enter('#s6c1', { x: 140, rotation: 3 }, { x: 0, rotation: 0, duration: 0.55, ease: 'back.out(1.5)' }, 23.55);
  tl.to('#s6c1', { scale: 1.04, duration: 0.2 }, 26.65);
  tl.to('#s6c1', { scale: 1, duration: 0.3 }, 26.85);
  enter('#s6c2', { x: 140, rotation: 3 }, { x: 0, rotation: 0, duration: 0.55, ease: 'back.out(1.5)' }, 28.5);
  enter('#s6c3', { x: 140, rotation: 3 }, { x: 0, rotation: 0, duration: 0.55, ease: 'back.out(1.5)' }, 29.75);
  tl.to('#s6c3', { scale: 1.04, duration: 0.2 }, 30.6);
  tl.to('#s6c3', { scale: 1, duration: 0.3 }, 30.8);
  enter('#s6meter', { y: 30 }, { y: 0, duration: 0.45 }, 24.3);
  tl.fromTo('#s6mfill', { width: '12%' }, { width: '88%', duration: 0.9, ease: 'power2.out' }, 24.5);
  tl.to('#s6c1', { scale: 1.03, duration: 0.2 }, 25.6);
  tl.to('#s6c1', { scale: 1, duration: 0.3 }, 25.8);
  tl.fromTo('#s6mfill', { width: '88%' }, { width: '34%', duration: 1.9, ease: 'power2.inOut', immediateRender: false }, 28.6);
  tl.fromTo('#s6mdown', { scale: 0.7 }, { scale: 1.15, duration: 0.4, ease: 'back.out(2)' }, 30.3);
  tl.to('#s6mdown', { scale: 1, duration: 0.3 }, 30.7);

  /* ================= S7 CTA 31.0-35.1 ================= */
  showScene($('#s7'), 31.0, 35.1);
  enter('#s7chip', { y: -26, scale: 0.85 }, { y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.8)' }, 31.2);
  enter('#s7l1', { y: 50 }, { y: 0, duration: 0.5, ease: 'back.out(1.4)' }, 31.45);
  enter('#s7l2', { y: 60, scale: 0.9 }, { y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, 31.85);
  enter('#s7arrowwrap', { scale: 0.5 }, { scale: 1, duration: 0.5, ease: 'back.out(1.9)' }, 32.35);
  tl.to('#s7arrow', { y: 18, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 5 }, 32.7);
  tl.fromTo('#s7ring', { scale: 1, autoAlpha: 1 }, { scale: 1.22, autoAlpha: 0.35, duration: 0.9, ease: 'power1.out', yoyo: true, repeat: 3 }, 32.7);
  enter('#s7sub', { y: 26 }, { y: 0, duration: 0.5 }, 33.15);

  tl.to({}, { duration: 0.02 }, DUR - 0.03);

  /* ---- Karaoke subtitrlar ---- */
  const subsEl = $('#subs');
  const cues = (window.SHORTS03_SUBS || []).map((c) => ({
    id: c.id, vs: c.start, ve: c.end,
    words: c.words.map((w) => ({ w: w.w, vs: w.start, ve: w.end }))
  }));
  cues.forEach((c, i) => {
    c.showIn = Math.max(0, c.vs - 0.06);
    const next = cues[i + 1];
    c.showOut = next ? Math.min(c.ve + 0.6, next.vs - 0.03) : Math.min(DUR, c.ve + 0.3);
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

  const pfill = $('#pfill');
  const grid = $('#grid');
  const rings = $('#rings');
  const g1 = $('.g1'); const g2 = $('.g2'); const g3 = $('.g3');
  function renderBg(t) {
    for (const p of pts) {
      const x = (((p.x + p.vx * t + p.ax * Math.sin(p.sx * t + p.ph)) % 1140) + 1140) % 1140 - 30;
      const y = (((p.y + p.vy * t + p.ay * Math.cos(p.sy * t + p.ph)) % 1980) + 1980) % 1980 - 30;
      const op = p.base * (0.55 + 0.45 * Math.sin(0.9 * t + p.ph * 1.7));
      p.d.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      p.d.style.opacity = Math.max(0.05, op).toFixed(3);
    }
    grid.style.transform = `translate3d(${(Math.sin(t * 0.07) * 20).toFixed(1)}px,${(Math.cos(t * 0.055) * 20).toFixed(1)}px,0) scale(1.03)`;
    rings.style.transform = `rotate(${(t * 2.2).toFixed(2)}deg)`;
    g1.style.transform = `translate3d(${(Math.sin(t * 0.21) * 36).toFixed(1)}px,${(Math.cos(t * 0.17) * 36).toFixed(1)}px,0)`;
    g2.style.transform = `translate3d(${(Math.cos(t * 0.19) * 40).toFixed(1)}px,${(Math.sin(t * 0.23) * 40).toFixed(1)}px,0)`;
    g3.style.transform = `translate3d(${(Math.sin(t * 0.15 + 1) * 30).toFixed(1)}px,${(Math.cos(t * 0.13) * 30).toFixed(1)}px,0)`;
    pfill.style.width = (Math.max(0, Math.min(1, t / DUR)) * 100).toFixed(3) + '%';
  }

  function renderAll(t) {
    tl.seek(t, false);
    renderBg(t);
    renderSubs(t);
  }
  window.__seek = function (t) { renderAll(Math.max(0, Math.min(DUR, t))); };
  window.__meta = { duration: DUR, fps: 30, width: 1080, height: 1920 };
  window.__ready = false;

  (async () => {
    try {
      await Promise.all([
        document.fonts.load('800 100px "Plus Jakarta Sans"'),
        document.fonts.load('700 100px "Plus Jakarta Sans"'),
        document.fonts.load('600 100px "Plus Jakarta Sans"'),
        document.fonts.load('500 100px "Plus Jakarta Sans"')
      ]);
      await document.fonts.ready;
      const img = $('#s2img');
      if (img && !img.complete) await new Promise((res) => { img.onload = res; img.onerror = res; });
      if (img) { try { await img.decode(); } catch (e) { /* ignore */ } }
      renderAll(0);
      window.__ready = true;
    } catch (e) {
      window.__error = String((e && e.stack) || e);
    }
  })();
})();
