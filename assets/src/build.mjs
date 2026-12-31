// Draws the README images in the style of aaronburt.co.uk, once for light mode
// and once for dark mode. Edit the text below, then run:
//
//   npm i --no-save playwright && npx playwright install chromium
//   node assets/src/build.mjs path/to/fonts
//
// The fonts folder needs InstrumentSerif-Regular.ttf, InstrumentSerif-Italic.ttf,
// InstrumentSans-Regular.ttf and GeistMono-Regular.ttf, all free on Google Fonts.

import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const fontDir = process.argv[2];
if (!fontDir) throw new Error('Usage: node assets/src/build.mjs path/to/fonts');

const projects = [
  { id: 'shellport', kicker: 'Self-hosted · Web', title: 'Shellport', tags: ['TypeScript', 'SSH', '2FA'],
    text: 'A browser-based SSH client, like PuTTY on a web server. Sign in with GitHub, confirm with an authenticator code, and open a terminal on the hosts an admin has set up.' },
  { id: 'sharedroid', kicker: 'Android · Kotlin', title: 'ShareDroid', tags: ['Kotlin', 'Compose', 'S3'],
    text: 'ShareX-style uploads for Android. Share a file from any app and the link lands on your clipboard. No servers, accounts, analytics or ads.' },
  { id: 'rtsp', kicker: 'Android', title: 'RTSP', tags: ['Android', 'RTSP'],
    text: 'A fast, private Android viewer for your own RTSP cameras, with a camera list, live view and multiview.' },
  { id: 'satellite', kicker: 'Windows · Android', title: 'Satellite', tags: ['MQTT', 'Home Assistant', 'Kotlin'],
    text: 'Turn your devices into Home Assistant sensors and controls over MQTT. A Windows app and a Kotlin Android companion.' },
  { id: 'tether', kicker: 'Windows · Android', title: 'Tether', tags: ['Rust', 'Kotlin', 'E2EE'],
    text: "Your Android phone on your Windows PC. See its notifications and calls, find it when it's lost, and view its screen. End-to-end encrypted, through a relay you host." },
  { id: 'snapline', kicker: 'Windows', title: 'Snapline', tags: ['Rust', 'FFmpeg', 'S3'],
    text: 'A lean tray app for screenshots and screen recordings. Capture, annotate, upload to your own storage and copy the link. No account or telemetry.' },
  { id: 'traefik-manager', kicker: 'Self-hosted · Web', title: 'Traefik Manager', tags: ['Go', 'Traefik', 'Docker'],
    text: 'A web control panel for Traefik. See how requests reach your services, edit routes without touching YAML, and review every change before it applies.' },
];

const communities = [
  { id: 'home-assistant', kicker: 'Python', title: 'Home Assistant', text: 'Open-source home automation that puts local control and privacy first.' },
  { id: 'premid', kicker: 'JavaScript', title: 'PreMiD', text: "Shows what you're doing on the web in your Discord status." },
  { id: 'babblebot', kicker: 'Java', title: 'Babblebot', text: 'A Java-powered utility bot for Discord.' },
];

const headings = {
  'selected-work': 'Selected work',
  'everything-else': 'Everything else',
  'open-source': 'Open source',
  'how-i-work-with-ai': 'How I work with AI',
};

// Colours from the website's stylesheet.
const themes = {
  light: '--bg:#f4f1ea;--paper:#fbf9f4;--ink:#16140f;--muted:#6b665c;--line:#d9d3c6;--accent:#c4440f;--chip:#ebe6da;--sun:#e4521b',
  dark: '--bg:#12110e;--paper:#1a1915;--ink:#efeadf;--muted:#a39c8d;--line:#2e2b25;--accent:#ff7a45;--chip:#24221d;--sun:#ff7a45',
};

const dataUri = async (file, type) => `data:${type};base64,${(await readFile(file)).toString('base64')}`;
const face = async (family, file, style = 'normal') =>
  `@font-face{font-family:"${family}";font-style:${style};src:url(${await dataUri(join(fontDir, file), 'font/ttf')})}`;

