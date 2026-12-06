// Photographs a web page on a laptop: a real capture on the screen, a real room behind it, blur from lens maths.
//   npm i -D playwright && npx playwright install chromium   (once; or set CHROME=chrome to use your installed Chrome)
//
//   node shoot.mjs setup                                       downloads the 3D library and the room photo into assets/ (27 MB, once)
//   node shoot.mjs capture <url> <capture.png> [--dark] [--hide "selector|selector"]
//   node shoot.mjs photo   <capture.png> <photo.png> [--shot straight-on|low-close-up] [--size 3000x2000]
//                          [--focus x,y] [--aim x,y] [--distance 1.6] [--f 2.8]
//
// --focus and --aim are points on the screen as shares of its width and height from the top left (0.5,0.32).
// CHROME_PATH=/path/to/chrome uses that browser binary. MOCKUP_ASSETS=/dir keeps the downloads somewhere else.
import { chromium } from 'playwright';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ASSETS = process.env.MOCKUP_ASSETS || join(HERE, 'assets');
const [cmd, ...rest] = process.argv.slice(2);
const flag = (name, fallback) => { const i = rest.indexOf('--' + name); return i < 0 ? fallback : rest.splice(i, 2)[1]; };
const has = (name) => { const i = rest.indexOf('--' + name); if (i >= 0) rest.splice(i, 1); return i >= 0; };
const usage = () => { console.error(readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => /^\/\/ {3,}(node|\[)/.test(l)).map((l) => l.slice(3)).join('\n')); process.exit(2); };
const pair = (s, sep = ',') => { const p = String(s).split(sep).map(Number); return p.length === 2 && p.every(Number.isFinite) ? p : usage(); };
const launch = (args = []) => chromium.launch({ args, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : process.env.CHROME ? { channel: process.env.CHROME } : {}) });

// The screen of a 14-inch laptop in points, and the height of the drawn menu bar and browser toolbar above the page
// (SCREEN_PT in screen.js: w, h, menu + toolbar).
const SCREEN = { w: 1512, h: 982, chrome: 89 };

const THREE = 'https://cdn.jsdelivr.net/npm/three@0.170.0';
const ROOM = 'photo_studio_loft_hall';
const FILES = { 'three.module.js': `${THREE}/build/three.module.js`, 'RGBELoader.js': `${THREE}/examples/jsm/loaders/RGBELoader.js`, 'room.hdr': null };

async function setup() {
  mkdirSync(ASSETS, { recursive: true });
  const get = async (url) => { const r = await fetch(url, { headers: { 'user-agent': 'make-mockup-studio' } }); if (!r.ok) throw new Error(`${url}: ${r.status}`); return r; };
  FILES['room.hdr'] = (await (await get(`https://api.polyhaven.com/files/${ROOM}`)).json()).hdri['4k'].hdr.url;
  for (const [name, url] of Object.entries(FILES)) {
    const file = join(ASSETS, name);
    if (!existsSync(file)) writeFileSync(file, Buffer.from(await (await get(url)).arrayBuffer()));
    console.log(`${name}  ${(statSync(file).size / 1e6).toFixed(1)} MB  ${url}`);
  }
  console.log(`three.js is MIT licensed; the room is "${ROOM}" from Poly Haven, CC0.`);
}

