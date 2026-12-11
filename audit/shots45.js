// Read only: pictures of the changed screens in the local preview, desktop and an emulated phone, light and dark.
const { chromium, devices } = require('playwright'); const fs = require('fs');
const BASE = process.argv[2], OUT = process.argv[3]; fs.mkdirSync(OUT, { recursive: true });
const shots = [['decision', '/?view=budget-intelligence&bi=decision'], ['overview', '/?view=budget-intelligence'], ['case-302', '/?view=budget-intelligence&case=302'],
  ['case-171', '/?view=budget-intelligence&case=171'], ['case-82', '/?view=budget-intelligence&case=82'], ['revenue', '/?view=budget-intelligence&bi=revenue'],
  ['simulator', '/?view=budget-intelligence&bi=simulator'], ['checks', '/?view=budget-intelligence&bi=checks'], ['city-budget', '/?view=budget']];
(async () => {
  const b = await chromium.launch(); const log = [];
  for (const [kind, opts] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['phone-emulated', devices['iPhone 13']]]) {
    for (const theme of ['light', 'dark']) {
      const ctx = await b.newContext({ ...opts, colorScheme: theme }); const p = await ctx.newPage(); const errs = [];
      p.on('pageerror', e => errs.push(String(e.message || e).slice(0, 200)));
      for (const [name, url] of shots) {
        if (theme === 'dark' && !['decision', 'case-302', 'city-budget'].includes(name)) continue;
        await p.goto(BASE + url, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(name === 'city-budget' ? 6000 : 3500);
        if (name === 'city-budget') { const c = await p.$('#bud-plan-card'); if (c) await c.scrollIntoViewIfNeeded(); await p.waitForTimeout(800); }
        if (name === 'checks') await p.evaluate(() => document.querySelectorAll('.bi-check').forEach(d => { d.open = true; }));
        const wide = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
        await p.screenshot({ path: `${OUT}/${kind}-${theme}-${name}.jpg`, type: 'jpeg', quality: 70, fullPage: true });
        if (name === 'city-budget') { const c = await p.$('#bud-plan-card'); if (c) await c.screenshot({ path: `${OUT}/${kind}-${theme}-city-budget-card.jpg`, type: 'jpeg', quality: 75 }); }
        const txt = await p.evaluate(() => (document.querySelector('#bi-main') || document.querySelector('#bud-plan-card') || document.body).innerText.slice(0, 4000));
        if (kind === 'desktop' && theme === 'light') fs.writeFileSync(`${OUT}/${name}.txt`, txt);
        log.push({ kind, theme, name, sidewaysScroll: wide });
      }
      log.push({ kind, theme, scriptErrors: errs }); await ctx.close();
    }
  }
  fs.writeFileSync(`${OUT}/log.json`, JSON.stringify(log, null, 1)); console.log(JSON.stringify(log)); await b.close();
})();
