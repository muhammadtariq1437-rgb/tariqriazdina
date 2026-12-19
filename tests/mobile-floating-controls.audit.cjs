// Mobile audit: do the floating WhatsApp button and the quick-links bar hide
// content or keyboard focus? Every route at 360, 390 and 412px:
//  1. focus: each link/button/field/scrollable region is placed at the bottom
//     edge and focused (as a Tab press would); counts how many end up under a
//     floating control (fully hidden, top edge hidden, or partly covered);
//  2. end of page: anything still covered once scrolled to the bottom;
//  3. ten scroll positions, reading down and after scrolling back up.
// Run against a local build that shows the draft guides (BLOG_PREVIEW=1):
//   node tests/mobile-floating-controls.audit.cjs http://localhost:3100 after [out-dir]
// Writes occl-<label>.json and screenshots to out-dir (default ./test-results).
const { chromium } = require('playwright');
const fs = require('fs');
const base = process.argv[2] || 'http://localhost:3100';
const label = process.argv[3] || 'run';
const outDir = process.argv[4] || 'test-results';
fs.mkdirSync(outDir + '/shots', { recursive: true });
const routes = ['/', '/services', '/services/seo', '/services/local-seo', '/services/seo-audit', '/services/aeo', '/services/geo', '/about', '/contact', '/privacy-policy', '/results', '/results/st-revolution', '/results/mindworx-hypnosis', '/results/mazzamuto-construction', '/blog', '/blog/google-business-profile-optimization-checklist', '/blog/generative-engine-optimization', '/blog/answer-engine-optimization'];
const widths = [360, 390, 412];
const SEL = 'main a[href], main button, main input, main select, main textarea, main summary, main [tabindex="0"], footer a[href], footer button';
(async () => {
  const b = await chromium.launch();
  const out = []; const sum = { focusHidden: 0, endHidden: 0, scrollSamples: 0, scrollInteractiveHidden: 0, scrollTextHidden: 0, floatArea: [] };
  for (const w of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: 780 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    // dismiss cookie card so it doesn't confound (choice: reject)
    await ctx.addInitScript(() => { try { localStorage.setItem('trd-consent', JSON.stringify({ v: 1, choice: 'denied', ts: Date.now() })); } catch {} });
    const page = await ctx.newPage();
    for (const r of routes) {
      const resp = await page.goto(base + r, { waitUntil: 'networkidle' });
      if (!resp || resp.status() !== 200) { out.push({ w, r, status: resp && resp.status() }); continue; }
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(300);
      // helper in page: rects of visible floats
      await page.evaluate(() => {
        window.__floats = () => [...document.querySelectorAll('.wa-float, .sticky-cta.show')].map((e) => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return null; const r = e.getBoundingClientRect(); if (r.top >= innerHeight || r.bottom <= 0) return null; return { cls: e.className, l: r.left, t: r.top, r: r.right, b: r.bottom }; }).filter(Boolean);
        window.__cover = (el) => { const r = el.getBoundingClientRect(); const t = Math.max(r.top, 0), b = Math.min(r.bottom, innerHeight), l = Math.max(r.left, 0), rr = Math.min(r.right, innerWidth); if (b - t < 1 || rr - l < 1) return { pts: 0, cov: 0, topCov: false };
          let pts = 0, cov = 0; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = l + (rr - l) * (i + 0.5) / 5, y = t + (b - t) * (j + 0.5) / 3; const top = document.elementFromPoint(x, y); pts++; if (top && !el.contains(top) && top.closest('.wa-float, .sticky-cta')) cov++; }
          const tl = document.elementFromPoint(l + 4, t + 4); return { pts, cov, topCov: !!(tl && !el.contains(tl) && tl.closest('.wa-float, .sticky-cta')) }; };
        window.__hit = (el, fl) => { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return null; for (const f of fl) { const ix = Math.min(r.right, f.r) - Math.max(r.left, f.l); const iy = Math.min(r.bottom, f.b) - Math.max(r.top, f.t); if (ix > 2 && iy > 2) { // check actual topmost element at intersection centre
              const cx = (Math.max(r.left, f.l) + Math.min(r.right, f.r)) / 2, cy = (Math.max(r.top, f.t) + Math.min(r.bottom, f.b)) / 2; const top = document.elementFromPoint(cx, cy); if (top && !el.contains(top) && top.closest('.wa-float, .sticky-cta')) return f.cls.split(' ')[0]; } } return null; };
      });
      // 1) keyboard focus: tab through every focusable; after the browser scrolls it into view, is it under a float?
      const focus = await page.evaluate(async (SEL) => {
        const els = [...document.querySelectorAll(SEL)].filter((e) => e.offsetParent && !e.closest('[aria-hidden="true"], .hp'));
        const bad = [];
        for (const el of els) {
          window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - innerHeight + 4)); // place it at the very bottom edge, like tabbing down the page
          await new Promise((r) => requestAnimationFrame(() => r()));
          el.focus(); // browser scrolls focused element into view ("if needed")
          await new Promise((r) => setTimeout(r, 30));
          let h = window.__hit(el, window.__floats());
          if (h) { await new Promise((r) => setTimeout(r, 450)); h = window.__hit(el, window.__floats()); } // let the bar finish its transition
          const c = window.__cover(el);
          if (h) bad.push({ el: (el.tagName + ' ' + (el.textContent || el.getAttribute('aria-label') || el.name || '').trim().replace(/\s+/g, ' ').slice(0, 40)), by: h, full: c.pts > 0 && c.cov === c.pts, topEdge: c.topCov, covered: `${c.cov}/${c.pts}` });
        }
        document.activeElement && document.activeElement.blur();
        return { n: els.length, bad };
      }, SEL);
      // 2) end of page: scroll to bottom, anything interactive or text in footer/main hidden?
      const end = await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 500));
        const fl = window.__floats();
        const els = [...document.querySelectorAll('main a[href], main button, main p, main li, footer a[href], footer button, footer p, footer li')].filter((e) => e.offsetParent);
        return els.map((e) => ({ e, h: window.__hit(e, fl) })).filter((x) => x.h).map((x) => x.e.tagName + ' ' + (x.e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) + ' <' + x.h);
      });
      // 3) scroll samples: % of positions where an interactive / text element is covered
      const samp = await page.evaluate(async () => {
        const H = document.body.scrollHeight - innerHeight; const res = []; let area = 0;
        for (let i = 1; i <= 10; i++) { window.scrollTo(0, Math.round(H * i / 10)); await new Promise((r) => setTimeout(r, 480));
          const fl = window.__floats(); area = Math.max(area, fl.reduce((a, f) => a + (f.r - f.l) * (f.b - f.t), 0));
          const inter = [...document.querySelectorAll('main a[href], main button, main input, main select, main textarea, main summary, footer a[href], footer button')].filter((e) => e.offsetParent && window.__hit(e, fl)).length;
          const text = [...document.querySelectorAll('main p, main li, main h2, main h3, main td, footer p, footer li')].filter((e) => e.offsetParent && window.__hit(e, fl)).length;
          window.scrollBy(0, -120); await new Promise((r) => setTimeout(r, 480));
          const fl2 = window.__floats();
          const inter2 = [...document.querySelectorAll('main a[href], main button, main input, main select, main textarea, main summary, footer a[href], footer button')].filter((e) => e.offsetParent && window.__hit(e, fl2)).length;
          const text2 = [...document.querySelectorAll('main p, main li, main h2, main h3, main td, footer p, footer li')].filter((e) => e.offsetParent && window.__hit(e, fl2)).length;
          res.push({ i, inter, text, floats: fl.map((f) => f.cls.split(' ')[0] + '@' + Math.round(f.t)), upInter: inter2, upText: text2, upFloats: fl2.map((f) => f.cls.split(' ')[0] + '@' + Math.round(f.t)) }); }
        return { res, area };
      });
      const rec = { w, r, focusN: focus.n, focusHidden: focus.bad, endHidden: end, samples: samp.res, floatArea: Math.round(samp.area) };
      out.push(rec);
      sum.focusHidden += focus.bad.length; sum.endHidden += end.length;
      samp.res.forEach((s) => { sum.scrollSamples++; if (s.inter) sum.scrollInteractiveHidden++; if (s.text) sum.scrollTextHidden++; if (s.upInter) sum.upInteractiveHidden = (sum.upInteractiveHidden || 0) + 1; if (s.upText) sum.upTextHidden = (sum.upTextHidden || 0) + 1; });
      focus.bad.forEach((x) => { if (x.full) sum.focusFullyHidden = (sum.focusFullyHidden || 0) + 1; if (x.topEdge) sum.focusTopEdgeHidden = (sum.focusTopEdgeHidden || 0) + 1; });
      sum.floatArea.push(samp.area);
      // screenshots at 390 for key routes: mid scroll + end
      if (w === 390 && /^\/(|contact|services\/seo|blog\/answer-engine-optimization|blog\/google-business-profile-optimization-checklist)$/.test(r)) {
        const nm = (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_'));
        for (const frac of [0.35, 0.7]) { await page.evaluate((f) => window.scrollTo(0, Math.round((document.body.scrollHeight - innerHeight) * f)), frac); await page.waitForTimeout(600); await page.screenshot({ path: `${outDir}/shots/${label}-${nm}-${Math.round(frac * 100)}.png` }); }
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(600);
        await page.screenshot({ path: `${outDir}/shots/${label}-${nm}-end.png` });
      }
    }
    await ctx.close();
  }
  sum.floatAreaMax = Math.round(Math.max(...sum.floatArea)); sum.floatAreaMin = Math.round(Math.min(...sum.floatArea)); delete sum.floatArea;
  fs.writeFileSync(`${outDir}/occl-${label}.json`, JSON.stringify({ sum, out }, null, 1));
  console.log(JSON.stringify(sum));
  const f = out.filter((o) => (o.focusHidden && o.focusHidden.length) || (o.endHidden && o.endHidden.length));
  f.slice(0, 40).forEach((o) => console.log(o.w, o.r, 'focus:', JSON.stringify(o.focusHidden.slice(0, 4)), 'end:', JSON.stringify(o.endHidden.slice(0, 3))));
  await b.close();
})();