async function capture() {
  const dark = has('dark'), hide = flag('hide', '').split('|').filter(Boolean), [url, out] = rest;
  if (!url || !out) usage();
  const browser = await launch();
  try {
    const page = await browser.newPage({
      viewport: { width: SCREEN.w, height: SCREEN.h - SCREEN.chrome }, deviceScaleFactor: 2, colorScheme: dark ? 'dark' : 'light',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    });
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(3000);
    await page.evaluate(() => document.fonts.ready);
    for (const sel of hide) console.log(`hid ${await page.evaluate((s) => { const all = document.querySelectorAll(s); all.forEach((e) => e.style.setProperty('display', 'none', 'important')); return all.length; }, sel)} × ${sel}`);
    const info = await page.evaluate(() => {
      const box = (el) => { const b = el.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round); };
      const seen = (el) => { const b = el.getBoundingClientRect(), cs = getComputedStyle(el); return b.width > 0 && b.bottom > 0 && b.top < innerHeight && cs.visibility !== 'hidden' && +cs.opacity > 0.1; };
      const texts = [...document.querySelectorAll('h1,h2,h3,p,a,span,div')].filter((el) => seen(el) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2));
      const head = [...document.querySelectorAll('h1')].find(seen) || texts.sort((a, b) => parseFloat(getComputedStyle(b).fontSize) - parseFloat(getComputedStyle(a).fontSize))[0];
      // the text's own width, not its block's
      const range = document.createRange(); if (head) range.selectNodeContents(head);
      const over = [...document.querySelectorAll('body *')].filter((el) => { const cs = getComputedStyle(el), b = el.getBoundingClientRect(); return (cs.position === 'fixed' || el.matches('dialog[open],[role=dialog],[aria-modal=true]')) && seen(el) && b.width * b.height > 0.08 * innerWidth * innerHeight && (el.innerText || '').trim(); });
      const imgs = [...document.images].filter(seen);
      return {
        headline: head && { text: head.innerText.replace(/\s+/g, ' ').slice(0, 90), box: box(range) },
        covering: over.map((el) => ({ selector: el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.classList[0] ? '.' + el.classList[0] : ''), box: box(el), text: (el.innerText || '').replace(/\s+/g, ' ').slice(0, 60) })),
        brokenImages: imgs.filter((i) => !i.complete || !i.naturalWidth).length, widerThanScreen: document.documentElement.scrollWidth > innerWidth,
      };
    });
    mkdirSync(dirname(resolve(out)), { recursive: true });
    await page.screenshot({ path: out, type: 'png' });
    const [x, y, w, h] = info.headline?.box || [];
    const sharp = info.headline && [x / SCREEN.w, (x + w) / SCREEN.w, (SCREEN.chrome + y + h / 2) / SCREEN.h].map((v) => +v.toFixed(4));
    writeFileSync(out + '.json', JSON.stringify({ url, domain: new URL(url).hostname.replace(/^www\./, ''), dark, sharp }, null, 1));
    console.log(`${out}  ${SCREEN.w * 2} × ${(SCREEN.h - SCREEN.chrome) * 2}  ${dark ? 'dark' : 'light'}`);
    console.log(info.headline ? `headline: "${info.headline.text}" at ${info.headline.box.join(',')}` : 'No headline found: pass --focus to photo.');
    for (const c of info.covering) console.log(`Covers part of the page: ${c.selector} at ${c.box.join(',')} "${c.text}". If it is a banner or a pop-up, capture again with --hide "${c.selector}".`);
    if (info.brokenImages) console.log(`${info.brokenImages} pictures did not load.`);
    if (info.widerThanScreen) console.log('The page is wider than the screen: its right side is cut off.');
  } finally { await browser.close(); }
}

const FINISH = { exposure: 0.97, knee: 0.9, vignette: 0.3, warmth: 0.1, grain: 0.04, fringe: 0.0008, lift: 0.006, toe: 0.18 };
// yaw: camera left (−) or right of the screen; pitch: above or below it, 'level' keeps the lid's sides parallel;
// distH: distance in screen heights; fov: vertical; tilt: how far the lid leans back; N: aperture.
const SHOTS = {
  'straight-on': { yaw: -16, pitch: 'level', distH: 1.6, fov: 36, tilt: 6, N: 2.8, aim: [0.455, 0.40] },
  'low-close-up': { yaw: -34, pitch: -17, distH: 1.3, fov: 40, tilt: 14, N: 2.8, aim: [0.5, 0.333] },
};
const TYPES = { '.js': 'text/javascript', '.png': 'image/png', '.hdr': 'application/octet-stream' };
const PAGE = '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#000}</style><script type="importmap">{"imports":{"three":"/assets/three.module.js"}}</script><script type="module" src="/scene.js"></script>';

