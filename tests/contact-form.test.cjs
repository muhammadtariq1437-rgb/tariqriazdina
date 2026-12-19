// Contact form regression test (mocked; sends nothing).
// Every request to formsubmit.co is intercepted with page.route and answered
// locally, so no inquiry ever reaches FormSubmit or the inbox.
// Checks: success, reset and the contact_form_submit event happen only after
// FormSubmit explicitly confirms (success "true"/true with HTTP 2xx); empty,
// malformed, HTML, non-2xx, "false", network errors and hung requests show the
// error, keep everything typed, re-enable the button and fire no event.
//
// Run against a local build:  npm run build && npx next start -p 3100
//   node tests/contact-form.test.cjs http://localhost:3100
// Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:3100';
const cases = [
  { name: 'confirmed success (string "true")', reply: { status: 200, body: '{"success":"true","message":"The form was submitted successfully."}' }, ok: true },
  { name: 'confirmed success (boolean true)', reply: { status: 200, body: '{"success":true}' }, ok: true },
  { name: 'HTTP 200, empty body', reply: { status: 200, body: '' }, ok: false },
  { name: 'HTTP 200, malformed JSON', reply: { status: 200, body: '{"success":"tr' }, ok: false },
  { name: 'HTTP 200, HTML instead of JSON', reply: { status: 200, body: '<html><body>Hi</body></html>', contentType: 'text/html' }, ok: false },
  { name: 'HTTP 200, JSON without success field', reply: { status: 200, body: '{"message":"ok"}' }, ok: false },
  { name: 'HTTP 200, success "false" (e.g. not activated)', reply: { status: 200, body: '{"success":"false","message":"This form needs Activation."}' }, ok: false },
  { name: 'HTTP 200, JSON null', reply: { status: 200, body: 'null' }, ok: false },
  { name: 'HTTP 500 with success "true" body', reply: { status: 500, body: '{"success":"true"}' }, ok: false },
  { name: 'HTTP 429, empty body', reply: { status: 429, body: '' }, ok: false },
  { name: 'network failure (connection refused)', abort: 'connectionrefused', ok: false },
  { name: 'network failure (internet disconnected)', abort: 'internetdisconnected', ok: false },
  { name: 'Cloudflare 524 (FormSubmit too slow)', reply: { status: 524, body: '<html>A timeout occurred</html>', contentType: 'text/html' }, ok: false, unsure: true },
  { name: 'HTTP 502, empty body', reply: { status: 502, body: '' }, ok: false, unsure: true },
  { name: 'request hangs (no answer): aborted after 110 s', hang: true, ok: false, unsure: true, slow: true },
];
const input = { name: 'Test Visitor', email: 'visitor@example.com', website: 'https://example.com', phone: '+1 555 0100', markets: 'US', message: 'Mocked test message — never sent.' };
(async () => {
  const b = await chromium.launch(); let pass = 0, fail = 0; const log = [];
  const check = (c, cond, msg) => { if (cond) pass++; else { fail++; log.push(`FAIL [${c}] ${msg}`); } };
  for (const c of cases) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => {
      localStorage.setItem('trd-consent', JSON.stringify({ v: 1, choice: 'denied', ts: Date.now() }));
      // Pretend analytics is on so track() fires, and record events locally.
      Object.defineProperty(window, '__trdAnalytics', { get: () => true, set: () => {}, configurable: true });
      window.__events = [];
      const dl = []; const push = dl.push.bind(dl);
      dl.push = (...a) => { a.forEach((x) => { if (x && x[0] === 'event') window.__events.push(x[1]); }); return push(...a); };
      Object.defineProperty(window, 'dataLayer', { get: () => dl, set: () => {}, configurable: true });
    });
    const page = await ctx.newPage();
    let hits = 0; let sentBody = null;
    // Safety net first (Playwright runs the most recently added matching route first).
    await page.route(/formsubmit/, (route) => route.abort());
    await page.route('https://formsubmit.co/**', async (route) => {
      hits++; sentBody = route.request().postData();
      if (c.abort) return route.abort(c.abort);
      if (c.hang) return; // never answer
      return route.fulfill({ status: c.reply.status, contentType: c.reply.contentType || 'application/json', headers: { 'access-control-allow-origin': '*' }, body: c.reply.body });
    });
    await page.goto(base + '/contact', { waitUntil: 'networkidle' });
    const f = page.locator('form.form');
    for (const [k, v] of Object.entries(input)) await f.locator(`[name="${k}"]`).fill(v);
    await f.locator('select[name="service"]').selectOption('GEO (ChatGPT, Perplexity, Gemini)');
    await f.locator('button[type="submit"]').click();
    if (c.slow) { await page.waitForTimeout(16500); check(c.name, /Still sending/.test(await f.innerText()), '"Still sending" note shown after 15 s'); }
    await page.waitForFunction(() => document.querySelector('.form-done') || document.querySelector('.form-err'), null, { timeout: 125000 }).catch(() => {});
    await page.waitForTimeout(200);
    const done = await page.locator('.form-done').count();
    const err = await page.locator('.form-err').count();
    const events = await page.evaluate(() => window.__events.filter((e) => e === 'contact_form_submit').length);
    check(c.name, hits === 1, `expected 1 intercepted request, got ${hits}`);
    if (c.ok) {
      check(c.name, done === 1 && err === 0, 'success message should show');
      check(c.name, events === 1, `contact_form_submit should fire once, fired ${events}`);
      check(c.name, sentBody && !/Mocked test/.test(JSON.stringify(await page.evaluate(() => window.__events))), 'no personal data in events');
    } else {
      check(c.name, done === 0, 'success message must NOT show');
      check(c.name, err === 1, 'error message should show');
      check(c.name, events === 0, `contact_form_submit must NOT fire, fired ${events}`);
      const present = (await f.count()) === 1;
      check(c.name, present, 'form must stay on screen');
      if (present) {
        const vals = {}; for (const k of Object.keys(input)) vals[k] = await f.locator(`[name="${k}"]`).inputValue();
        check(c.name, JSON.stringify(vals) === JSON.stringify(input), 'typed input must be preserved: ' + JSON.stringify(vals));
        check(c.name, (await f.locator('select[name="service"]').inputValue()) === 'GEO (ChatGPT, Perplexity, Gemini)', 'selected service preserved');
        check(c.name, await f.locator('button[type="submit"]').isEnabled(), 'submit button re-enabled for retry');
      } else { check(c.name, false, 'typed input lost (form replaced)'); }
      if (err) { const t = await page.locator('.form-err').innerText(); check(c.name, c.unsure ? /may still arrive/.test(t) : /didn’t send/.test(t), 'error wording matches the case: ' + t.slice(0, 60)); check(c.name, !/Still sending/.test(await f.innerText()), '"Still sending" note gone'); }
      if (err) { const role = await page.locator('.form-err').getAttribute('role'); check(c.name, role === 'alert', 'error announced (role=alert)'); } else check(c.name, false, 'no error announced');
    }
    log.push(`${c.ok ? 'OK ' : 'ERR'} ${c.name}: done=${done} err=${err} event=${events}`);
    await ctx.close();
  }
  // Retry after a failure succeeds and only then resets/tracks.
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { Object.defineProperty(window, '__trdAnalytics', { get: () => true, set: () => {} }); window.__ev = 0; const dl = []; dl.push = (x) => { if (x && x[0] === 'event' && x[1] === 'contact_form_submit') window.__ev++; return 0; }; Object.defineProperty(window, 'dataLayer', { get: () => dl, set: () => {} }); localStorage.setItem('trd-consent', JSON.stringify({ v: 1, choice: 'denied', ts: Date.now() })); });
    const page = await ctx.newPage(); let n = 0;
    await page.route(/formsubmit/, (route) => { n++; return n === 1 ? route.fulfill({ status: 200, body: '', headers: { 'access-control-allow-origin': '*' } }) : route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"success":"true"}' }); });
    await page.goto(base + '/contact', { waitUntil: 'networkidle' });
    const f = page.locator('form.form');
    await f.locator('[name="name"]').fill('Retry Visitor'); await f.locator('[name="email"]').fill('retry@example.com');
    await f.locator('button[type="submit"]').click(); await page.waitForFunction(() => document.querySelector('.form-done') || document.querySelector('.form-err'), null, { timeout: 125000 });
    if (await page.locator('.form-done').count()) { check('retry', false, 'first (empty) reply already treated as success'); log.push('retry: aborted, empty reply shown as success'); await ctx.close(); await b.close(); log.forEach((l) => console.log(l)); console.log(`\nFORM TEST: ${pass} passed, ${fail} failed`); process.exit(1); }
    check('retry', (await page.evaluate(() => window.__ev)) === 0, 'no event after first failure');
    check('retry', (await f.locator('[name="name"]').inputValue()) === 'Retry Visitor', 'name kept after failure');
    await f.locator('button[type="submit"]').click(); await page.locator('.form-done').waitFor({ timeout: 10000 }).catch(() => {});
    check('retry', (await page.locator('.form-done').count()) === 1, 'success after retry');
    check('retry', (await page.evaluate(() => window.__ev)) === 1, 'event fires once after confirmed retry');
    log.push(`retry: requests=${n}`);
    await ctx.close();
  }
  await b.close();
  log.forEach((l) => console.log(l));
  console.log(`\nFORM TEST: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
