"use client";
import { useEffect, useState } from "react";
import SearchShowcase from "./SearchShowcase";

// Service-page visuals. Concept animations show *how* the work is done and
// carry no business names, URLs or metrics. AEO and GEO reuse the ST Revolution
// search showcase (illustration mode, clearly labelled).

function useCycle(durations, paused) {
  const [phase, setPhase] = useState(durations.length - 1); // final state on server
  const [reduced, setReduced] = useState(false);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);
    if (!r) { setPhase(0); setStarted(true); }
  }, []);
  useEffect(() => {
    if (!started || reduced || paused) return;
    const t = setTimeout(() => setPhase((p) => (p + 1) % durations.length), durations[phase]);
    return () => clearTimeout(t);
  }, [phase, started, reduced, paused]); // eslint-disable-line react-hooks/exhaustive-deps
  return { phase, reduced };
}

function Shell({ head, summary, render }) {
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  return (
    <figure
      className="hv"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHold(true); }}
      onPointerLeave={() => setHold(false)}
    >
      <div className="hv-head">
        <span>{head}</span>
        <button type="button" className="hv-btn" onClick={() => setPaused((v) => !v)} aria-pressed={paused} aria-label={paused ? "Resume animation" : "Pause animation"}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="hv-card" role="img" aria-label={summary}>{render(paused || hold)}</div>
    </figure>
  );
}

function ChecklistBody({ top, items, foot, paused }) {
  const durations = [...items.map(() => 900), 2600];
  const { phase } = useCycle(durations, paused);
  const last = durations.length - 1;
  return (
    <>
      <div className="hv-top" aria-hidden="true"><span className="hv-engine">{top[0]}</span><span className="hv-step">{top[1]}</span></div>
      <ul className="cl" aria-hidden="true">
        {items.map((it, k) => {
          const on = k < phase || phase === last;
          return (
            <li key={it.t} className={on ? "done" : k === phase ? "active" : ""}>
              <span className="cl-check">{on ? "✓" : ""}</span>
              <span className="cl-t"><b>{it.t}</b><small>{it.d}</small></span>
            </li>
          );
        })}
      </ul>
      <div className={`sv-foot ${phase === last ? "on" : ""}`} aria-hidden="true"><span>{foot}</span></div>
    </>
  );
}
function Checklist(props) {
  return <Shell head={props.head} summary={props.summary} render={(p) => <ChecklistBody {...props} paused={p} />} />;
}

// International: one site, the right version per market (path patterns only).
const markets = [
  { code: "US", q: "website development agency", path: "/en-us/", lang: "en" },
  { code: "UK", q: "web design agency", path: "/en-gb/", lang: "en" },
  { code: "AE", q: "شركة تصميم مواقع", path: "/ar-ae/", lang: "ar", rtl: true },
  { code: "DE", q: "Webdesign Agentur", path: "/de-de/", lang: "de" },
];
function MarketsBody({ paused }) {
  const { phase } = useCycle([700, 1000, 1000, 1000, 1000, 2600], paused);
  const live = Math.min(4, phase);
  return (
    <>
      <div className="hv-top" aria-hidden="true"><span className="hv-engine">One site · four markets</span><span className="hv-step">hreflang</span></div>
      <div className="sv-markets" aria-hidden="true">
        {markets.map((m, k) => (
          <div key={m.code} className={`sv-mk ${k < live || phase === 5 ? "on" : ""} ${k === live - 1 && phase < 5 ? "active" : ""}`}>
            <span className="sv-code">{m.code}</span>
            <span className="sv-mk-body">
              <span className="sv-mk-q" dir={m.rtl ? "rtl" : "ltr"} lang={m.lang}>{m.q}</span>
              <span className="sv-mk-url">serves the <b>{m.path}</b> version</span>
            </span>
            <span className="sv-ok">✓</span>
          </div>
        ))}
      </div>
      <div className={`sv-foot ${phase === 5 ? "on" : ""}`} aria-hidden="true"><span>Each market sees the page written for it.</span></div>
    </>
  );
}

