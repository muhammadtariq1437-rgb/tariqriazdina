import Image from "next/image";
import { site } from "@/lib/site";

// Static, on-brand illustrations used between the animated sections so each
// page mixes formats. Each is one image to assistive tech (role="img").

const Tick = () => (
  <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.3l2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** International SEO: one site, a folder per market, hreflang tying them together. */
export function MarketMap() {
  const rows = [
    ["United States", "/en-us/", "English"],
    ["United Kingdom", "/en-gb/", "English"],
    ["United Arab Emirates", "/ar-ae/", "Arabic"],
    ["Germany", "/de-de/", "German"],
  ];
  return (
    <figure className="ill ill-market" role="img" aria-label="A website structured with one folder per market, each linked by hreflang so every country sees its own page.">
      <div className="ill-bar"><span className="dots" aria-hidden="true"><i /><i /><i /></span>yourwebsite.com</div>
      <ul className="mk-rows">
        {rows.map(([c, p, l]) => (
          <li key={p}><span className="mk-c">{c}</span><code>{p}</code><span className="mk-l">{l}</span></li>
        ))}
      </ul>
      <pre className="mk-code" aria-hidden="true">{`<link rel="alternate" hreflang="en-us" href="…/en-us/" />
<link rel="alternate" hreflang="en-gb" href="…/en-gb/" />
<link rel="alternate" hreflang="ar-ae" href="…/ar-ae/" />
<link rel="alternate" hreflang="x-default" href="…/" />`}</pre>
    </figure>
  );
}

/** SEO audit: findings grouped by priority. */
export function AuditReport() {
  const rows = [
    ["Crawling & indexing", "Fix first", "p1", 92],
    ["Page speed & Core Web Vitals", "High impact", "p2", 74],
    ["Content & E-E-A-T", "High impact", "p2", 66],
    ["Schema & entities", "Quick win", "p3", 48],
    ["AI visibility", "Quick win", "p3", 40],
  ];
  return (
    <figure className="ill ill-audit" role="img" aria-label="An audit report that groups findings into fix first, high impact and quick wins.">
      <div className="au-head">
        <span className="au-t">SEO &amp; AI visibility audit</span>
        <span className="au-s">Action plan</span>
      </div>
      <ul className="au-rows">
        {rows.map(([n, tag, cls, w]) => (
          <li key={n}>
            <span className="au-n">{n}</span>
            <span className={`au-tag ${cls}`}>{tag}</span>
            <span className="au-bar" aria-hidden="true"><i style={{ width: `${w}%` }} /></span>
          </li>
        ))}
      </ul>
      <p className="au-foot"><Tick /> Every recommendation ranked by impact on leads</p>
    </figure>
  );
}

/** GEO: the sources AI assistants read before they describe a brand. */
export function EntityGraph() {
  const nodes = [
    [80, 52, "Your website"], [300, 40, "Reviews"], [400, 112, "Industry press"],
    [392, 252, "Directories"], [92, 262, "Social profiles"], [40, 160, "Q&A forums"],
  ];
  return (
    <figure className="ill ill-graph" role="img" aria-label="A brand at the centre, connected to its website, reviews, press, directories, social profiles and forums. AI assistants read these sources before recommending a business.">
      <svg viewBox="0 0 520 310" width="100%" aria-hidden="true">
        {nodes.map(([x, y]) => <line key={`${x}-${y}`} x1="260" y1="155" x2={x + 52} y2={y + 14} stroke="#B9B8F5" strokeWidth="1.5" strokeDasharray="4 5" />)}
        <circle cx="260" cy="155" r="62" fill="#5756A6" />
        <circle cx="260" cy="155" r="78" fill="none" stroke="#5756A6" strokeOpacity="0.25" />
        <text x="260" y="150" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600">Your brand</text>
        <text x="260" y="170" textAnchor="middle" fill="#E3E2FF" fontSize="11.5">one clear entity</text>
        {nodes.map(([x, y, t]) => (
          <g key={t}>
            <rect x={x} y={y} width="104" height="30" rx="15" fill="#fff" stroke="#D6D5F3" />
            <text x={x + 52} y={y + 19.5} textAnchor="middle" fill="#1D3041" fontSize="11.5" fontWeight="500">{t}</text>
          </g>
        ))}
      </svg>
      <div className="gr-out"><span>Read by</span><b>ChatGPT</b><b>Gemini</b><b>Perplexity</b><b>AI Overviews</b></div>
    </figure>
  );
}

/** SEO consulting: a 90-day roadmap ordered by impact. */
export function Roadmap() {
  const rows = [
    ["Technical fixes", 0, 34, "r1"],
    ["Service page rewrites", 18, 40, "r2"],
    ["Answer-first content", 38, 40, "r2"],
    ["Authority & PR", 52, 48, "r3"],
    ["Reporting & review", 0, 100, "r4"],
  ];
  return (
    <figure className="ill ill-road ill-road-orig" role="img" aria-label="A 90-day roadmap: technical fixes first, then service pages and answer content, then authority work, with reporting throughout.">
      <div className="rd-head"><span>90-day roadmap</span><span className="rd-m"><i>Month 1</i><i>Month 2</i><i>Month 3</i></span></div>
      <ul className="rd-rows">
        {rows.map(([n, s, w, c]) => (
          <li key={n}><span className="rd-n">{n}</span><span className="rd-track" aria-hidden="true"><i className={c} style={{ left: `${s}%`, width: `${Math.min(w, 100 - s)}%` }} /></span></li>
        ))}
      </ul>
    </figure>
  );
}

/** Fractional strategist: Tariq, with this month's rhythm. */
export function PhotoMonthly() {
  return (
    <figure className="ill-photo">
      <Image src={site.photo} alt={`Photo of ${site.name}, fractional SEO strategist`} width={786} height={1085} sizes="(max-width: 900px) 90vw, 460px" />
      <figcaption className="ph-card">
        <b>This month with me</b>
        <ul>
          <li><Tick /> Priorities set with your team</li>
          <li><Tick /> Pages and fixes shipped</li>
          <li><Tick /> AI visibility checked</li>
          <li><Tick /> Leads and revenue reviewed</li>
        </ul>
      </figcaption>
    </figure>
  );
}

/** AEO: the parts of an AI Overview, annotated. */
export function AioAnatomy() {
  return (
    <figure className="ill ill-anat" role="img" aria-label="The parts of a Google AI Overview: the direct answer, the cited source links and the follow-up questions. AEO aims to make your page the cited source.">
      <div className="an-q"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" strokeLinecap="round" /></svg> What should I ask before hiring a contractor?</div>
      <div className="an-box">
        <span className="an-h">AI Overview</span>
        <div className="an-row"><span className="an-pin">1</span><div><b>Direct answer</b><span className="an-lines" aria-hidden="true"><i /><i /><i style={{ width: "60%" }} /></span></div></div>
        <div className="an-row an-you"><span className="an-pin">2</span><div><b>Cited sources</b><span className="an-src">yourwebsite.com · The page that answered best</span></div></div>
        <div className="an-row"><span className="an-pin">3</span><div><b>Follow-up questions</b><span className="an-chips" aria-hidden="true"><i>Cost?</i><i>Timeline?</i><i>Permits?</i></span></div></div>
      </div>
    </figure>
  );
}

/** AEO: FAQ structured data, as Google reads it. */
export function SchemaCard() {
  return (
    <figure className="ill ill-code" role="img" aria-label="An example of FAQ structured data in JSON-LD, which labels each question and its answer for search engines.">
      <div className="ill-bar dark"><span className="dots" aria-hidden="true"><i /><i /><i /></span>faq-schema.json</div>
      <pre aria-hidden="true"><code>{`{
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "How long does a remodel take?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Most kitchen remodels take…"
    }
  }]
}`}</code></pre>
    </figure>
  );
}

/** AEO hero: the questions buyers actually type. */
export function QuestionCloud() {
  const qs = ["How much does it cost?", "Who is the best near me?", "Is it worth it?", "How long does it take?", "What should I ask before hiring?", "Which option is right for me?", "Can I do it online?"];
  return (
    <ul className="qcloud" aria-label="Questions buyers ask">
      {qs.map((q, k) => <li key={q} style={{ "--k": k }}>{q}</li>)}
    </ul>
  );
}

/** GEO hero: what a monthly AI visibility report covers. */
export function ReportAnatomy() {
  const rows = [["ChatGPT", 72], ["Gemini", 58], ["Perplexity", 64], ["AI Overviews", 50]];
  return (
    <figure className="ill ill-report" role="img" aria-label="Sample monthly AI visibility report: share of voice by assistant, the sources each assistant cites, and next month's actions.">
      <div className="rp-head"><span className="rp-t">AI visibility report</span><span className="rp-s">Sample · Monthly</span></div>
      <div className="rp-sec">
        <span className="rp-l">Share of voice by assistant</span>
        <ul className="rp-bars">{rows.map(([n, w]) => <li key={n}><span>{n}</span><span className="rp-track" aria-hidden="true"><i style={{ width: `${w}%` }} /></span></li>)}</ul>
      </div>
      <div className="rp-grid">
        <div className="rp-sec"><span className="rp-l">Sources AI cites</span><span className="rp-chips"><i>Your site</i><i>Reviews</i><i>Press</i></span></div>
        <div className="rp-sec"><span className="rp-l">Next month</span><span className="rp-todo"><Tick /> Earn 3 trusted mentions</span><span className="rp-todo"><Tick /> Publish comparison page</span></div>
      </div>
    </figure>
  );
}

/** SEO hero: Tariq with the three-part plan. */
export function PlanPortrait() {
  return (
    <figure className="ill-photo ill-photo-plan">
      <Image src={site.photo} alt={`Photo of ${site.name}, SEO consultant`} width={786} height={1085} priority sizes="(max-width: 900px) 90vw, 420px" />
      <figcaption className="ph-card">
        <b>Your SEO plan</b>
        <ol>
          <li><span>1</span> Fix what holds the site back</li>
          <li><span>2</span> Build pages that rank and convert</li>
          <li><span>3</span> Earn the authority to stay on top</li>
        </ol>
      </figcaption>
    </figure>
  );
}
