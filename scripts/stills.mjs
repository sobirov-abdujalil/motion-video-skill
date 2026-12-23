// Nazorat kadrlari (stills): Playwright Chromium + window.__seek
// Ishlatish: node scripts/stills.mjs [vaqtlar,vergul] [sahifa(src/...) ] [out papka nomi]
//   preview (default): node scripts/stills.mjs "2,5,9,12.5"
//   to'liq dars:        node scripts/stills.mjs "2,40,120,..." src/full.html stills_full
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const times = (process.argv[2] || '2,5,9,12.5,16.5,20,23,27,30,34.5').split(',').map(Number);
const pageRel = process.argv[3] || 'src/preview.html';
const outName = process.argv[4] || 'stills';
const outDir = path.join(ROOT, 'output/tmp', outName);
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--force-device-scale-factor=1', '--hide-scrollbars'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[console]', m.type(), m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(pathToFileURL(path.join(ROOT, pageRel)).href);
await page.waitForFunction('window.__ready === true || !!window.__error', null, { timeout: 60000 });
const info = await page.evaluate(() => ({
  err: window.__error || null,
  fonts: [
    document.fonts.check('800 100px "Plus Jakarta Sans"'),
    document.fonts.check('600 100px "Plus Jakarta Sans"'),
    document.fonts.check('700 40px "Inter"')
  ],
  imgs: Array.from(document.querySelectorAll('.scene img')).slice(0, 3).map((i) => ({ w: i.naturalWidth, h: i.naturalHeight, complete: i.complete })),
  scenes: document.querySelectorAll('.scene').length,
  meta: window.__meta || null,
  duration: window.PV && PV.timeline ? PV.timeline.duration() : null
}));
console.log(JSON.stringify(info));
if (info.err) { await browser.close(); process.exit(1); }
const cdp = await page.context().newCDPSession(page);
for (const t of times) {
  await page.evaluate((tt) => window.__seek(tt), t);
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
  const name = 't' + t.toFixed(2).replace('.', '_') + '.png';
  fs.writeFileSync(path.join(outDir, name), Buffer.from(data, 'base64'));
  console.log('saved', name);
}
await browser.close();