async function photo() {
  const name = flag('shot', 'straight-on'), shot = SHOTS[name], [W, H] = pair(flag('size', '3000x2000'), 'x');
  const focus = flag('focus'), aim = flag('aim'), dist = flag('distance'), N = flag('f'), [cap, out] = rest;
  if (!cap || !out || !shot) usage();
  if (!existsSync(cap)) throw new Error(`${cap}: no such capture.`);
  for (const f of Object.keys(FILES)) if (!existsSync(join(ASSETS, f))) throw new Error(`${join(ASSETS, f)} is missing: run "node shoot.mjs setup" first.`);
  const side = existsSync(cap + '.json') ? JSON.parse(readFileSync(cap + '.json', 'utf8')) : {};
  const sharp = side.sharp || [0.3, 0.7, 0.33];
  const cfg = {
    // a frame wider than 3:2 keeps the same width of view and loses height, so the same quiet wall stays behind the screen
    W, H, backdropU: 0.785, room: 0.85, glare: 0.12, sun: 1.5, finish: FINISH, ...shot, sharp,
    fov: W / H > 1.5 ? 2 * Math.atan(Math.tan(shot.fov * Math.PI / 360) * 1.5 * H / W) * 180 / Math.PI : shot.fov,
    focus: focus ? pair(focus) : [(sharp[0] + sharp[1]) / 2, sharp[2]],
    ...(aim && { aim: pair(aim) }), ...(dist && { distH: +dist }), ...(N && { N: +N }),
  };
  const clock = new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).replace(/,/g, '').replace(/ (\d+:)/, '  $1');

  // software WebGL, so the picture is the same on every machine; every file comes from disk, nothing from the network
  const browser = await launch(['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']);
  try {
    const page = await browser.newPage();
    const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
    await page.route('**/*', (route) => {
      const path = new URL(route.request().url()).pathname;
      if (path === '/') return route.fulfill({ contentType: 'text/html', body: PAGE });
      const file = path === '/capture.png' ? cap : path.startsWith('/assets/') ? join(ASSETS, path.slice(8)) : join(HERE, path);
      if (!/^\/(capture\.png|scene\.js|screen\.js|assets\/[\w.]+)$/.test(path) || !existsSync(file)) return route.fulfill({ status: 404, body: '' });
      route.fulfill({ contentType: TYPES[extname(file)], body: readFileSync(file) });
    });
    await page.addInitScript((o) => { window.screenOptions = o; }, { domain: side.domain || '', dark: !!side.dark, clock });
    await page.goto('http://mockup.local/');
    await page.waitForFunction('window.sceneReady === true', null, { timeout: 60000 }).catch(() => { throw new Error(errors[0] || 'The scene did not load.'); });
    const { url, stats } = await page.evaluate((c) => window.renderShot(c), cfg);
    mkdirSync(dirname(resolve(out)), { recursive: true });
    writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));

    const xs = stats.screen.map((p) => p[0]), left = Math.max(0, Math.min(xs[0], xs[3])), right = Math.min(W, Math.max(xs[1], xs[2]));
    const fill = (right - left) / W, soft = Math.max(stats.blurPx.sharpLeft, stats.blurPx.sharpRight);
    console.log(`${out}  ${W} × ${H}  ${name}  f/${cfg.N}  ${stats.focalMm.toFixed(0)} mm  ${stats.seconds.toFixed(1)} s`);
    console.log(`screen fills ${(fill * 100).toFixed(0)}% of the width; room blur ${(stats.blurPx.room / H * 100).toFixed(1)}% of the height; headline ends blurred by ${soft.toFixed(0)} px`);
    if (stats.captureFit.drawH < stats.captureFit.availH - 1) console.log('The capture is shorter than the screen: an empty band shows under it.');
    if (fill < 0.9) console.log('The screen fills under 90% of the width: lower --distance or move --aim.');
    if (Math.min(...stats.lidBottom.map((p) => p[1])) < H) console.log('The hinge and base show at the bottom, and the base is plain: move --aim up or lower --distance.');
    if (soft > 0.008 * W) console.log(`The ends of the headline are soft: raise --f (now ${cfg.N}) or move --focus.`);
  } finally { await browser.close(); }
}

const run = { setup, capture, photo }[cmd];
if (!run) usage();
try { await run(); } catch (e) { console.error(String(e.message || e)); process.exit(1); }
