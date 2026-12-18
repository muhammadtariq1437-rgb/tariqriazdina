// Builds the blog's featured images from the original vector artwork in scripts/blog-art.
// Usage: node scripts/build-blog-images.mjs
// Output (public/images/blog), per post slug:
//   <slug>.avif / <slug>.webp            1600 × 900  article header and card (16:9)
//   <slug>-800.avif / <slug>-800.webp     800 × 450  smaller responsive size
//   <slug>-social.jpg                     1200 × 630 social preview (Open Graph / X)
// Needs Playwright (Chromium) to render the SVG with the site fonts, and sharp to encode.
import { createRequire } from "node:module";
import { readFileSync, mkdirSync, statSync } from "node:fs";
import { profileChecklist, aiCitations, answerStructure } from "./blog-art/art.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");

const root = new URL("../", import.meta.url);
const out = new URL("public/images/blog/", root);
mkdirSync(out, { recursive: true });
const b64 = (p) => readFileSync(new URL(p, root)).toString("base64");
const inter = b64("scripts/blog-art/fonts/inter-latin.woff2");
const mono = b64("scripts/blog-art/fonts/geist-mono-latin.woff2");
const mark = readFileSync(new URL("public/brand/TRD-Iris.svg", root), "utf8");
const markUri = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;

// Must match lib/blog.js (slug, label, alt).
const posts = [
  { slug: "google-business-profile-optimization-checklist", label: "Profile checklist", art: profileChecklist,
    alt: "A storefront map pin on a simple street map beside a completed checklist." },
  { slug: "generative-engine-optimization", label: "AI citations", art: aiCitations,
    alt: "A source page linked to a numbered citation in an AI answer." },
  { slug: "answer-engine-optimization", label: "Answer structure", art: answerStructure,
    alt: "A reader’s question with a short, highlighted answer directly beneath it." },
];

const html = ({ w, h, artW, markH, labelSize, pad }, p) => `<!doctype html><html><head><style>
  @font-face { font-family: Inter; src: url(data:font/woff2;base64,${inter}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: "Geist Mono"; src: url(data:font/woff2;base64,${mono}) format("woff2"); }
  html, body { margin: 0; width: ${w}px; height: ${h}px; overflow: hidden; background: #fff; }
  .stage { position: relative; width: ${w}px; height: ${h}px;
    background: radial-gradient(ellipse at 85% 0%, #f1f0fe 0%, rgba(241,240,254,0) 55%), #fff; }
  .art { position: absolute; left: 50%; top: 50%; width: ${artW}px; transform: translate(-50%, -50%); }
  .mark { position: absolute; left: ${pad}px; top: ${pad}px; height: ${markH}px; }
  .label { position: absolute; left: ${pad}px; bottom: ${pad}px; font: 400 ${labelSize}px/1 "Geist Mono", monospace;
    letter-spacing: .1em; text-transform: uppercase; color: #5756a6; background: #f1f0fe; padding: ${labelSize * 0.6}px ${labelSize}px; border-radius: 999px; }
</style></head><body><div class="stage">
  <svg class="art" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">${p.art()}</svg>
  <img class="mark" src="${markUri}" alt="">
  <span class="label">${p.label}</span>
</div></body></html>`;

const formats = {
  wide: { w: 1600, h: 900, artW: 1180, markH: 40, labelSize: 24, pad: 56 },
  social: { w: 1200, h: 630, artW: 800, markH: 32, labelSize: 20, pad: 36 },
};

const meta = (p) => ({ IFD0: { ImageDescription: p.alt, Artist: "Tariq Riaz Dina", Copyright: "© 2026 Tariq Riaz Dina. Original illustration for tariqriazdina.com." } });

const browser = await chromium.launch();
const report = [];
for (const p of posts) {
  for (const [kind, f] of Object.entries(formats)) {
    const page = await browser.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 2 });
    await page.setContent(html(f, p), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ type: "png" });
    await page.close();
    const base = sharp(png).resize(f.w, f.h, { kernel: "lanczos3" });
    if (kind === "wide") {
      for (const [suffix, width] of [["", 1600], ["-800", 800]]) {
        const img = () => sharp(png).resize(width, Math.round((width * 9) / 16), { kernel: "lanczos3" }).withExif(meta(p));
        await img().webp({ quality: 84, effort: 6 }).toFile(new URL(`${p.slug}${suffix}.webp`, out).pathname);
        await img().avif({ quality: 60, effort: 6 }).toFile(new URL(`${p.slug}${suffix}.avif`, out).pathname);
        report.push(`${p.slug}${suffix}.webp`, `${p.slug}${suffix}.avif`);
      }
    } else {
      await base.withExif(meta(p)).jpeg({ quality: 86, mozjpeg: true, progressive: true }).toFile(new URL(`${p.slug}-social.jpg`, out).pathname);
      report.push(`${p.slug}-social.jpg`);
    }
  }
}
await browser.close();
for (const f of report) console.log(`${String(Math.round(statSync(new URL(f, out)).size / 1024)).padStart(4)} KB  public/images/blog/${f}`);
