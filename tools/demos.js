// Project demos: node tools/demos.js <Portfolio folder> <png folder> assets/demos [ocr|deeptraffic|bitlocker]
// ocr          needs a fresh local OCR_Center at :8000 and its samples folder in OCR_SAMPLES. It uploads a file.
// deeptraffic  needs the DeepTraffic web folder served at :8123.
// bitlocker    replays tools/terminal/bitlocker-e2e.txt, the saved output of Tests/BitLocker-C-Audit.E2E.Tests.ps1.
// Also needs Playwright, ffmpeg and gifsicle. The mouse pointer is drawn on top; everything else is the real app.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const [site, work, target] = process.argv.slice(2, 5).map((p) => path.resolve(p));
const only = process.argv[5];

async function recorder(browser, name, viewport) {
  const dir = path.join(work, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2, locale: 'en-GB' });
  const frames = [];
  let at = { x: viewport.width * 0.6, y: viewport.height * 0.7 };
  let clip;
  const pointer = () => page.evaluate(({ x, y }) => {
    let el = document.getElementById('demo-pointer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'demo-pointer';
      el.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 2v18l5-5 3 7 3-1-3-7h7z" fill="#080d16" stroke="#fff" stroke-width="1.5"/></svg>';
      el.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;line-height:0';
      document.body.append(el);
    }
    el.style.left = `${x - 4}px`;
    el.style.top = `${y - 2}px`;
  }, at);
  const api = {
    page,
    clip: (box) => { clip = box; },
    shot: async (seconds, scene) => {
      if (at) await pointer();
      const file = path.join(dir, `${String(frames.length).padStart(3, '0')}.png`);
      await page.screenshot({ path: file, clip, caret: 'initial' });
      frames.push({ file, seconds, scene });
    },
    noPointer: () => { at = null; },
    move: async (locator, scene, dx = 0.5) => {
      const box = await locator.boundingBox();
      const to = { x: box.x + box.width * dx, y: box.y + box.height * 0.55 };
      const from = at;
      for (let n = 1; n <= 6; n += 1) {
        const t = n / 6;
        const ease = t * t * (3 - 2 * t);
        at = { x: from.x + (to.x - from.x) * ease, y: from.y + (to.y - from.y) * ease };
        await page.mouse.move(at.x, at.y);
        await api.shot(0.06, scene);
      }
    },
    save: (width, colors) => {
      fs.writeFileSync(path.join(dir, 'frames.json'), JSON.stringify(frames));
      const list = path.join(dir, 'list.txt');
      fs.writeFileSync(list, frames.map((f) => `file '${f.file}'`).join('\n'));
      const palette = path.join(dir, 'palette.png');
      const input = ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list];
      execFileSync('ffmpeg', [...input, '-vf', `scale=${width}:-1:flags=lanczos,palettegen=max_colors=${colors}:reserve_transparent=0`, palette]);
      const gifs = frames.flatMap((f) => {
        const gif = f.file.replace('.png', '.gif');
        execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f.file, '-i', palette, '-lavfi', `scale=${width}:-1:flags=lanczos[s];[s][1:v]paletteuse=dither=none`, gif]);
        return [`-d${Math.round(f.seconds * 100)}`, gif];
      });
      execFileSync('gifsicle', ['-O3', '--loopcount=forever', ...gifs, '-o', path.join(target, `${name}.gif`)]);
      console.log(name, frames.length, 'frames', frames.reduce((s, f) => s + f.seconds, 0).toFixed(1), 's');
    },
  };
  return api;
}

