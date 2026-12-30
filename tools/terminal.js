// Terminal header: node tools/terminal.js <Portfolio folder> <png folder> assets/animation
// Prints the real files in tools/terminal/. Needs Playwright, ffmpeg and gifsicle, and in the
// Portfolio folder: npm ci && npm i --no-save @fontsource/jetbrains-mono
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const [site, work, target] = process.argv.slice(2).map((p) => path.resolve(p));
const read = (name) => fs.readFileSync(path.join(__dirname, 'terminal', name), 'utf8').trimEnd();
const font = (weight) => fs.readFileSync(path.join(site,
  `node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${weight}-normal.woff2`)).toString('base64');
const commands = ['about', 'next', 'proof'].map((name) => [`cat ${name}.txt`, read(`${name}.txt`)]);

const css = `
@font-face { font-family: Mono; font-weight: 400; src: url(data:font/woff2;base64,${font(400)}) }
@font-face { font-family: Mono; font-weight: 700; src: url(data:font/woff2;base64,${font(700)}) }
* { box-sizing: border-box; margin: 0 }
body { background: #080d16; color: #dce3ff; font: 400 15px/24px Mono; font-variant-ligatures: none }
main { display: grid; grid-template-columns: 372px 1fr; width: 880px; height: 416px; border-top: 4px solid #2447e8 }
#face { background: #10182b; font: 700 6px/6px Mono; font-variant-ligatures: none; padding: 16px 0 0 13px; color: #dce3ff; white-space: pre; overflow: hidden }
#text { padding: 24px 24px 0 28px; white-space: pre-wrap }
b { color: #fff } s { text-decoration: none } i { font-style: normal; color: #5cd69a } u { text-decoration: none; background: #5cd69a; color: #5cd69a }
.small main { display: block; width: 400px; height: 416px } .small #face { display: none }
.small #text { padding: 22px 18px 0; font-size: 14px }
.small b { font-size: 14px }`;

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Dark parts of the photo are blue, light parts are white.
const tones = [[':;', '#3d5bea'], ['-=', '#5f7af2'], ['+*', '#9db0fa'], ['#%', '#dce3ff'], ['@', '#ffffff']];
const paint = (line) => line.replace(/([:;]+)|([-=]+)|([+*]+)|([#%]+)|(@+)/g, (run) => `<s style="color:${tones.find(([set]) => set.includes(run[0]))[1]}">${run}</s>`);
const prompt = '<i>$</i> ';

// Each step is [html, seconds].
function script() {
  const steps = [];
  let done = '';
  steps.push([`${prompt}<u> </u>`, 0.9]);
  for (const [command, output] of commands) {
    for (let n = 2; n <= command.length; n += 2) {
      steps.push([`${done}${prompt}<b>${command.slice(0, n)}</b><u> </u>`, 0.08]);
    }
    steps.push([`${done}${prompt}<b>${command}</b><u> </u>`, 0.25]);
    done += `${prompt}<b>${command}</b>\n`;
    for (const line of output.split('\n')) {
      done += `${escape(line)}\n`;
      steps.push([done, 0.1]);
    }
    done += '\n';
    steps.push([`${done}${prompt}<u> </u>`, 0.9]);
  }
  steps[steps.length - 1][1] = 12;
  return steps;
}

(async () => {
  const browser = await chromium.launch();
  const face = read('portrait.txt').split('\n');
  for (const [name, small] of [['terminal', false], ['terminal-small', true]]) {
    const frames = path.join(work, name);
    fs.rmSync(frames, { recursive: true, force: true });
    fs.mkdirSync(frames, { recursive: true });
    const page = await browser.newPage({ viewport: small ? { width: 400, height: 416 } : { width: 880, height: 416 }, deviceScaleFactor: 2 });
    await page.setContent(`<style>${css}</style><body class="${small ? 'small' : ''}"><main><div id="face"></div><div id="text"></div></main>`);
    await page.evaluate(() => document.fonts.ready);
    const list = [];
    const shot = async (html, rows, seconds) => {
      await page.evaluate(([h, f]) => { text.innerHTML = h; face.innerHTML = f; }, [html, face.slice(0, rows).map(paint).join('\n')]);
      const file = path.join(frames, `${String(list.length).padStart(3, '0')}.png`);
      await page.screenshot({ path: file });
      list.push([file, Math.round(seconds * 100)]);
    };
    if (!small) for (let rows = 6; rows < face.length; rows += 6) await shot(`${prompt}<u> </u>`, rows, 0.08);
    for (const [html, seconds] of script()) await shot(html, face.length, seconds);
    const last = list[list.length - 1][0];
    const palette = path.join(work, `${name}-palette.png`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', last, '-vf', 'palettegen=max_colors=48:reserve_transparent=0', palette]);
    const gifs = list.map(([file]) => {
      const gif = file.replace('.png', '.gif');
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-i', palette, '-lavfi', 'paletteuse=dither=none', gif]);
      return gif;
    });
    execFileSync('gifsicle', ['-O3', '--loopcount=forever', ...gifs.flatMap((gif, n) => [`-d${list[n][1]}`, gif]), '-o', path.join(target, `${name}.gif`)]);
    fs.copyFileSync(last, path.join(work, `${name}.png`));
  }
  await browser.close();
})();
