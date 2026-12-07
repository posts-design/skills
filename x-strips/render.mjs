// Renders every strip in a template page to PNG at 2x, plus the feed preview.
//   npm i -D playwright && npx playwright install chromium   (once; or set CHROME=chrome to use your installed Chrome, or CHROME_PATH=/path/to/chrome)
//   node render.mjs strips.html out/
// Writes out/01.png ... (638 x 3996), out/feed.png (a phone feed: the first four or so strips at 80 px)
// and out/row.png (every strip side by side, to judge the whole row).
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [page_, out_ = 'out'] = process.argv.slice(2);
const out = out_.replace(/\/+$/, '') || '.';
if (!page_) { console.error('usage: node render.mjs strips.html [out/]'); process.exit(2); }
mkdirSync(out, { recursive: true });

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : process.env.CHROME ? { channel: process.env.CHROME } : {});
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1400, height: 2100 } });
await page.goto(pathToFileURL(resolve(page_)).href);
await page.waitForSelector('body[data-ready="1"]');

const ids = await page.$$eval('.row .s', els => els.map(e => e.id));
for (const id of ids) await page.locator('#' + id).screenshot({ path: `${out}/${id.slice(1)}.png` });
await page.locator('#feed').screenshot({ path: `${out}/feed.png` });
await page.locator('#row').screenshot({ path: `${out}/row.png`, scale: 'css' });

const overflow = await page.evaluate(() => document.body.dataset.overflow);
console.log(`${ids.length} strips -> ${out}/`);
if (overflow) console.log('Text runs past its block in: ' + overflow);
await browser.close();
