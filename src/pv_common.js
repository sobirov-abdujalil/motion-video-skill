/* Umumiy yordamchilar: vaqt xaritasi, ikonkalar, counter, rendererlar */
window.PV = window.PV || {};
(function () {
  const TEMPO = 1.0; // preview: video_time = audio_time + 10.0 (rejaga to'liq mos)
  PV.TEMPO = TEMPO;
  PV.DURATION = 35.0;
  PV.AUDIO_OFFSET = 10.0;
  PV.mapAudio = (a) => 10.0 + a / TEMPO;
  PV.win = {
    s01: [0.00, 3.40],
    s02: [3.40, 6.80],
    s03: [6.80, 10.00],
    s04: [10.00, PV.mapAudio(4.90)],
    s05: [PV.mapAudio(4.90), PV.mapAudio(8.30)],
    s06: [PV.mapAudio(8.30), PV.mapAudio(11.30)],
    s07: [PV.mapAudio(11.30), PV.mapAudio(14.60)],
    s08: [PV.mapAudio(14.60), PV.mapAudio(18.30)],
    s09: [PV.mapAudio(18.30), PV.mapAudio(21.30)],
    s10: [PV.mapAudio(21.30), 35.00]
  };
  PV.renderers = [];
  PV.addRenderer = (fn) => { PV.renderers.push(fn); return fn; };
  PV.fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  PV.fmt1 = (n) => {
    const v = Math.round(n * 10) / 10;
    const s = (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1).replace('.', ','));
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  };
  PV.pad = (n) => String(n).padStart(2, '0');
  PV.timecode = (t) => PV.pad(Math.floor(t / 60)) + ':' + PV.pad(Math.floor(t % 60));

  const pascal = (s) => s.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');
  PV.icon = function (name, size, sw) {
    const data = lucide[pascal(name)] || lucide.Circle;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'luc');
    svg.setAttribute('xmlns', ns);
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', sw || 2);
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    for (const node of data) {
      const [tag, attrs] = node;
      const el = document.createElementNS(ns, tag);
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      svg.appendChild(el);
    }
    return svg;
  };
  PV.el = function (tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  };
  PV.setHTML = (el, html) => { if (el._h !== html) { el.innerHTML = html; el._h = html; } };
  // GSAP counter: proxy obyektni tween qiladi, render funksiyasi DOM ga yozadi.
  PV.counter = function (tl, start, dur, from, to, ease, render) {
    const o = { v: from };
    tl.to(o, { v: to, duration: dur, ease: ease || 'power2.out' }, start);
    PV.renderers.push(() => render(o.v));
    render(from);
    return o;
  };
  // Sahna konteynerini timeline ga qo'shish: crossfade in/out
  PV.showScene = function (tl, el, w, opts) {
    opts = opts || {};
    const [a, b] = w;
    tl.set(el, { autoAlpha: 1 }, a);
    tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: opts.inDur || 0.28, ease: 'power1.out' }, a);
    if (!opts.noOut) tl.to(el, { autoAlpha: 0, duration: 0.22, ease: 'power1.in' }, b - 0.22);
    else tl.set(el, { autoAlpha: 0 }, b);
    tl.set(el, { autoAlpha: 0 }, b + 0.001);
  };
  // Elementni ko'rinishdan chiqarib, tl ichida kiritish (from-state oldindan set qilinadi)
  PV.enter = function (tl, target, fromVars, toVars, pos) {
    gsap.set(target, Object.assign({}, fromVars, { autoAlpha: 0 }));
    return tl.to(target, Object.assign({ autoAlpha: 1 }, toVars), pos);
  };
  // SVG path ni stroke-dashoffset bilan chizish
  PV.wire = function (tl, pathEl, start, dur, ease) {
    const L = pathEl.getTotalLength();
    gsap.set(pathEl, { strokeDasharray: L, strokeDashoffset: L });
    tl.to(pathEl, { strokeDashoffset: 0, duration: dur, ease: ease || 'power2.inOut' }, start);
  };
  // Tanga (coin) ni SVG path bo'ylab harakatlantirish
  PV.coinRun = function (tl, coin, pathEl, start, dur, opts) {
    opts = opts || {};
    gsap.set(coin, { autoAlpha: 0 });
    tl.to(coin, { autoAlpha: 1, duration: 0.1 }, start);
    tl.to(coin, { motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5] }, duration: dur, ease: opts.ease || 'power1.inOut' }, start);
    tl.to(coin, { autoAlpha: 0, duration: 0.14 }, start + dur - 0.12);
  };
  PV.mulberry32 = function (seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
})();
