/* To'liq timeline yig'ish + seek API (window.__seek, window.__ready) — 605.34 s */
(function () {
  if (window.MotionPathPlugin) gsap.registerPlugin(window.MotionPathPlugin);
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
  PV.buildIntro(tl);      /* S01-S03 (preview bilan bir xil) */
  PV.buildAudioA(tl);     /* S04-S07 */
  PV.buildAudioB(tl);     /* S08-S10 */
  PV.buildCh1(tl);        /* S11-S22 */
  PV.buildCh2(tl);        /* S23-S38 */
  PV.buildCh3(tl);        /* S39-S54 */
  PV.buildCh4(tl);        /* S55-S69 */
  PV.buildCh5(tl);        /* S70-S82 */
  PV.buildCh6(tl);        /* S83-S94 */
  PV.buildReview(tl);     /* S95-S100 */
  PV.buildOutro(tl);      /* S101-S106 */
  tl.to({}, { duration: 0.02 }, 605.32);
  PV.timeline = tl;

  function renderAll(t) {
    tl.seek(t, false);
    const rs = PV.renderers;
    for (let i = 0; i < rs.length; i++) rs[i](t);
  }
  window.__seek = function (t) { renderAll(Math.max(0, Math.min(605.34, t))); };
  window.__meta = { duration: 605.34, fps: 30, width: 1920, height: 1080 };
  window.__ready = false;

  (async () => {
    try {
      await Promise.all([
        document.fonts.load('800 100px "Plus Jakarta Sans"'),
        document.fonts.load('700 100px "Plus Jakarta Sans"'),
        document.fonts.load('600 100px "Plus Jakarta Sans"'),
        document.fonts.load('500 100px "Plus Jakarta Sans"'),
        document.fonts.load('700 40px "Inter"'),
        document.fonts.load('500 40px "Inter"')
      ]);
      await document.fonts.ready;
      const imgs = Array.from(document.querySelectorAll('.scene img'));
      await Promise.all(imgs.map(async (img) => {
        if (!img.complete) await new Promise((res) => { img.onload = res; img.onerror = res; });
        try { await img.decode(); } catch (e) { /* ignore */ }
      }));
      renderAll(0);
      window.__ready = true;
    } catch (e) {
      window.__error = String((e && e.stack) || e);
    }
  })();
})();
