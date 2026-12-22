// Builds the blog's downloadable checklists and worksheets into public/downloads.
// Usage: node scripts/build-blog-downloads.mjs
// Needs Playwright with Chromium installed (used only to print the PDFs).
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
import { gbpChecklist, gbpTrackingColumns, aeoChecklist, geoColumns, geoSteps } from "../lib/blog-checklists.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const out = new URL("../public/downloads/", import.meta.url);
mkdirSync(out, { recursive: true });

const SITE = "tariqriazdina.com";
const CHECKED = "December 18, 2026";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const csvCell = (s) => (/[",\n]/.test(s) ? `"${String(s).replace(/"/g, '""')}"` : String(s));
const csv = (rows) => "\ufeff" + rows.map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";

const css = `
  @page { size: Letter; margin: 14mm 14mm 16mm; }
  * { box-sizing: border-box; }
  body { font-family: Inter, "Helvetica Neue", Arial, sans-serif; color: #1d3041; font-size: 10.5pt; line-height: 1.45; margin: 0; }
  .k { font-family: ui-monospace, Menlo, monospace; font-size: 8pt; letter-spacing: .1em; text-transform: uppercase; color: #5756a6; margin: 0 0 4px; }
  h1 { font-size: 17pt; line-height: 1.2; margin: 0 0 4px; letter-spacing: -.01em; }
  .sub { color: #48596b; margin: 0 0 12px; }
  h2 { font-size: 11.5pt; margin: 14px 0 6px; padding-bottom: 3px; border-bottom: 2px solid #5756a6; }
  ul.cb { list-style: none; padding: 0; margin: 0; }
  ul.cb li { display: flex; gap: 8px; margin: 0 0 5px; break-inside: avoid; }
  ul.cb li::before { content: ""; flex: 0 0 11px; height: 11px; border: 1.3px solid #1d3041; border-radius: 2px; margin-top: 2px; }
  ol { margin: 0 0 8px; padding-left: 18px; } ol li { margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 9.5pt; }
  th, td { border: 1px solid #b9c0c8; padding: 6px 7px; text-align: left; vertical-align: top; }
  th { background: #f1f0fe; font-weight: 600; }
  td { height: 26px; }
  .foot { margin-top: 14px; font-size: 8.5pt; color: #5e6e7e; border-top: 1px solid #d5dae0; padding-top: 6px; }
  .pb { break-before: page; }
`;

const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body>${body}</body></html>`;
const checklistHtml = (groups) => groups.map(([t, items]) => `<h2>${esc(t)}</h2><ul class="cb">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("");
const foot = (url) => `<p class="foot">Tariq Riaz Dina · ${SITE}${url} · Rules checked against the cited Google help pages on ${CHECKED}. Platform features change; recheck before relying on a detail.</p>`;

async function pdf(browser, file, html, landscape = false) {
  const pg = await browser.newPage();
  await pg.setContent(html, { waitUntil: "load" });
  await pg.pdf({ path: new URL(file, out).pathname, format: "Letter", landscape, printBackground: true, preferCSSPageSize: !landscape });
  await pg.close();
}

const browser = await chromium.launch();

// 1. Google Business Profile checklist (PDF) + tracking sheet (CSV)
await pdf(browser, "google-business-profile-checklist.pdf", page("Google Business Profile checklist", `
  <p class="k">Printable checklist</p>
  <h1>Google Business Profile optimization checklist</h1>
  <p class="sub">Profile name: ____________________________ &nbsp; Audit date: ______________ &nbsp; Checked by: ______________</p>
  ${checklistHtml(gbpChecklist)}
  <h2 class="pb">Dated baseline: calls, clicks and directions</h2>
  <p class="sub">From Performance on your Business Profile. Fill in before the first change, then again after 8 to 12 weeks using the same length of date range.</p>
  <table><thead><tr><th>Metric</th><th>Before: date range</th><th>Before: value</th><th>After: date range</th><th>After: value</th></tr></thead>
  <tbody>${["Calls", "Website clicks", "Directions", "Profile views"].map((m) => `<tr><th>${m}</th><td></td><td></td><td></td><td></td></tr>`).join("")}</tbody></table>
  <h2>Change log</h2>
  <table><thead><tr><th style="width:16%">Date</th><th>What changed</th><th style="width:30%">Notes (season, ads, holidays, competitors)</th></tr></thead>
  <tbody>${"<tr><td></td><td></td><td></td></tr>".repeat(8)}</tbody></table>
  ${foot("/blog/google-business-profile-optimization-checklist")}
`));
writeFileSync(new URL("google-business-profile-tracking-sheet.csv", out), csv([
  gbpTrackingColumns,
  ["YYYY-MM-DD", "Baseline", "", "YYYY-MM-DD to YYYY-MM-DD", "", "", "", "", ""],
  ...Array.from({ length: 10 }, () => gbpTrackingColumns.map(() => "")),
]));

// 2. AI citation worksheet (CSV + PDF)
writeFileSync(new URL("ai-citation-worksheet.csv", out), csv([
  geoColumns,
  ...[1, 2, 3].flatMap((run) => ["ChatGPT", "Gemini", "Perplexity"].map((tool) => geoColumns.map((c) => (c === "Run" ? String(run) : c === "Tool" ? tool : ""))) ),
]));
await pdf(browser, "ai-citation-worksheet.pdf", page("AI citation worksheet", `
  <p class="k">Reproducible worksheet</p>
  <h1>AI citation worksheet: one question, three tools</h1>
  <p class="sub">Use one row per citation. An answer with four sources gets four rows. Results describe one tool on one day; they do not show how a tool ranks sources.</p>
  <h2>Settings for this test</h2>
  <table><tbody>
    <tr><th style="width:28%">Exact question</th><td></td></tr>
    <tr><th>Location tested from</th><td></td></tr>
    <tr><th>Signed in? Which accounts?</th><td></td></tr>
    <tr><th>Date range of runs</th><td></td></tr>
  </tbody></table>
  <h2>Steps</h2>
  <ol>${geoSteps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
  <h2>Mention or citation?</h2>
  <p>A <b>mention</b> names a business in the answer. A <b>citation</b> is a link shown with the answer, which may point to someone else’s site. Record them separately, then check whether each cited page supports the sentence it sits beside.</p>
  <h2 class="pb">Results</h2>
  <table><thead><tr><th>Run</th><th>Date, time, zone</th><th>Tool and mode</th><th>Web search?</th><th>Businesses mentioned</th><th>Cited URL</th><th>Claim it sits beside</th><th>Supports it?</th></tr></thead>
  <tbody>${[1, 2, 3].flatMap((r) => ["ChatGPT", "Gemini", "Perplexity"].map((t) => `<tr><td>${r}</td><td></td><td>${t}</td><td></td><td></td><td></td><td></td><td></td></tr>`)).join("")}${"<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>".repeat(6)}</tbody></table>
  <p class="foot">Tariq Riaz Dina · ${SITE}/blog/generative-engine-optimization · Platform behavior checked against OpenAI, Google and Perplexity documentation on ${CHECKED}.</p>
`), true);

// 3. Answer editing checklist (PDF)
await pdf(browser, "answer-editing-checklist.pdf", page("Answer editing checklist", `
  <p class="k">Editing checklist</p>
  <h1>Answer editing checklist</h1>
  <p class="sub">Page: ____________________________ &nbsp; Question: ____________________________ &nbsp; Date: ______________</p>
  ${checklistHtml(aeoChecklist)}
  <h2>Reader check (three people)</h2>
  <table><thead><tr><th style="width:18%">Reader</th><th>What they said the answer means</th><th style="width:30%">What they would do next</th></tr></thead>
  <tbody>${"<tr><td></td><td></td><td></td></tr>".repeat(3)}</tbody></table>
  <p class="foot">Tariq Riaz Dina · ${SITE}/blog/answer-engine-optimization · Structured data and featured snippet details checked against Google Search Central on ${CHECKED}.</p>
`));

await browser.close();
console.log("Downloads written to public/downloads");