const demos = {
  async ocr(browser) {
    const r = await recorder(browser, 'ocr-center', { width: 960, height: 600 });
    const { page } = r;
    await page.goto('http://127.0.0.1:8000/#/upload');
    await page.locator('#file').waitFor({ state: 'attached' });
    await page.waitForTimeout(600);
    await r.shot(1.4, 'upload');
    await page.setInputFiles('#file', path.join(process.env.OCR_SAMPLES, 'invoice_lowres.jpg'));
    const review = page.getByRole('link', { name: 'Review' }).last();
    for (let n = 0; n < 200 && !(await review.isVisible()); n += 1) {
      await r.shot(0.15, 'read');
      await page.waitForTimeout(60);
    }
    await r.shot(1.2, 'read');
    await r.move(review, 'read');
    await review.click();
    await page.locator('textarea').first().waitFor();
    await page.waitForTimeout(1200);
    await r.shot(2.6, 'scores');
    const at = await page.evaluate(() => [...document.querySelectorAll('textarea')].findIndex((t) => t.value.includes('55,640.00')));
    const line = page.locator('textarea').nth(at);
    await line.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(300);
    await r.shot(0.5, 'scores');
    await r.move(line, 'compare', 0.3);
    await line.click();
    await page.waitForTimeout(500);
    await r.shot(3.2, 'compare');
    const read = await line.inputValue();
    const wrong = read.match(/\(([^)]*)\)/)[1];
    const start = read.indexOf(wrong);
    await line.evaluate((el, [a, b]) => el.setSelectionRange(a, b), [start, start + wrong.length]);
    await r.shot(0.7, 'correct');
    for (const letter of 'Total') {
      await page.keyboard.type(letter);
      await r.shot(0.14, 'correct');
    }
    await page.waitForTimeout(300);
    await r.shot(2.2, 'correct');
    const save = page.getByRole('button', { name: 'Save as checked' });
    await r.move(save, 'save');
    await save.click();
    await page.waitForTimeout(1200);
    await r.shot(4, 'save');
    r.save(1440, 64);
  },

  async deeptraffic(browser) {
    const r = await recorder(browser, 'deeptraffic', { width: 1100, height: 1300 });
    const { page } = r;
    await page.goto('http://127.0.0.1:8123/#/forecast');
    await page.locator('.bench').waitFor();
    await page.waitForTimeout(2000);
    const hour = page.locator('#hour');
    const setHour = async (value) => {
      await hour.evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }, String(value));
      await page.waitForTimeout(250);
    };
    r.noPointer();
    const bench = await page.locator('.bench').boundingBox();
    r.clip({ x: bench.x, y: bench.y, width: bench.width, height: bench.height });
    for (let h = 5; h <= 17; h += 1) {
      await setHour(h);
      await r.shot(h === 17 ? 3 : 0.7, 'forecast');
    }
    await page.getByRole('button', { name: 'Reveal the real count' }).click();
    await page.waitForTimeout(500);
    await r.shot(5, 'reveal');
    r.save(1440, 64);
  },

  async bitlocker(browser) {
    const r = await recorder(browser, 'bitlocker-check', { width: 880, height: 480 });
    r.noPointer();
    const font = (weight) => fs.readFileSync(path.join(site, `node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${weight}-normal.woff2`)).toString('base64');
    const lines = fs.readFileSync(path.join(__dirname, 'terminal/bitlocker-e2e.txt'), 'utf8').trimEnd().split('\n');
    await r.page.setContent(`<style>
      @font-face { font-family: Mono; src: url(data:font/woff2;base64,${font(400)}) }
      * { margin: 0; box-sizing: border-box }
      body { background: #080d16; color: #dce3ff; font: 13.5px/20px Mono, monospace; font-variant-ligatures: none }
      #out { position: absolute; left: 24px; right: 24px; bottom: 60px; white-space: pre }
      p { position: absolute; bottom: 0; width: 100%; height: 44px; padding: 0 24px; background: #2447e8; color: #fff; font: 14px/44px Mono, monospace }
      i { font-style: normal; color: #5cd69a } b { color: #fff; font-weight: 400 }
      </style><div id="out"></div><p>Simulated manage-bde. No real drive is encrypted here.</p>`);
    await r.page.evaluate(() => document.fonts.ready);
    const all = ['$ pwsh Tests/BitLocker-C-Audit.E2E.Tests.ps1', ...lines];
    const stops = [19];
    while (stops.at(-1) < all.length) stops.push(Math.min(stops.at(-1) + 6, all.length));
    for (const n of stops) {
      await r.page.evaluate((shown) => {
        const safe = shown.join('\n').replace(/&/g, '&amp;').replace(/</g, '&lt;');
        document.getElementById('out').innerHTML = safe.replace(/\[PASS\]|^\$/gm, '<i>$&</i>').replace(/^(--- .*|.*ACTION REQUIRED.*| (?:RUNNING|E2E TEST|Total).*)$/gm, '<b>$1</b>');
      }, all.slice(Math.max(0, n - 21), n));
      await r.shot(n === all.length ? 5 : 1.1, 'run');
    }
    r.save(1320, 32);
  },
};

(async () => {
  const browser = await chromium.launch();
  for (const [name, run] of Object.entries(demos)) if (!only || only === name) await run(browser);
  await browser.close();
})();
