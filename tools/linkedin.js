// LinkedIn cover and OCR_Center clip: node tools/linkedin.js <Portfolio folder> <png folder used by demos.js> <output folder>
// Run tools/demos.js for ocr first. The clip uses the same recorded screens. No sound.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const [site, work, target] = process.argv.slice(2, 5).map((p) => path.resolve(p));
const font = (file) => fs.readFileSync(path.join(site, file)).toString('base64');
const css = fs.readFileSync(path.join(__dirname, 'linkedin.css'), 'utf8')
  .replace(/url\(([^)]+)\)/g, (_, file) => `url(data:font/woff2;base64,${font(file)})`);

const captions = {
  upload: 'Upload an invoice',
  read: 'OCR reads each line',
  scores: 'Every line gets a score',
  compare: 'This one scored 90, and it’s still wrong',
  correct: 'Fix it next to the original',
  save: 'Saved as checked. The first reading is kept',
};
const headline = '<h1><span>I build systems.</span><span><mark>I prove</mark> they work.</span></h1>';

(async () => {
  const browser = await chromium.launch();
  const cover = await browser.newPage({ viewport: { width: 1584, height: 396 } });
  await cover.setContent(`<style>${css}</style><body class="cover">${headline}<p>Backend systems, document processing and infrastructure</p>`);
  await cover.evaluate(() => document.fonts.ready);
  await cover.screenshot({ path: path.join(target, 'linkedin-cover.png') });

  const dir = path.join(work, 'linkedin');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  const list = [];
  const shot = async (html, seconds) => {
    await page.setContent(`<style>${css}</style><body class="clip">${html}`);
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
    const file = path.join(dir, `${String(list.length).padStart(3, '0')}.png`);
    await page.screenshot({ path: file });
    list.push(`file '${file}'\nduration ${seconds}`);
    return file;
  };
  const card = (big, small) => `<div class="card"><h1>${big}</h1><p>${small}</p></div>`;
  await shot(card('Can you trust what OCR reads?', 'OCR_Center, a document reader for Thai and English'), 2.6);
  for (const { file, seconds, scene } of JSON.parse(fs.readFileSync(path.join(work, 'ocr-center/frames.json')))) {
    const image = fs.readFileSync(file).toString('base64');
    await shot(`<h2>${captions[scene]}</h2><img src="data:image/png;base64,${image}"><p>A local test run with a made-up invoice, read by Tesseract</p>`, seconds);
  }
  const last = await shot(card('<mark>Check</mark> before you trust', 'github.com/Ratthabhumi/OCR_Center'), 3.5);
  const frames = path.join(dir, 'list.txt');
  fs.writeFileSync(frames, `${list.join('\n')}\nfile '${last}'\n`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', frames, '-vf', 'fps=30,format=yuv420p',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', path.join(target, 'linkedin-project-demo.mp4')]);
  await browser.close();
})();
