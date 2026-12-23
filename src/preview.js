/* Preview timeline yig'ish + seek API (window.__seek, window.__ready) */
(function () {
  if (window.MotionPathPlugin) gsap.registerPlugin(window.MotionPathPlugin);
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
  PV.buildIntro(tl);
  PV.buildAudioA(tl);
  PV.buildAudioB(tl);
  tl.to({}, { duration: 0.02 }, 34.99);
  PV.timeline = tl;

  function renderAll(t) {
    tl.seek(t, false);
    const rs = PV.renderers;
    for (let i = 0; i < rs.length; i++) rs[i](t);
  }
  window.__seek = function (t) { renderAll(Math.max(0, Math.min(35.0, t))); };
  window.__meta = { duration: 35.0, fps: 30, width: 1920, height: 1080 };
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
      const img = document.getElementById('s05-img');
      if (img) {
        if (!img.complete) await new Promise((res) => { img.onload = res; img.onerror = res; });
        try { await img.decode(); } catch (e) { /* ignore */ }
      }
      renderAll(0);
      window.__ready = true;
    } catch (e) {
      window.__error = String((e && e.stack) || e);
    }
  })();
})();
