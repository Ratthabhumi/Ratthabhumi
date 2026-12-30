// The README's engineering notes: node tools/notes.js <Portfolio folder> assets/notes
// One blue frame for every project picture, wide and phone size, all with one shape. The system map is tools/system_map.py.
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
figure { position: relative; background: #0b1538 }
figure::after { content: ''; position: absolute; inset: 0; border: 2px solid #1f3fe0 }
.body { height: 435px; overflow: hidden } .small .body { height: 384px }
figcaption { height: 48px; padding: 0 24px; background: #1f3fe0; font-size: 14px; line-height: 48px; color: #c6d3ff; white-space: pre }
figcaption b { color: #fff; font-size: 15px }
.small figcaption { padding: 0 20px }
figure img { display: block; width: 100% }
svg { display: block } svg text { font-family: Mono; fill: #9db0ea; font-size: 13px }
.flow { display: grid; grid-template-columns: repeat(3, 1fr); gap: 36px 44px; padding: 40px 24px 0 }
.node { position: relative; height: 122px; padding: 24px 20px; border: 1px solid #3f5fff; background: #14235a; font-size: 15px; line-height: 24px; color: #b4c3f5 }
.node b { display: block; color: #fff; font-size: 16px } .gate { border: 2px solid #fff; color: #fff }
.node svg { position: absolute; overflow: visible }
.log { margin: 32px 24px 0; border-top: 1px dashed #5cd69a; padding-top: 14px; font-size: 15px; color: #5cd69a }
.small .flow { grid-template-columns: 1fr 1fr; gap: 20px 36px; padding: 24px 20px 0 } .small .node { height: 84px; padding: 11px 12px; font-size: 13px; line-height: 19px } .small .node b { font-size: 14px }
.small .log { margin: 18px 20px 0; padding-top: 9px; font-size: 13px }`;

function chart(small) {
  const hours = JSON.parse(fs.readFileSync(path.join(__dirname, 'deeptraffic-week.json'))).hours;
  const [w, h, left, top, bottom] = small ? [400, 384, 56, 66, 40] : [880, 435, 72, 68, 46];
  const right = small ? 20 : 24;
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
  const days = [...Array(7).keys()].map((d) => `<text x="${x(d * 24 + 12)}" y="${h - 18}" text-anchor="middle">${25 + d}${small ? '' : ' Dec'}</text>`).join('');
  const key = small
    ? `<rect x="14" y="16" width="14" height="12" fill="#3f5fff"/><text x="34" y="27">90% range</text><path d="M126 22h16" stroke="#fff" stroke-width="2"/><text x="148" y="27">counted</text><circle cx="226" cy="22" r="4" fill="#ff6a4d"/><text x="236" y="27">${missed.length} of ${scored.length} missed</text>`
    : `<text x="20" y="31">Vehicles per hour</text><rect x="196" y="20" width="16" height="12" fill="#3f5fff"/><text x="220" y="31">90% forecast range</text><path d="M392 26h18" stroke="#fff" stroke-width="2"/><text x="418" y="31">counted</text><circle cx="504" cy="26" r="4.5" fill="#ff6a4d"/><text x="516" y="31">outside the range, ${missed.length} of ${scored.length} hours</text>`;
  return `<svg width="${w}" height="${h}"><g transform="translate(${small ? 6 : 4} 8)">${key}</g>${ticks}<g fill="#3f5fff">${bands}</g><path d="${line}" fill="none" stroke="#fff" stroke-width="1.5"/>${missed.map((d) => `<circle cx="${x(d.n + 0.5)}" cy="${y(d.seen)}" r="${small ? 2.6 : 3.4}" fill="#ff6a4d"/>`).join('')}${days}</svg>`;
}

function flow(small) {
  const nodes = [['ChatGPT', 'asks for a job'], ['Control plane', 'checks the project'], ['My approval', 'typed here, or a grant', 'gate'], ['Sandbox', 'reaches one project'], ['Control plane', 'checks what changed'], ['ChatGPT', 'gets the result']];
  const [across, gapX, gapY] = small ? [2, 36, 20] : [3, 44, 36];
  // Rows read left to right. The last box of a row leads down and back to the first box of the next.
  const link = (n) => {
    if (n === nodes.length - 1) return '';
    const last = n % across === across - 1;
    const [w, h] = small ? [162, 84] : [248, 122];
    const back = -(across - 1) * (w + gapX);
    const d = last
      ? `M${w / 2} ${h}v${gapY / 2}h${back}v${gapY / 2 - 2}m-5 -6l5 6l5 -6`
      : `M${w + 5} ${h / 2}h${gapX - 11}m-6 -5l6 5l-6 5`;
    return `<svg style="left:-1px;top:-1px" width="1" height="1"><path d="${d}" fill="none" stroke="#8fa8ff" stroke-width="1.5"/></svg>`;
  };
  return `<div class="flow">${nodes.map(([a, b, c = ''], n) => `<div class="node ${c}"><b>${a}</b>${b}${link(n)}</div>`).join('')}</div><p class="log">audit log: every step is recorded</p>`;
}

const plates = {
  'ocr-center': ['OCR_Center', 'review screen', (small) => `<img${small ? ' style="width:776px;margin-left:-378px"' : ''} src="${picture('ocr-center.webp')}">`],
  eims: ['EIMS', 'log analyzer', (small) => `<img${small ? ' style="width:790px;margin:-92px 0 0 -322px"' : ''} src="${picture('eims.webp')}">`],
  deeptraffic: ['DeepTraffic', '25 to 31 Dec 2017', chart],
  'chat-hand': ['Chat_HAND', 'one job', flow],
};

(async () => {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'notes-'));
  fs.mkdirSync(target, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 880, height: 900 }, deviceScaleFactor: 2 });
  for (const small of [false, true]) {
    for (const [name, [title, what, body]] of Object.entries(plates)) {
      await page.setContent(`<style>${css}</style><body class="${small ? 'small' : ''}"><figure><figcaption><b>${title}</b>  ${what}</figcaption><div class="body">${body(small)}</div></figure>`);
      await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
      const over = await page.evaluate(() => [...document.querySelectorAll('.node,figcaption')].filter((e) => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()].some((c) => c.right > e.getBoundingClientRect().right + 60); }).length);
      if (over) throw new Error(`${name}: text does not fit`);
      await page.locator('figure').screenshot({ path: path.join(work, `${name}${small ? '-small' : ''}.png`) });
    }
  }
  await browser.close();
  execFileSync('python3', [path.join(__dirname, 'pack.py'), work, target]);
})();