const css = [
  await face('Display Serif', 'InstrumentSerif-Regular.ttf'),
  await face('Display Serif', 'InstrumentSerif-Italic.ttf', 'italic'),
  await face('Body Sans', 'InstrumentSans-Regular.ttf'),
  await face('Label Mono', 'GeistMono-Regular.ttf'),
  `*{box-sizing:border-box;margin:0;padding:0}
  body{width:828px;color:var(--ink);font:400 15px/1.5 "Body Sans";-webkit-font-smoothing:antialiased}
  .image{padding:4px;width:828px}
  .hero{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:48px 48px 0}
  h1{font:400 112px/.95 "Display Serif";letter-spacing:-.02em}
  h1 em{color:var(--accent)}
  .sign{display:flex;align-items:center;gap:12px;margin-top:44px;border-top:1px solid var(--line);height:84px;font-size:20px}
  .sign span{color:var(--muted)}
  .sign i{margin-left:auto;width:36px;height:36px;border-radius:50%;background:var(--sun)}
  .heading{width:max-content;padding:0 4px 4px 0}
  h2{font:400 46px/1.1 "Display Serif";letter-spacing:-.01em}
  .card{width:412px}
  .card>div{height:100%;display:flex;flex-direction:column;background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:20px}
  .shot{height:180px;margin-bottom:18px;border:1px solid var(--line);border-radius:12px;background:var(--chip) left top/cover}
  .mono{font:13px/1.6 "Label Mono";letter-spacing:.02em}
  .kicker{color:var(--accent)}
  h3{font:400 34px/1.15 "Display Serif";margin:6px 0 8px}
  p{color:var(--muted)}
  .tags{display:flex;gap:6px;margin-top:auto;padding-top:18px}
  .tags span{background:var(--chip);border-radius:6px;padding:3px 8px;color:var(--muted)}
  .more>div{background:var(--ink);border-color:var(--ink);justify-content:flex-end;padding:28px}
  .more h3{color:var(--bg);font-size:60px;line-height:1;letter-spacing:-.01em;margin:0 0 20px}
  .more .mono{color:var(--bg);opacity:.75;font-size:15px}
  .more i{width:36px;height:36px;border-radius:50%;background:var(--sun);margin-bottom:auto}
  .small{width:272px}
  .small>div{padding:22px}
  .small h3{font-size:30px}`,
].join('\n');

const card = (p) => `<div class="image card" id="${p.id}"><div>
  <div class="shot" style="background-image:url(${p.shot})"></div>
  <span class="mono kicker">${p.kicker}</span><h3>${p.title}</h3><p>${p.text}</p>
  <div class="mono tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div></div></div>`;

const small = (c) => `<div class="image card small" id="${c.id}"><div>
  <span class="mono kicker">${c.kicker}</span><h3>${c.title}</h3><p>${c.text}</p></div></div>`;

for (const p of projects) p.shot = await dataUri(join(here, 'shots', `${p.id}.webp`), 'image/webp');

const body = `
  <div class="image" id="hero"><div class="hero">
    <h1>I build small tools<br>that do <em>one thing</em><br>very well.</h1>
    <div class="sign">Aaron Burt <span>aaronburt.co.uk</span><i></i></div></div></div>
  ${Object.entries(headings).map(([id, text]) => `<div class="image heading" id="${id}"><h2>${text}</h2></div>`).join('')}
  ${projects.map(card).join('')}
  <div class="image card more" id="more"><div><i></i><h3>More on my website.</h3><span class="mono">aaronburt.co.uk ↗</span></div></div>
  ${communities.map(small).join('')}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 828, height: 1200 }, deviceScaleFactor: 2.5 });

for (const [theme, vars] of Object.entries(themes)) {
  const out = join(here, '..', theme);
  await mkdir(out, { recursive: true });
  await page.setContent(`<!doctype html><style>:root{${vars}}${css}</style>${body}`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Make cards in the same group equally tall, so rows line up.
    for (const group of ['.card:not(.small)', '.small']) {
      const cards = [...document.querySelectorAll(group)];
      const height = Math.max(...cards.map((c) => c.offsetHeight));
      for (const c of cards) c.style.height = `${height}px`;
    }
  });
  for (const el of await page.locator('.image').all()) {
    const png = await el.screenshot({ omitBackground: true });
    const webp = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const canvas = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
      canvas.getContext('2d').drawImage(img, 0, 0);
      return canvas.toDataURL('image/webp', 0.92).split(',')[1];
    }, `data:image/png;base64,${png.toString('base64')}`);
    await writeFile(join(out, `${await el.getAttribute('id')}.webp`), Buffer.from(webp, 'base64'));
  }
}
await browser.close();
