/* To'liq dars (605.34 s) umumiy yordamchilari + 5 layout builderi.
   S01-S10 preview builderlari (pv_intro/a/b) shu PV.win xaritasi bilan ishlaydi;
   preview.html dagi pv_common.js o'zgarishsiz qoldi — bu alohida full nusxa. */
window.PV = window.PV || {};
(function () {
  PV.TEMPO = 1.0;
  PV.DURATION = 605.34;
  PV.AUDIO_OFFSET = 10.0;
  PV.mapAudio = (a) => 10.0 + a;
  PV.win = window.FULL_WINS || {};
  PV.renderers = [];
  PV.addRenderer = (fn) => { PV.renderers.push(fn); return fn; };
  PV.fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  PV.fmt1 = (n) => {
    const v = Math.round(n * 10) / 10;
    const s = (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1).replace('.', ','));
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  };
  PV.fmt2 = (n) => {
    let s = n.toFixed(2).replace('.', ',');
    return s;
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
      const cn = document.createElementNS(ns, tag);
      for (const k in attrs) cn.setAttribute(k, attrs[k]);
      svg.appendChild(cn);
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
  PV.counter = function (tl, start, dur, from, to, ease, render) {
    const o = { v: from };
    tl.to(o, { v: to, duration: dur, ease: ease || 'power2.out' }, start);
    PV.renderers.push(() => render(o.v));
    render(from);
    return o;
  };
  PV.showScene = function (tl, el, w, opts) {
    opts = opts || {};
    const [a, b] = w;
    tl.set(el, { autoAlpha: 1 }, a);
    tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: opts.inDur || 0.28, ease: 'power1.out' }, a);
    if (!opts.noOut) tl.to(el, { autoAlpha: 0, duration: 0.22, ease: 'power1.in' }, b - 0.22);
    else tl.set(el, { autoAlpha: 0 }, b);
    tl.set(el, { autoAlpha: 0 }, b + 0.001);
  };
  PV.enter = function (tl, target, fromVars, toVars, pos) {
    gsap.set(target, Object.assign({}, fromVars, { autoAlpha: 0 }));
    return tl.to(target, Object.assign({ autoAlpha: 1 }, toVars), pos);
  };
  PV.wire = function (tl, pathEl, start, dur, ease) {
    const L = pathEl.getTotalLength();
    gsap.set(pathEl, { strokeDasharray: L, strokeDashoffset: L });
    tl.to(pathEl, { strokeDashoffset: 0, duration: dur, ease: ease || 'power2.inOut' }, start);
  };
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

