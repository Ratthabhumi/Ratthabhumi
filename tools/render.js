// Renders the profile images from the Portfolio site's own components, so both share one design.
// In the Portfolio repo: npm ci && npm run build && npx astro preview --port 4399
// Then here, with Playwright installed: node tools/render.js http://localhost:4399/Portfolio/ assets
// Last step: python3 tools/pack.py assets (trims the edges and writes WebP).
const { chromium } = require('playwright');
const base = process.argv[2], out = process.argv[3];
const common = `*{animation:none!important;transition:none!important}
 .site-header,.actions,.go,.feature header>div,details,.hero-text{display:none!important}
 .feature .wrap{padding-block:0!important}.feature{padding-block:2.2rem!important;margin:0!important}
 
 .feature header{display:block!important;margin:0 0 1.4rem!important}`;
(async () => {
  const b = await chromium.launch();
  for (const [name, w] of [['', 1000], ['-small', 400]]) {
    const p = await b.newPage({ viewport: { width: w, height: 560 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await p.goto(base); await p.evaluate(() => document.fonts.ready);
    const small = !!name;
    await p.addStyleTag({ content: common + (small ? `
      .hero .wrap{display:block!important;height:500px}.hero h1{font-size:70px!important;padding-top:24px!important}
      .hero .portrait{position:absolute;right:-1.25rem;bottom:0;height:238px!important;margin:0!important}
      .who{position:absolute;left:0;bottom:22px;width:170px;padding:0!important}` : `
      .wrap{width:calc(100% - 5rem)!important}
      .hero .wrap{display:block!important;min-height:0!important;height:520px;padding:0!important}
      .hero h1{font-size:112px!important;padding-top:34px!important}.hero .portrait{height:500px!important;right:-1.5rem!important}
      .who{padding-top:22px!important}`) });
    await p.evaluate(() => document.querySelectorAll('img').forEach(i => { i.removeAttribute('srcset'); i.loading = 'eager'; }));
    await p.waitForTimeout(1200);
    const shot = (sel, f) => p.locator(sel).first().screenshot({ path: `${out}/${f}${name}.png` });
    // The three working rules, set in the site's own type and colours.
    await p.evaluate(() => {
      const row = (h, t, mark) => `<div class="r"><h3 class="display">${mark ? '<b>' + h + '</b>' : h}</h3><p>${t}</p></div>`;
      const s = document.createElement('section'); s.className = 'tone-sky rules';
      s.innerHTML = '<div class="wrap">' + row('The original stays.', 'The source file, the raw event and the first result stay unchanged, so a mistake can be traced.')
        + row('Weak spots get reported.', 'Each project says what is built, what is tested and what is not checked yet.')
        + row('A person decides.', 'I set the requirements and the architecture, and I accept the work only when the evidence holds.', true) + '</div>';
      document.body.append(s);
      // Drop the closing list so the approval step is the last thing seen.
      const c = document.querySelector('.f-chat-hand');
      c.querySelector('figcaption')?.remove();
    });
    await p.addStyleTag({ content: `.rules{padding-block:2.4rem}.rules .r+.r{margin-top:1.5rem}.rules b{font-weight:inherit;background:var(--red);color:#fff;padding:0 .08em;margin-left:-.08em}`
      + (small ? `.rules h3{font-size:43px}.rules p{margin-top:.6rem;font-size:18px;line-height:1.45}`
        + `.f-ocr-center{padding-bottom:0!important;overflow:hidden}.f-ocr-center img{width:600px!important;max-width:none!important;margin-left:-91px}`
        : `.rules .r{display:grid;grid-template-columns:565px 1fr;gap:2rem;align-items:center}.rules h3{font-size:58px;white-space:nowrap}.rules p{font-size:18px;line-height:1.45}`
        + `.f-ocr-center{padding-bottom:0!important;height:600px;overflow:hidden}.f-ocr-center img{width:1060px!important;max-width:none!important}`) });
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(1500);
    await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
    await shot('.rules', 'how-i-work');
    await shot('.hero', 'header');
    await shot('.f-ocr-center', 'ocr-center'); await shot('.f-deeptraffic', 'deeptraffic'); await shot('.f-chat-hand', 'chat-hand');
    await p.close();
  }
  await b.close();
})();