// Consulting: tasks sorted by impact into a roadmap.
const tasks = [
  { t: "Fix indexing on service pages", v: 92 },
  { t: "Rebuild location page template", v: 78 },
  { t: "Answer top buyer questions", v: 85 },
  { t: "Earn local authority links", v: 64 },
  { t: "Refresh older blog posts", v: 41 },
];
const sorted = [...tasks].sort((a, b) => b.v - a.v);
function RoadmapBody({ paused }) {
  const { phase } = useCycle([1200, 1300, 700, 700, 700, 2600], paused);
  const isSorted = phase >= 1;
  const ticks = phase === 5 ? 5 : Math.max(0, phase - 1);
  return (
    <>
      <div className="hv-top" aria-hidden="true"><span className="hv-engine">Ranked by impact</span><span className="hv-step">90-day plan</span></div>
      <div className="sv-tasks" style={{ height: tasks.length * 44 }} aria-hidden="true">
        {tasks.map((t) => {
          const pos = isSorted ? sorted.indexOf(t) : tasks.indexOf(t);
          const done = isSorted && pos < ticks;
          return (
            <div key={t.t} className={`sv-task ${done ? "done" : ""}`} style={{ transform: `translateY(${pos * 44}px)` }}>
              <span className="sv-check">{done ? "✓" : ""}</span>
              <span className="sv-task-t">{t.t}</span>
              <span className="sv-impact"><i style={{ width: isSorted ? `${t.v}%` : "0%" }} /></span>
            </div>
          );
        })}
      </div>
      <div className={`sv-foot ${phase === 5 ? "on" : ""}`} aria-hidden="true"><span>Highest-impact work ships first.</span></div>
    </>
  );
}

const visuals = {
  "local-seo": () => (
    <Checklist
      head="Concept · how I approach local SEO"
      summary="Concept animation: a local SEO checklist covering Google Business Profile, location pages, consistent listings, reviews and local links."
      top={["Local groundwork", "Checklist"]}
      items={[
        { t: "Google Business Profile", d: "Categories, services, photos, updates" },
        { t: "Location & service-area pages", d: "One clear page per place you serve" },
        { t: "Consistent listings", d: "Name, address and phone match everywhere" },
        { t: "Review requests", d: "A simple routine after every job" },
        { t: "Local links & mentions", d: "Partners, press and community" },
      ]}
      foot="The signals that help nearby buyers find you."
    />
  ),
  "international-seo": () => (
    <Shell head="Concept · international structure" summary="Concept animation: four markets, each search served the matching language and country version of one website." render={(p) => <MarketsBody paused={p} />} />
  ),
  "seo-audit": () => (
    <Checklist
      head="Concept · what the audit covers"
      summary="Concept animation: an audit reviewing technical health, content, authority, schema and AI visibility, ending in a prioritised plan."
      top={["Site review", "Audit"]}
      items={[
        { t: "Technical health", d: "Crawling, indexing, speed" },
        { t: "Content & E-E-A-T", d: "Clarity, depth and trust" },
        { t: "Authority", d: "Links and brand mentions" },
        { t: "Schema & entities", d: "How machines understand you" },
        { t: "AI visibility", d: "How assistants describe you" },
      ]}
      foot="Delivered as one plan, ranked by impact."
    />
  ),
  "answer-engine-optimization": ({ caseStudies }) => <SearchShowcase ids={["aio", "aimode"]} compact caseStudies={caseStudies} label="AEO example: my ranking projects in Google AI answers" />,
  "generative-engine-optimization": ({ caseStudies }) => <SearchShowcase ids={["chatgpt", "gemini", "perplexity"]} compact caseStudies={caseStudies} label="GEO example: my ranking projects in AI assistants" />,
  "seo-consulting": () => (
    <Shell head="Concept · example roadmap" summary="Concept animation: SEO tasks re-ordered by impact into a 90-day roadmap." render={(p) => <RoadmapBody paused={p} />} />
  ),
  "fractional-seo-strategist": () => (
    <Checklist
      head="Concept · a month with me"
      summary="Concept animation: a monthly cycle of planning, team guidance, shipping work, AI visibility checks and a leads and revenue review."
      top={["Monthly rhythm", "Ongoing"]}
      items={[
        { t: "Plan the month", d: "Priorities set from the roadmap" },
        { t: "Guide your team", d: "Briefs for writers and developers" },
        { t: "Ship the work", d: "Technical, content and authority" },
        { t: "Check AI visibility", d: "How assistants mention you" },
        { t: "Review leads & revenue", d: "Then sharpen the plan" },
      ]}
      foot="Senior direction, every month."
    />
  ),
};

export default function ServiceVisual({ slug, caseStudies = [] }) {
  const V = visuals[slug];
  return V ? <V caseStudies={caseStudies} /> : null;
}
