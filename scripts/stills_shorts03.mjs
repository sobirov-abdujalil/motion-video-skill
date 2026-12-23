// Shorts 03 nazorat kadrlari: node scripts/stills_shorts03.mjs [t1 t2 ...]
import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(ROOT, 'output', 'tmp', 'shorts03_check');
fs.mkdirSync(outDir, { recursive: true });
const times = (process.argv.slice(2).length ? process.argv.slice(2) : ['1.2', '4.6', '9.5', '15.0', '20.5', '27.0', '33.5']).map(Number);

const browser = await chromium.launch({ headless: true, args: ['--force-device-scale-factor=1', '--hide-scrollbars', '--disable-lcd-text'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('[pageerror]', e.message));
page.on('console', (m) => { if (m.type() === 'error') console.error('[console]', m.text()); });
await page.goto(new URL('file:///' + path.join(ROOT, 'src', 'shorts03.html').replace(/\\/g, '/')).href);
await page.waitForFunction('window.__ready === true || !!window.__error', null, { timeout: 30000 });
const err = await page.evaluate(() => window.__error || null);
if (err) { console.error('PAGE ERROR:', err); await browser.close(); process.exit(1); }
console.log('meta:', await page.evaluate(() => window.__meta));
for (const t of times) {
  await page.evaluate((tt) => window.__seek(tt), t);
  const file = path.join(outDir, `t${String(t).replace('.', '_')}s.png`);
  await page.screenshot({ path: file });
  console.log('saved', file);
}
await browser.close();
