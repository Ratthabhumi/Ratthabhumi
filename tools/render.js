// Draws the README images from tools/plates.html with the Portfolio's own fonts, data and photo.
// Needs Playwright here and `npm ci` in a checkout of Ratthabhumi/Portfolio. Then:
//   node tools/render.js ../Portfolio /tmp/plates && python3 tools/pack.py /tmp/plates assets
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [site, out] = process.argv.slice(2);
const read = (f) => fs.readFileSync(path.join(site, f));
const uri = (f, type) => `data:${type};base64,${read(f).toString('base64')}`;
const anuphan = (s) => uri(`node_modules/@fontsource-variable/anuphan/files/anuphan-${s}-wght-normal.woff2`, 'font/woff2');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(__dirname, 'plates.html'));
  await page.addStyleTag({ content: `@font-face{font-family:Archivo;font-weight:800;src:url(${uri('src/assets/fonts/archivo-display.woff2', 'font/woff2')})}`
    + ['latin', 'thai'].map((s) => `@font-face{font-family:Anuphan;font-weight:100 700;src:url(${anuphan(s)});unicode-range:${s === 'thai' ? 'U+0E00-0E7F' : 'U+0000-00FF,U+2000-206F'}}`).join('') });
  await page.evaluate(async ({ img, data }) => {
    document.querySelectorAll('[data-src]').forEach((i) => { i.src = img[i.dataset.src]; });
    await Promise.all([...document.images].map((i) => i.decode()));
    await Promise.all(['800 30px Archivo', '450 15px Anuphan', '650 15px Anuphan'].map((f) => document.fonts.load(f)));
    window.draw(data);
  }, {
    img: { portrait: uri('src/assets/people/portrait.png', 'image/png'), scan: uri('src/assets/projects/ocr-center/invoice-scan.png', 'image/png'), events: uri('src/assets/projects/eims/evidence.png', 'image/png') },
    data: { ocr: JSON.parse(read('src/data/ocr-scan.json')), week: JSON.parse(read('src/data/deeptraffic-week.json')) },
  });
  for (const id of ['header', 'header-small', 'ocr-center', 'deeptraffic', 'chat-hand', 'eims']) await page.locator('#' + id).screenshot({ path: `${out}/${id}.png` });
  // Text that spills out of its plate is a bug, so fail instead of shipping it.
  const spill = await page.evaluate(() => [...document.querySelectorAll('.plate')].filter((p) => p.scrollHeight > p.clientHeight || p.scrollWidth > p.clientWidth).map((p) => p.id));
  await browser.close();
  if (spill.length) { console.error('Text spills out of: ' + spill.join(', ')); process.exit(1); }
})();