/* ================= PVF: 5 layout builderi (S11-S106) ================= */
window.PVF = (function () {
  const { el, icon, enter, wire, coinRun, showScene, win, fmt, fmt1, fmt2 } = PV;
  const host = document.getElementById('scenes');
  const COLORS = { amber: '#F59E0B', emerald: '#10B981', coral: '#EF4444', cream: '#F1EEE1' };
  const BARBG = {
    amber: 'linear-gradient(180deg,#F59E0B 0%,#F1EEE1 48%,#10B981 105%)',
    green: 'linear-gradient(180deg,#10B981,#0B7A5A)',
    coral: 'linear-gradient(180deg,#EF4444,#991B1B)',
    cream: 'linear-gradient(180deg,#F1EEE1,#A8A290)'
  };
  const HBARBG = {
    amber: 'linear-gradient(90deg,#D97706,#F59E0B 55%,#FDE2A6)',
    green: 'linear-gradient(90deg,#047857,#10B981 55%,#6EE7B7)',
    coral: 'linear-gradient(90deg,#B91C1C,#EF4444 60%,#FCA5A5)',
    cream: 'linear-gradient(90deg,#A8A290,#F1EEE1)'
  };
  function scene(id, html) {
    const s = el('div', 'scene');
    s.id = id;
    s.innerHTML = '<div class="inner">' + html + '</div>';
    host.appendChild(s);
    return s;
  }
  function q(root, sel) { return root.querySelector(sel); }
  function qa(root, sel) { return root.querySelectorAll(sel); }
  function plain(html) { const d = el('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); }
  function titleSize(html, base) {
    const n = plain(html).length;
    if (n <= 18) return { fs: 96, lh: 1.02 };
    if (n <= 32) return { fs: 82, lh: 1.05 };
    if (n <= 52) return { fs: 68, lh: 1.08 };
    if (n <= 78) return { fs: 58, lh: 1.12 };
    return { fs: 50, lh: 1.15 };
  }
  function fmtMode(v, mode) {
    if (mode === 'd1') return fmt1(v);
    if (mode === 'd2') return fmt2(v);
    return fmt(v);
  }
  function counterTo(tl, st, dur, from, to, target, mode, sfx) {
    const o = { v: from };
    tl.to(o, { v: to, duration: dur, ease: 'power2.out' }, st);
    PV.renderers.push(() => { target.textContent = fmtMode(o.v, mode) + (sfx || ''); });
    target.textContent = fmtMode(from, mode) + (sfx || '');
    return o;
  }
  function chipsHtml(chips) {
    if (!chips || !chips.length) return '';
    return chips.map((c, i) => {
      const col = COLORS[c[0]] || COLORS.amber;
      const ic = c[2] ? '<span class="f-chipic" data-icon="' + c[2] + '"></span>' : '';
      return '<div class="chip f-chip" id="chip' + i + '"><span class="dot" style="background:' + col + ';box-shadow:0 0 12px ' + col + '"></span>' + ic + c[1] + '</div>';
    }).join('');
  }
  function fillChipIcons(root) {
    qa(root, '.f-chipic').forEach((n) => n.appendChild(icon(n.dataset.icon, 24, 2.2)));
  }
  function pulse(tl, target, st, scale) {
    tl.to(target, { scale: scale || 1.06, duration: 0.18, yoyo: true, repeat: 1, ease: 'sine.inOut' }, st);
  }

  /* ---------- kinetic ---------- */
  function kin(id, o) {
    const cname = o.color || 'amber';
    const col = COLORS[cname];
    const ts = o.huge ? { fs: o.huge, lh: 0.98 } : titleSize(o.title);
    let mid = '';
    if (o.formula) {
      mid = '<div class="f-formula glass" id="formula">' + o.formula + '</div>';
    } else if (o.bigText) {
      mid = '<div class="f-bigtext grad-' + (cname === 'emerald' ? 'emerald' : cname === 'coral' ? 'cream' : 'amber') + '" id="bigtext" style="color:' + (cname === 'coral' ? '#EF4444' : '') + '">' + o.bigText + '</div>';
    } else if (o.big || o.bigSeq) {
      const b0 = o.bigSeq ? o.bigSeq[0] : o.big;
      const initTxt = fmtMode(b0.from || 0, b0.mode) + (b0.sfx || '');
      const fsBig = plain(initTxt + (o.unit || '')).length > 14 ? 118 : plain(initTxt).length > 9 ? 150 : 196;
      mid = '<div class="f-bignumrow" id="bignumrow"><div class="num f-bignum grad-' + (cname === 'emerald' ? 'emerald' : 'amber') + '" id="bignum" style="font-size:' + fsBig + 'px">' + initTxt + '</div>' + (o.unit ? '<div class="f-bigunit">' + o.unit + '</div>' : '') + '</div>';
    }
    const s = scene(id,
      '<div class="f-kin"><div class="f-glow" style="background:radial-gradient(closest-side,' + col + '52,transparent 72%)"></div>' +
      '<div class="kicker center f-kicker" id="kicker">' + (o.kicker || '') + '</div>' +
      '<div class="f-kintitle" id="title" style="font-size:' + ts.fs + 'px;line-height:' + ts.lh + '">' + o.title + '</div>' +
      mid +
      (o.sub ? '<div class="f-sub" id="sub">' + o.sub + '</div>' : '') +
      (o.chips ? '<div class="f-chips">' + chipsHtml(o.chips) + '</div>' : '') +
      '<div class="f-glowbar" id="glowbar"></div></div>');
    fillChipIcons(s);
    const coinHosts = [];
    return function (tl) {
      const [a, b] = win[id]; const D = b - a; const f = (x) => a + D * x;
      showScene(tl, s, [a, b], { inDur: 0.28 });
      const g = q(s, '.f-glow');
      gsap.set(g, { autoAlpha: 0 });
      tl.to(g, { autoAlpha: 1, duration: Math.min(1, D * 0.3), ease: 'power1.out' }, f(0.02));
      enter(tl, q(s, '#kicker'), { y: 20 }, { y: 0, duration: 0.45, ease: 'power2.out' }, f(0.03));
      enter(tl, q(s, '#title'), { y: 40, scale: 1.25, filter: 'blur(18px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' }, f(0.06));
      const bar = q(s, '#glowbar');
      gsap.set(bar, { scaleX: 0, transformOrigin: '50% 50%' });
      tl.to(bar, { scaleX: 1, duration: Math.min(0.9, D * 0.22), ease: 'power3.out' }, f(0.22));
      if (o.words) {
        qa(s, '#title .wl').forEach((n, i, arr) => {
          pulse(tl, n, f(0.2 + i * (0.55 / Math.max(1, arr.length))), 1.07);
        });
      }
      const bn = q(s, '#bignum');
      if (bn) {
        enter(tl, q(s, '#bignumrow'), { y: 36, scale: 1.18, filter: 'blur(14px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' }, f(0.14));
        if (o.bigSeq) {
          const seq = o.bigSeq; const proxy = { v: seq[0].from || 0 };
          const mode0 = seq[0].mode; const sfx0 = seq[0].sfx || '';
          PV.renderers.push(() => { bn.textContent = fmtMode(proxy.v, mode0) + sfx0; });
          bn.textContent = fmtMode(proxy.v, mode0) + sfx0;
          let cur = f(0.18); const step = (D * 0.62) / seq.length;
          seq.forEach((sg) => {
            tl.to(proxy, { v: sg.to, duration: step, ease: 'power2.inOut' }, cur);
            cur += step;
          });
          pulse(tl, q(s, '#bignumrow'), f(0.82), 1.05);
        } else {
          counterTo(tl, f(0.18), D * 0.42, o.big.from || 0, o.big.to, bn, o.big.mode, o.big.sfx);
          pulse(tl, q(s, '#bignumrow'), f(0.66), 1.06);
        }
      }
      const bt = q(s, '#bigtext');
      if (bt) {
        enter(tl, bt, { scale: 0.45, filter: 'blur(20px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.6, ease: 'back.out(1.7)' }, f(0.16));
        pulse(tl, bt, f(0.62), 1.08);
      }
      const fo = q(s, '#formula');
      if (fo) {
        const toks = qa(s, '#formula .ftok');
        enter(tl, fo, { y: 30, scale: 0.92 }, { y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }, f(0.14));
        toks.forEach((t, i) => {
          pulse(tl, t, f(0.24 + i * (0.5 / Math.max(1, toks.length))), 1.14);
        });
        gsap.set(fo, { boxShadow: '0 0 0 0px rgba(245,158,11,0)' });
        tl.to(fo, { boxShadow: '0 0 60px rgba(245,158,11,.35)', duration: 0.4, ease: 'power2.out' }, f(0.78));
      }
      if (o.sub) enter(tl, q(s, '#sub'), { y: 20 }, { y: 0, duration: 0.45, ease: 'power2.out' }, f(0.52));
      if (o.chips) enter(tl, qa(s, '.f-chips .chip'), { y: 24, scale: 0.82 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)', stagger: Math.min(0.35, D * 0.06) }, f(0.6));
      pulse(tl, q(s, '#glowbar'), f(0.8), 1.03);
    };
  }

  /* ---------- split ---------- */
  function splt(id, o) {
    const legs = (o.legs || []).map((L) => '<div class="leg"><span class="dot" style="background:' + (COLORS[L[0]] || '#F59E0B') + '"></span>' + L[1] + '</div>').join('');
    const cards = (o.cards || []).map((c, i) => {
      const cls = c.c || (i % 2 ? 'b' : 'a');
      const colCls = cls === 'b' ? 'emerald' : cls === 'coral' ? 'coral' : 'amber';
      return '<div class="glass-soft opt ' + cls + '" id="card' + i + '"><div class="ibadge ' + colCls + '" data-icon="' + c.icon + '"></div><div class="txt"><div class="ttl">' + c.ttl + '</div>' + (c.sub ? '<div class="sub">' + c.sub + '</div>' : '') + '</div><div class="go ' + colCls + '" data-icon="arrow-right"></div></div>';
    }).join('');
    const stat = o.stat ? '<div class="glass-soft f-splitstat" id="splitstat"><div class="num f-splitstat-n grad-' + ((o.stat.color || 'amber') === 'emerald' ? 'emerald' : 'amber') + '" id="statnum">0</div>' + (o.stat.unit ? '<div class="f-splitstat-u">' + o.stat.unit + '</div>' : '') + '</div>' : '';
    const s = scene(id,
      '<div class="split-left" id="left"><img id="img" src="../images/' + o.image + '" alt="">' +
      '<div class="shade"></div>' +
      (o.tag ? '<div class="chip split-tag"><span class="dot" style="background:' + (COLORS[o.tagColor || 'amber']) + ';box-shadow:0 0 12px ' + (COLORS[o.tagColor || 'amber']) + '"></span>' + o.tag + '</div>' : '') +
      '<div class="split-foot"><div class="big">' + (o.footSmall ? '<small>' + o.footSmall + '</small>' : '') + o.foot + '</div><div class="legs">' + legs + '</div></div></div>' +
      '<div class="split-right">' +
      '<div class="kicker" id="kicker">' + (o.kicker || '') + '</div>' +
      '<div class="f-split-title" id="title">' + o.title + '</div>' +
      (o.sub ? '<div class="s05-sub" id="sub">' + o.sub + '</div>' : '') +
      stat +
      '<div class="s05-opts">' + cards + '</div>' +
      (o.note ? '<div class="s05-note"><div class="chip" id="note" style="font-size:23px"><span class="dot" style="background:#F1EEE1"></span>' + o.note + '</div></div>' : '') +
      '</div>');
    qa(s, '[data-icon]').forEach((n) => {
      const big = n.classList.contains('ibadge');
      n.appendChild(icon(n.dataset.icon, big ? 46 : 26, 2.1));
    });
    s.classList.add('f-split-scene');
    return function (tl) {
      const [a, b] = win[id]; const D = b - a; const f = (x) => a + D * x;
      showScene(tl, s, [a, b], { inDur: 0.28 });
      const img = q(s, '#img');
      gsap.set(img, { scale: 1.06, x: 12, y: 8 });
      tl.to(img, { scale: 1.17, x: -14, y: -10, duration: D, ease: 'none' }, a);
      enter(tl, q(s, '#left'), { x: -70 }, { x: 0, duration: 0.65, ease: 'power3.out' }, f(0.03));
      enter(tl, q(s, '#kicker'), { y: 18 }, { y: 0, duration: 0.45, ease: 'power2.out' }, f(0.08));
      enter(tl, q(s, '#title'), { y: 34, filter: 'blur(14px)' }, { y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }, f(0.12));
      if (o.sub) enter(tl, q(s, '#sub'), { y: 20 }, { y: 0, duration: 0.45, ease: 'power2.out' }, f(0.24));
      if (o.stat) {
        enter(tl, q(s, '#splitstat'), { y: 24, scale: 0.9 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, f(0.3));
        counterTo(tl, f(0.34), D * 0.34, o.stat.from || 0, o.stat.to, q(s, '#statnum'), o.stat.mode, o.stat.sfx);
      }
      qa(s, '.opt').forEach((n, i) => {
        enter(tl, n, { x: 50, scale: 0.94 }, { x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, f(0.34 + i * 0.13));
      });
      if (o.note) enter(tl, q(s, '#note'), { y: 18, scale: 0.9 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.7)' }, f(0.68));
      const last = qa(s, '.opt');
      if (last.length) pulse(tl, last[last.length - 1], f(0.8), 1.03);
      if (o.note) pulse(tl, q(s, '#note'), f(0.86), 1.06);
    };
  }

  /* ---------- chart ---------- */
  function chart(id, o) {
    const ts = titleSize(o.title);
    const bigInit = o.big ? fmtMode(o.big.from || 0, o.big.mode) + (o.big.sfx || '') : '';
    const bigFs = plain(bigInit + (o.bigUnit || '')).length > 13 ? 104 : 128;
    let cardBody = '';
    if (o.mode === 'v') {
      const cols = o.bars.map((bar, i) => {
        const hpx = Math.round(330 * bar.h / 100);
        return '<div class="s02-col"><div class="s02-val" id="bv' + i + '">0' + (bar.sfx || '') + '</div><div class="s02-bar f-vbar" id="bb' + i + '" style="height:' + hpx + 'px;background:' + (BARBG[bar.c || 'amber']) + '">' + (bar.cross ? '<span class="f-cross">✕</span>' : '') + '</div><div class="s02-lbl">' + bar.lab + '</div></div>';
      }).join('');
      cardBody = '<div class="s02-chart" style="height:430px">' + cols + '</div>';
    } else if (o.mode === 'h') {
      cardBody = o.bars.map((bar, i) =>
        '<div class="brow"><div class="top"><div class="lab">' + bar.lab + '</div><div class="val" style="color:' + (COLORS[bar.c || 'amber']) + '" id="hv' + i + '">0' + (bar.sfx || '') + '</div></div><div class="track"><div class="fill" id="hf' + i + '" style="background:' + (HBARBG[bar.c || 'amber']) + '"></div></div></div>'
      ).join('');
    } else if (o.mode === 'stack') {
      const segs = o.bars.map((bar, i) => '<div class="f-seg" id="seg' + i + '" style="width:' + bar.pct + '%;background:' + (HBARBG[bar.c || 'amber']) + '"></div>').join('');
      const labs = o.bars.map((bar) => '<span style="color:' + (COLORS[bar.c || 'amber']) + '">' + bar.lab + '</span>').join('');
      cardBody = '<div class="stack" style="height:72px">' + segs + '</div><div class="stacklabels">' + labs + '</div>' +
        (o.legend ? '<div class="legend">' + o.legend.map((L) => '<div class="lrow' + (L.hl ? ' hl' : '') + '"><div class="l"><span class="dot" style="background:' + (COLORS[L.c || 'amber']) + '"></span>' + L.t + '</div><div style="color:' + (COLORS[L.c || 'amber']) + '">' + L.v + '</div></div>').join('') + '</div>' : '');
    }
    const s = scene(id,
      '<div class="chart2" style="height:100%"><div class="left">' +
      '<div class="kicker" id="kicker">' + (o.kicker || '') + '</div>' +
      '<div class="title" id="title" style="font-size:' + Math.min(ts.fs, 64) + 'px">' + o.title + '</div>' +
      (o.big ? '<div class="bignumrow" id="bigrow"><div class="n num grad-' + ((o.big.color || 'amber') === 'emerald' ? 'emerald' : 'amber') + '" id="bignum" style="font-size:' + bigFs + 'px">' + bigInit + '</div>' + (o.bigUnit ? '<div class="c">' + o.bigUnit + '</div>' : '') + '</div>' : '') +
      (o.chips ? '<div class="chipsrow">' + chipsHtml(o.chips) + '</div>' : '') +
      (o.desc ? '<div class="desc" id="desc">' + o.desc + '</div>' : '') +
      '</div>' +
      '<div class="glass chartcard" id="card">' +
      (o.badge ? '<div class="badge20" id="badge" style="border-color:' + (COLORS[o.badge.color || 'emerald']) + '88;color:' + (COLORS[o.badge.color || 'emerald']) + '">0%</div>' : '') +
      '<div class="head"><div class="t">' + (o.cardTitle || '') + '</div></div>' +
      cardBody +
      (o.foot ? '<div class="s02-foot" id="foot"><span>' + o.foot + '</span></div>' : '') +
      '</div></div>');
    fillChipIcons(s);
    return function (tl) {
      const [a, b] = win[id]; const D = b - a; const f = (x) => a + D * x;
      showScene(tl, s, [a, b], { inDur: 0.28 });
      enter(tl, q(s, '#card'), { x: 80 }, { x: 0, duration: 0.7, ease: 'power3.out' }, f(0.02));
      enter(tl, q(s, '#kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, f(0.05));
      enter(tl, q(s, '#title'), { y: 26, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, f(0.08));
      if (o.big) {
        enter(tl, q(s, '#bigrow'), { scale: 1.18, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }, f(0.12));
        const stF = o.big.delayFrac !== undefined ? o.big.delayFrac : 0.16;
        counterTo(tl, f(stF), D * (o.big.durFrac || 0.4), o.big.from || 0, o.big.to, q(s, '#bignum'), o.big.mode, o.big.sfx);
        pulse(tl, q(s, '#bigrow'), f(Math.min(0.86, stF + (o.big.durFrac || 0.4) + 0.06)), 1.06);
      }
      if (o.mode === 'v') {
        o.bars.forEach((bar, i) => {
          const st = f(0.16 + i * (0.38 / Math.max(1, o.bars.length)));
          const bel = q(s, '#bb' + i), vel = q(s, '#bv' + i);
          gsap.set(bel, { scaleY: 0, transformOrigin: '50% 100%' });
          tl.to(bel, { scaleY: 1, duration: D * 0.12, ease: 'power3.out' }, st);
          counterTo(tl, st, D * 0.13, 0, bar.v, vel, bar.mode || 'd1', bar.sfx || '');
          if (bar.prog) pulse(tl, bel, st + D * 0.16, 1.04);
        });
      } else if (o.mode === 'h') {
        o.bars.forEach((bar, i) => {
          const st = f(0.18 + i * 0.2);
          const fel = q(s, '#hf' + i);
          gsap.set(fel, { width: '0%' });
          tl.to(fel, { width: bar.pct + '%', duration: D * 0.3, ease: 'power2.out' }, st);
          counterTo(tl, st, D * 0.3, bar.from || 0, bar.v, q(s, '#hv' + i), bar.mode, bar.sfx || '');
        });
      } else if (o.mode === 'stack') {
        o.bars.forEach((bar, i) => {
          const st = f(0.16 + i * 0.18);
          const sel2 = q(s, '#seg' + i);
          gsap.set(sel2, { width: '0%' });
          tl.to(sel2, { width: bar.pct + '%', duration: D * 0.2, ease: 'power2.out' }, st);
        });
      }
      if (o.badge) {
        counterTo(tl, f(0.16), D * 0.4, 0, o.badge.to, q(s, '#badge'), null, '%');
        pulse(tl, q(s, '#badge'), f(0.62), 1.14);
      }
      if (o.chips) enter(tl, qa(s, '.chipsrow .chip'), { y: 20, scale: 0.8 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)', stagger: 0.12 }, f(0.62));
      if (o.desc) enter(tl, q(s, '#desc'), { y: 16 }, { y: 0, duration: 0.45, ease: 'power2.out' }, f(0.7));
      if (o.foot) enter(tl, q(s, '#foot'), { y: 14 }, { y: 0, duration: 0.45, ease: 'power2.out' }, f(0.78));
      pulse(tl, q(s, '#card'), f(0.84), 1.015);
    };
  }

  /* ---------- flow ---------- */
  function flow(id, o) {
    const n = o.nodes.length;
    const W = 1752, H = 590, cy = 300;
    const spacing = n > 1 ? (W - 460) / (n - 1) : W;
    const nodeW = Math.max(262, Math.min(470, spacing - 42));
    const nodeH = 292;
    const cx = [];
    for (let i = 0; i < n; i++) cx.push(n === 1 ? W / 2 : 230 + i * (W - 460) / (n - 1));
    let paths = '', wires = '', nodes = '', coins = '';
    for (let i = 0; i < n - 1; i++) {
      const x1 = cx[i] + nodeW / 2, x2 = cx[i + 1] - nodeW / 2;
      const d = 'M' + x1 + ',' + cy + ' C' + (x1 + 45) + ',' + cy + ' ' + (x2 - 45) + ',' + cy + ' ' + x2 + ',' + cy;
      paths += '<path class="wire-base" d="' + d + '"/>';
      wires += '<path id="w' + i + '" class="wire ' + (o.nodes[i + 1].c === 'coral' ? 'coral' : (o.nodes[i + 1].c === 'emerald' ? 'green' : 'amber')) + '" d="' + d + '"/>';
      coins += '<div class="fcoin" id="cn' + i + 'a"></div><div class="fcoin" id="cn' + i + 'b"></div>';
    }
    let leakPath = '', leakNode = '', leakCoin = '', leakX = '';
    if (o.leak) {
      const lx = cx[n - 1] - 190, ly = 505;
      const sx = cx[n - 2], sy = cy + nodeH / 2;
      const d = 'M' + sx + ',' + sy + ' C' + sx + ',440 ' + (lx + 190) + ',430 ' + (lx + 190) + ',' + ly;
      leakPath = '<path class="wire-base" d="' + d + '"/><path id="wleak" class="wire coral" stroke-dasharray="10 12" d="' + d + '"/>';
      leakNode = '<div class="glass f-leaknode" id="leaknode" style="left:' + lx + 'px;top:' + ly + 'px"><div class="ibadge coral" data-icon="' + o.leak.icon + '"></div><div><div class="f-leakttl">' + o.leak.ttl + '</div><div class="f-leaksub">' + o.leak.sub + '</div></div><div class="f-xmark" id="xmark">✕</div></div>';
      leakCoin = '<div class="fcoin coral" id="cnleak"></div>';
    }
    o.nodes.forEach((nd, i) => {
      const isRes = o.result && i === n - 1;
      const colCls = nd.c === 'coral' ? 'coral' : nd.c === 'emerald' ? 'emerald' : 'amber';
      nodes += '<div class="glass f-node' + (isRes ? ' f-result' : '') + '" id="nd' + i + '" style="left:' + (cx[i] - nodeW / 2) + 'px;top:' + (cy - nodeH / 2) + 'px;width:' + nodeW + 'px;height:' + nodeH + 'px;border-color:' + (COLORS[nd.c || 'amber'] || '#F59E0B') + '66">' +
        '<div class="ibadge ' + colCls + '" data-icon="' + nd.icon + '"></div>' +
        '<div class="f-nodettl" style="font-size:' + (nodeW < 330 ? 33 : 38) + 'px">' + nd.ttl + '</div>' +
        (nd.sub ? '<div class="f-nodesub">' + nd.sub + '</div>' : '') +
        (nd.amt ? '<div class="f-nodeamt num" id="amt' + i + '" style="color:' + (COLORS[nd.c || 'amber']) + '">0' + (nd.amt.sfx || '') + '</div>' : '') +
        '</div>';
    });
    const s = scene(id,
      '<div class="kicker" id="kicker">' + (o.kicker || '') + '</div>' +
      '<div class="flow-title f-flowtitle" id="title" style="font-size:' + (plain(o.title).length > 66 ? 46 : plain(o.title).length > 50 ? 52 : 60) + 'px">' + o.title + '</div>' +
      '<div class="f-flow" id="flowbox"><svg class="wires" viewBox="0 0 ' + W + ' ' + H + '">' + paths + wires + leakPath + '</svg>' +
      nodes + leakNode +
      (o.chip ? '<div class="chip big f-flowchip" id="flowchip"><span class="dot" style="background:' + (COLORS[o.chipColor || 'amber']) + ';box-shadow:0 0 12px ' + (COLORS[o.chipColor || 'amber']) + '"></span>' + o.chip + '</div>' : '') +
      coins + leakCoin + '</div>');
    qa(s, '[data-icon]').forEach((nn) => {
      const isBadge = nn.classList.contains('ibadge');
      nn.appendChild(icon(nn.dataset.icon, isBadge ? 44 : 30, 2.1));
    });
    return function (tl) {
      const [a, b] = win[id]; const D = b - a; const f = (x) => a + D * x;
      showScene(tl, s, [a, b], { inDur: 0.28 });
      enter(tl, q(s, '#kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, f(0.02));
      enter(tl, q(s, '#title'), { y: 24, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, f(0.05));
      const step = n > 1 ? (0.62 / (n - 1)) : 0.5;
      o.nodes.forEach((nd, i) => {
        enter(tl, q(s, '#nd' + i), { scale: 0.84, y: 26 }, { scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.55)' }, f(0.08 + i * step));
        if (nd.amt) counterTo(tl, f(0.12 + i * step), D * step * 0.8, nd.amt.from || 0, nd.amt.to, q(s, '#amt' + i), nd.amt.mode, nd.amt.sfx || '');
        if (i < n - 1) {
          wire(tl, q(s, '#w' + i), f(0.1 + i * step), Math.min(0.5, D * step * 0.7), 'power2.out');
          coinRun(tl, q(s, '#cn' + i + 'a'), q(s, '#w' + i), f(0.14 + i * step), Math.min(0.55, D * step * 0.85), { ease: 'power1.inOut' });
          coinRun(tl, q(s, '#cn' + i + 'b'), q(s, '#w' + i), f(0.14 + i * step + step * 0.45), Math.min(0.55, D * step * 0.85), { ease: 'power1.inOut' });
          pulse(tl, q(s, '#nd' + (i + 1)), f(0.1 + i * step + step * 0.8), 1.035);
        }
      });
      if (o.leak) {
        wire(tl, q(s, '#wleak'), f(0.6), D * 0.16, 'power2.out');
        enter(tl, q(s, '#leaknode'), { scale: 0.8, y: 20 }, { scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)' }, f(0.7));
        coinRun(tl, q(s, '#cnleak'), q(s, '#wleak'), f(0.74), D * 0.14, { ease: 'power1.in' });
        const xm = q(s, '#xmark');
        gsap.set(xm, { scale: 0, autoAlpha: 0 });
        tl.to(xm, { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'back.out(2)' }, f(0.84));
      }
      if (o.chip) enter(tl, q(s, '#flowchip'), { y: 20, scale: 0.84 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, f(0.8));
      if (o.result) pulse(tl, q(s, '#nd' + (n - 1)), f(0.86), 1.04);
    };
  }

  /* ---------- comparison ---------- */
  function cmpSideHtml(side, pref) {
    const colCls = side.c === 'emerald' ? 'emerald' : side.c === 'coral' ? 'coral' : 'amber';
    const statTxt = side.stat.text !== undefined ? side.stat.text : '0' + (side.stat.sfx || '');
    const items = (side.items || []).map((it) => {
      const icName = it[1] || (side.c === 'coral' ? 'x' : 'check');
      return '<li><span class="ic" data-icon="' + icName + '"></span>' + it[0] + '</li>';
    }).join('');
    return '<div class="glass cmp cmp-' + pref + '" id="side' + pref + '" style="border-color:' + (COLORS[side.c] || '#F59E0B') + '59">' +
      '<div class="cmp-head"><div class="ibadge ' + colCls + '" data-icon="' + side.icon + '"></div><div class="lab" style="color:' + (COLORS[side.c]) + '">' + side.lab + '</div></div>' +
      '<div class="cmp-big"><div class="word">' + side.word + '</div>' +
      '<div class="stat num" id="stat' + pref + '" style="color:' + (COLORS[side.c]) + '">' + statTxt + '</div></div>' +
      '<ul>' + items + '</ul></div>';
  }
  function cmp(id, o) {
    const ts = titleSize(o.title);
    const s = scene(id,
      '<div class="kicker center" id="kicker">' + (o.kicker || '') + '</div>' +
      '<div class="f-cmptitle" id="title" style="font-size:' + Math.min(ts.fs, 66) + 'px">' + o.title + '</div>' +
      '<div class="s06-grid">' + cmpSideHtml(o.left, 'L') + cmpSideHtml(o.right, 'R') +
      '<div class="vs" id="vs">' + (o.vs || 'VS') + '</div></div>');
    qa(s, '[data-icon]').forEach((nn) => {
      const inBadge = nn.classList.contains('ibadge');
      nn.appendChild(icon(nn.dataset.icon, inBadge ? 36 : 18, inBadge ? 2.1 : 3));
    });
    s.classList.add('f-cmp-scene');
    function animSide(tl, side, pref, stF) {
      const sel = q(s, '#side' + pref);
      enter(tl, sel, { x: pref === 'L' ? -60 : 60, scale: 0.96 }, { x: 0, scale: 1, duration: 0.6, ease: 'power3.out' }, stF);
      if (side.stat.text === undefined) {
        counterTo(tl, stF + 0.18, Math.max(0.6, (win[id][1] - win[id][0]) * 0.3), side.stat.from || 0, side.stat.to, q(s, '#stat' + pref), side.stat.mode, side.stat.sfx || '');
      }
      enter(tl, qa(sel, 'li'), { x: pref === 'L' ? -18 : 18 }, { x: 0, duration: 0.4, ease: 'power2.out', stagger: 0.1 }, stF + 0.12);
    }
    return function (tl) {
      const [a, b] = win[id]; const D = b - a; const f = (x) => a + D * x;
      showScene(tl, s, [a, b], { inDur: 0.26 });
      enter(tl, q(s, '#kicker'), { y: 16 }, { y: 0, duration: 0.4, ease: 'power2.out' }, f(0.03));
      enter(tl, q(s, '#title'), { y: 26, filter: 'blur(10px)' }, { y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, f(0.06));
      animSide(tl, o.left, 'L', f(0.14));
      animSide(tl, o.right, 'R', f(0.24));
      enter(tl, q(s, '#vs'), { scale: 0.2, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, f(0.32));
      pulse(tl, q(s, '#vs'), f(0.66), 1.12);
      const winSel = o.winner === 'R' ? '#sideR' : o.winner === 'L' ? '#sideL' : null;
      if (winSel) {
        gsap.set(q(s, winSel), { boxShadow: '0 26px 60px rgba(2,6,23,.45)' });
        tl.to(q(s, winSel), { boxShadow: '0 0 70px rgba(16,185,129,.35), 0 26px 60px rgba(2,6,23,.45)', duration: 0.45, ease: 'power2.out' }, f(0.72));
        pulse(tl, q(s, winSel), f(0.8), 1.02);
      } else {
        pulse(tl, q(s, '#sideL'), f(0.7), 1.02);
        pulse(tl, q(s, '#sideR'), f(0.8), 1.02);
      }
    };
  }

  return { scene, kin, splt, chart, flow, cmp, plain };
})();
