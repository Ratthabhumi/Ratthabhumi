// The README's engineering notes: node tools/notes.js <Portfolio folder> assets/notes
// One blue frame for every project picture, wide and phone size. The system map is tools/system_map.py.
// Needs Playwright, and in the Portfolio folder: npm ci && npm i --no-save @fontsource/jetbrains-mono
// The chart is tools/deeptraffic-week.json, the real test forecasts.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const [site, target] = process.argv.slice(2, 4).map((p) => path.resolve(p));
const root = path.join(__dirname, '..');
const b64 = (file) => fs.readFileSync(file).toString('base64');
const mono = (weight) => b64(path.join(site, `node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${weight}-normal.woff2`));
const picture = (name) => `data:image/webp;base64,${b64(path.join(root, 'assets', name))}`;

const css = `
@font-face { font-family: Mono; font-weight: 400; src: url(data:font/woff2;base64,${mono(400)}) }
@font-face { font-family: Mono; font-weight: 700; src: url(data:font/woff2;base64,${mono(700)}) }
* { box-sizing: border-box; margin: 0 }
body { width: 880px; font: 400 13px/20px Mono; font-variant-ligatures: none; color: #e4eaff }
body.small { width: 400px }
figure { background: #0b1538; display: flow-root }
figcaption { height: 48px; padding: 0 20px; background: #1f3fe0; font-size: 14px; line-height: 48px; color: #c6d3ff; white-space: pre }
figcaption b { color: #fff; font-size: 15px }
.small figcaption { padding: 0 16px }
figure img { display: block; width: 100% }
svg { display: block } svg text { font-family: Mono; fill: #9db0ea; font-size: 13px }
.flow { display: flex; padding: 28px 20px 18px }
.node { flex: 1; min-height: 84px; padding: 13px 12px; border: 1px solid #3f5fff; background: #14235a; font-size: 12.5px; line-height: 19px; color: #9db0ea }
.node b { display: block; color: #fff } .gate { background: #1f3fe0; color: #fff }
.flow i { align-self: center; width: 24px; text-align: center; font-style: normal; color: #8fa8ff }
.log { margin: 0 20px 24px; border-top: 1px dashed #8fa8ff; padding-top: 10px; color: #8fa8ff }
.small .flow { display: block; padding: 18px 14px 12px } .small .node { min-height: 0; font-size: 14px; line-height: 20px; padding: 10px 14px }
.small .flow i { display: block; width: auto; line-height: 20px } .small .log { margin: 0 14px 16px }`;

function chart(small) {
  const hours = JSON.parse(fs.readFileSync(path.join(__dirname, 'deeptraffic-week.json'))).hours;
  const [w, h, left, top, bottom] = small ? [400, 270, 52, 62, 32] : [880, 300, 64, 52, 36];
  const right = small ? 14 : 20;
  const step = (w - left - right) / 168;
  const x = (n) => left + n * step;
  const y = (v) => h - bottom - (v / 7000) * (h - top - bottom);
  const start = Date.parse(`${hours[0][0]}:00Z`);
  const data = hours.map(([time, low, high, seen]) => ({ n: (Date.parse(`${time}:00Z`) - start) / 36e5, low, high, seen }));
  const bands = data.filter((d) => d.low !== null).map((d) => `<rect x="${x(d.n)}" y="${y(d.high)}" width="${step + 0.3}" height="${y(d.low) - y(d.high)}"/>`).join('');
  let pen = 'M';
  const line = data.map((d) => { if (d.seen === null) { pen = 'M'; return ''; } const p = `${pen}${x(d.n + 0.5)} ${y(d.seen)}`; pen = 'L'; return p; }).join('');
  const scored = data.filter((d) => d.seen !== null && d.low !== null);
  const missed = scored.filter((d) => d.seen < d.low || d.seen > d.high);
  const ticks = [0, 2000, 4000, 6000].map((v) => `<path d="M${left} ${y(v)}H${w - right}" stroke="#1d2f6d"/><text x="${left - 8}" y="${y(v) + 4}" text-anchor="end">${v.toLocaleString('en')}</text>`).join('');
  const days = [...Array(7).keys()].map((d) => `<text x="${x(d * 24 + 12)}" y="${h - 12}" text-anchor="middle">${25 + d}${small ? '' : ' Dec'}</text>`).join('');
  const key = small
    ? `<rect x="14" y="16" width="14" height="12" fill="#3f5fff"/><text x="34" y="27">90% range</text><path d="M126 22h16" stroke="#fff" stroke-width="2"/><text x="148" y="27">counted</text><circle cx="226" cy="22" r="4" fill="#ff6a4d"/><text x="236" y="27">${missed.length} of ${scored.length} missed</text>`
    : `<text x="20" y="31">Vehicles per hour</text><rect x="196" y="20" width="16" height="12" fill="#3f5fff"/><text x="220" y="31">90% forecast range</text><path d="M392 26h18" stroke="#fff" stroke-width="2"/><text x="418" y="31">counted</text><circle cx="504" cy="26" r="4.5" fill="#ff6a4d"/><text x="516" y="31">outside the range, ${missed.length} of ${scored.length} hours</text>`;
  return `<svg width="${w}" height="${h}">${key}${ticks}<g fill="#3f5fff">${bands}</g><path d="${line}" fill="none" stroke="#fff" stroke-width="1.5"/>${missed.map((d) => `<circle cx="${x(d.n + 0.5)}" cy="${y(d.seen)}" r="${small ? 2.6 : 3.4}" fill="#ff6a4d"/>`).join('')}${days}</svg>`;
}

function flow() {
  const nodes = [['ChatGPT', 'asks for a job'], ['Control plane', 'checks the project'], ['My approval', 'typed here, or a grant', 'gate'], ['Sandbox', 'reaches one project'], ['Control plane', 'checks what changed'], ['ChatGPT', 'gets the result']];
  return (small) => `<div class="flow">${nodes.map(([a, b, c = '']) => `<div class="node ${c}"><b>${a}</b>${b}</div>`).join(`<i>${small ? 'v' : '&gt;'}</i>`)}</div><p class="log">audit log: every step is recorded</p>`;
}

const plates = {
  'ocr-center': ['OCR_Center', 'review screen', (small) => (small
    ? `<div style="height:384px;overflow:hidden"><img style="width:776px;margin:0 0 0 -378px" src="${picture('ocr-center.webp')}"></div>`
    : `<img src="${picture('ocr-center.webp')}">`)],
  eims: ['EIMS', 'log analyzer', () => `<img src="${picture('eims.webp')}">`],
  deeptraffic: ['DeepTraffic', '25 to 31 Dec 2017', chart],
  'chat-hand': ['Chat_HAND', 'one job', flow()],
};

(async () => {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'notes-'));
  fs.mkdirSync(target, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 880, height: 900 }, deviceScaleFactor: 2 });
  for (const small of [false, true]) {
    for (const [name, [title, what, body]] of Object.entries(plates)) {
      await page.setContent(`<style>${css}</style><body class="${small ? 'small' : ''}"><figure><figcaption><b>${title}</b>  ${what}</figcaption>${body(small)}</figure>`);
      await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
      const over = await page.evaluate(() => [...document.querySelectorAll('.node,figcaption')].filter((e) => e.scrollWidth > e.clientWidth + 1).length);
      if (over) throw new Error(`${name}: text does not fit`);
      await page.locator('figure').screenshot({ path: path.join(work, `${name}${small ? '-small' : ''}.png`) });
    }
  }
  await browser.close();
  execFileSync('python3', [path.join(__dirname, 'pack.py'), work, target]);
})();
