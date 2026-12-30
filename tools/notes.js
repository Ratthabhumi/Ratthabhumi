// The README's engineering notes: node tools/notes.js <Portfolio folder> assets/notes
// One console frame for the system map and every project picture, wide and phone size.
// Needs Playwright, and in the Portfolio folder: npm ci && npm i --no-save @fontsource/jetbrains-mono
// The map is tools/system-map.txt. The chart is tools/deeptraffic-week.json, the real test forecasts.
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
body { width: 880px; font: 400 13px/20px Mono; font-variant-ligatures: none; color: #dce3ff }
body.small { width: 400px }
figure { background: #080d16; border: 1px solid #2447e8 }
figcaption { display: flex; justify-content: space-between; height: 40px; padding: 0 20px; background: #111d36; border-bottom: 1px solid #2447e8; font-size: 14px; line-height: 39px; color: #9eacc5 }
figcaption b { color: #fff } .ok { color: #5cd69a } .limit { color: #f58a72 }
.small figcaption { padding: 0 14px; font-size: 13px }
pre { font: inherit; font-size: 13px; padding: 24px 20px; white-space: pre }
.small pre { padding: 18px 14px; font-size: 14px; line-height: 21px }
pre b, pre i { font-style: normal } pre b { color: #fff } pre i { color: #7f98f6 } pre u { text-decoration: none; color: #9eacc5 }
figure img { display: block; width: 100% }
svg { display: block } svg text { font-family: Mono; fill: #9eacc5; font-size: 13px }
.flow { display: flex; padding: 28px 20px 18px }
.node { flex: 1; min-height: 84px; padding: 13px 12px; border: 1px solid #2447e8; background: #111d36; font-size: 12.5px; line-height: 19px; color: #9eacc5 }
.node b { display: block; color: #fff } .gate { background: #2447e8; color: #fff }
.flow i { align-self: center; width: 24px; text-align: center; font-style: normal; color: #7f98f6 }
.log { margin: 0 20px 24px; border-top: 1px dashed #5cd69a; padding-top: 10px; color: #5cd69a }
.small .flow { display: block; padding: 18px 14px 12px } .small .node { min-height: 0; font-size: 14px; line-height: 20px; padding: 10px 14px }
.small .flow i { display: block; width: auto; line-height: 20px } .small .log { margin: 0 14px 16px }`;

const lines = fs.readFileSync(path.join(__dirname, 'system-map.txt'), 'utf8').trimEnd().split('\n').filter(Boolean);
const safe = (s) => s.replace(/&/g, '&amp;').replace(/>/g, '&gt;');
const cells = lines.map((line, n) => (n ? line.trim().replace(/ +/, '->').split(/\s*->\s*/) : line.trim().split(/ {2,}/)));

function map(small) {
  if (small) {
    return `<pre>${cells.slice(1).map(([name, input, process, check, output, proof]) => `<b>${name}</b>
  ${input} <i>-&gt;</i> ${process}
  <i>-&gt;</i> ${check} <i>-&gt;</i> ${output}
  <span class="ok">${proof}</span>`).join('\n\n')}</pre>`;
  }
  const paint = (line, n) => {
    if (!n) return `<u>${line}</u>`;
    const at = line.lastIndexOf('->') + 2;
    const name = line.split(' ')[0];
    return `<b>${name}</b>${safe(line.slice(name.length, at)).replace(/-&gt;/g, '<i>-&gt;</i>')}<span class="ok">${line.slice(at)}</span>`;
  };
  return `<pre>${lines.map(paint).join('\n\n')}</pre>`;
}

function chart(small) {
  const hours = JSON.parse(fs.readFileSync(path.join(__dirname, 'deeptraffic-week.json'))).hours;
  const [w, h, left, top, bottom] = small ? [398, 270, 52, 62, 32] : [878, 300, 64, 52, 36];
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
  const ticks = [0, 2000, 4000, 6000].map((v) => `<path d="M${left} ${y(v)}H${w - right}" stroke="#1f2d50"/><text x="${left - 8}" y="${y(v) + 4}" text-anchor="end">${v.toLocaleString('en')}</text>`).join('');
  const days = [...Array(7).keys()].map((d) => `<text x="${x(d * 24 + 12)}" y="${h - 12}" text-anchor="middle">${25 + d}${small ? '' : ' Dec'}</text>`).join('');
  const key = small
    ? `<rect x="14" y="16" width="14" height="12" fill="#2447e8"/><text x="34" y="27">90% range</text><path d="M126 22h16" stroke="#fff" stroke-width="2"/><text x="148" y="27">counted</text><circle cx="226" cy="22" r="4" fill="#f05a3b"/><text x="236" y="27">${missed.length} of ${scored.length} missed</text>`
    : `<text x="20" y="31">Vehicles per hour</text><rect x="196" y="20" width="16" height="12" fill="#2447e8"/><text x="220" y="31">90% forecast range</text><path d="M392 26h18" stroke="#fff" stroke-width="2"/><text x="418" y="31">counted</text><circle cx="504" cy="26" r="4.5" fill="#f05a3b"/><text x="516" y="31">outside the range, ${missed.length} of ${scored.length} hours</text>`;
  return `<svg width="${w}" height="${h}">${key}${ticks}<g fill="#2447e8">${bands}</g><path d="${line}" fill="none" stroke="#fff" stroke-width="1.5"/>${missed.map((d) => `<circle cx="${x(d.n + 0.5)}" cy="${y(d.seen)}" r="${small ? 2.6 : 3.4}" fill="#f05a3b"/>`).join('')}${days}</svg>`;
}

function flow() {
  const nodes = [['ChatGPT', 'asks for a job'], ['Control plane', 'checks the project'], ['My approval', 'typed here, or a grant', 'gate'], ['Sandbox', 'reaches one project'], ['Control plane', 'checks what changed'], ['ChatGPT', 'gets the result']];
  return (small) => `<div class="flow">${nodes.map(([a, b, c = '']) => `<div class="node ${c}"><b>${a}</b>${b}</div>`).join(`<i>${small ? 'v' : '&gt;'}</i>`)}</div><p class="log">audit log: every step is recorded</p>`;
}

const plates = {
  'system-map': ['System map', 'input to evidence', '', '', map],
  'ocr-center': ['OCR_Center', 'review screen', 'synthetic invoice', 'limit', (small) => (small
    ? `<div style="height:384px;overflow:hidden"><img style="width:776px;margin:0 0 0 -378px" src="${picture('ocr-center.webp')}"></div>`
    : `<img src="${picture('ocr-center.webp')}">`)],
  eims: ['EIMS', 'log analyzer', 'development data', 'limit', () => `<img src="${picture('eims.webp')}">`],
  deeptraffic: ['DeepTraffic', '25 to 31 Dec 2017', 'past data, not live', 'limit', chart],
  'chat-hand': ['Chat_HAND', 'one job', 'private prototype', 'limit', flow()],
};

(async () => {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'notes-'));
  fs.mkdirSync(target, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 880, height: 900 }, deviceScaleFactor: 2 });
  for (const small of [false, true]) {
    for (const [name, [title, what, label, tone, body]] of Object.entries(plates)) {
      await page.setContent(`<style>${css}</style><body class="${small ? 'small' : ''}"><figure><figcaption><span><b>${title}</b>${small && label ? '' : `  ${what}`}</span><span class="${tone}">${label}</span></figcaption>${body(small)}</figure>`);
      await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
      const over = await page.evaluate(() => [...document.querySelectorAll('pre,.node,figcaption')].filter((e) => e.scrollWidth > e.clientWidth + 1).length);
      if (over) throw new Error(`${name}: text does not fit`);
      await page.locator('figure').screenshot({ path: path.join(work, `${name}${small ? '-small' : ''}.png`) });
    }
  }
  await browser.close();
  execFileSync('python3', [path.join(__dirname, 'pack.py'), work, target]);
})();
