"use client";
import { useEffect, useState } from "react";

// ── Shared loop hook: steps through phases with given durations, then repeats.
function useCycle(durations) {
  const [phase, setPhase] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (reduced) { setPhase(durations.length - 1); return; }
    const t = setTimeout(() => {
      if (phase + 1 >= durations.length) { setPhase(0); setCycle((c) => c + 1); }
      else setPhase(phase + 1);
    }, durations[phase]);
    return () => clearTimeout(t);
  }, [phase, reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  return { phase, cycle, reduced };
}

function useTyped(text, run, speed = 32) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!run) { setOut(""); return; }
    let n = 0;
    const id = setInterval(() => { n++; setOut(text.slice(0, n)); if (n >= text.length) clearInterval(id); }, speed);
    return () => clearInterval(id);
  }, [text, run, speed]);
  return out;
}

export function SearchIcon() {
  return (<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" strokeLinecap="round" /></svg>);
}

function Shell({ head, out, children }) {
  return (
    <div className={`hv sv ${out ? "hv-out" : ""}`}>
      <div className="hv-head">{head}</div>
      <div className="hv-card">{children}</div>
    </div>
  );
}

// 1 ── International SEO: the right page served in each market
const markets = [
  { code: "US", q: "dental implants cost", url: "/en-us/dental-implants" },
  { code: "UK", q: "dental implants price", url: "/en-gb/dental-implants" },
  { code: "AE", q: "زراعة الأسنان دبي", url: "/ar-ae/dental-implants", rtl: true },
  { code: "DE", q: "Zahnimplantate Kosten", url: "/de-de/zahnimplantate" },
];
function Markets() {
  const { phase } = useCycle([700, 1100, 1100, 1100, 1100, 2600, 500]);
  const live = Math.max(0, Math.min(4, phase));
  return (
    <Shell head="Example: one site, four markets" out={phase === 6}>
      <div className="hv-top"><span className="hv-engine">Google · by country</span><span className="hv-step">hreflang</span></div>
      <div className="sv-markets">
        {markets.map((m, k) => (
          <div key={m.code} className={`sv-mk ${k < live ? "on" : ""} ${k === live - 1 && phase < 5 ? "active" : ""}`}>
            <span className="sv-code">{m.code}</span>
            <span className="sv-mk-body">
              <span className="sv-mk-q" dir={m.rtl ? "rtl" : "ltr"}>{m.q}</span>
              <span className="sv-mk-url">yourbrand.com<b>{m.url}</b></span>
            </span>
            <span className="sv-ok">✓</span>
          </div>
        ))}
      </div>
      <div className={`sv-foot ${phase >= 5 ? "on" : ""}`}>
        <strong>{live}/4</strong><span>markets served the right page</span>
      </div>
    </Shell>
  );
}

// 2 ── SEO consulting: tasks sorted by impact into a 90-day roadmap
const tasks = [
  { t: "Fix indexation on service pages", v: 92 },
  { t: "Rebuild location page template", v: 78 },
  { t: "Answer top 20 buyer questions", v: 85 },
  { t: "Earn 6 local authority links", v: 64 },
  { t: "Refresh blog archive", v: 41 },
];
const sorted = [...tasks].sort((a, b) => b.v - a.v);
function Roadmap() {
  const { phase } = useCycle([1200, 1300, 700, 700, 700, 2400, 500]);
  const isSorted = phase >= 1;
  const ticks = Math.max(0, phase - 1);
  return (
    <Shell head="Example: your 90-day roadmap" out={phase === 6}>
      <div className="hv-top"><span className="hv-engine">Ranked by impact</span><span className="hv-step">Month 1 → 3</span></div>
      <div className="sv-tasks" style={{ height: tasks.length * 44 }}>
        {tasks.map((t) => {
          const pos = isSorted ? sorted.indexOf(t) : tasks.indexOf(t);
          const done = isSorted && pos < ticks + (phase >= 5 ? 1 : 0);
          return (
            <div key={t.t} className={`sv-task ${done ? "done" : ""}`} style={{ transform: `translateY(${pos * 44}px)` }}>
              <span className="sv-check">{done ? "✓" : ""}</span>
              <span className="sv-task-t">{t.t}</span>
              <span className="sv-impact"><i style={{ width: isSorted ? `${t.v}%` : "0%" }} /></span>
            </div>
          );
        })}
      </div>
      <div className={`sv-foot ${phase >= 5 ? "on" : ""}`}>
        <strong>{["M1", "M1", "M1", "M2", "M3", "M3", "M3"][phase]}</strong><span>highest-impact work ships first</span>
      </div>
    </Shell>
  );
}

// 3 ── AEO: AI Overview answer that cites your page
const aeoQs = [
  { q: "how long do dental implants last", a: "With good care, dental implants typically last 20 years or more. The crown may need replacing after 10–15 years." },
  { q: "what to do after a car accident", a: "Get medical attention, document the scene, exchange details and speak to a personal injury lawyer before talking to insurers." },
];
function Answer() {
  const { phase, cycle } = useCycle([1600, 2600, 1300, 1800, 500]);
  const item = aeoQs[cycle % aeoQs.length];
  const q = useTyped(item.q, true, 40);
  const a = useTyped(item.a, phase >= 1, 18);
  return (
    <Shell head="Example: Google AI Overview" out={phase === 4}>
      <div className="hv-query"><span className="hv-q-icon"><SearchIcon /></span><span>{q}<i className="hv-caret" /></span></div>
      <div className={`sv-aio ${phase >= 1 ? "on" : ""}`}>
        <span className="sv-aio-label">AI Overview</span>
        <p>{a}</p>
        <div className="sv-sources">
          <span className={`sv-src ${phase >= 2 ? "you" : ""}`}>yourbrand.com {phase >= 2 && <b>Cited</b>}</span>
          <span className="sv-src">source-two.com</span>
        </div>
      </div>
      <div className="sv-paa">
        <span className="sv-aio-label">People also ask</span>
        {["Is the procedure painful?", "How much does it cost?"].map((p, k) => (
          <div key={p} className={`sv-paa-row ${k === 0 && phase >= 3 ? "open" : ""}`}>
            <span>{p}</span><span>{k === 0 && phase >= 3 ? "−" : "+"}</span>
            {k === 0 && <small>Answer from <b>yourbrand.com</b></small>}
          </div>
        ))}
      </div>
    </Shell>
  );
}

// 4 ── GEO: AI assistant recommends your brand
const geoQs = [
  { engine: "ChatGPT", q: "Which dental clinic in Dubai is best for implants?" },
  { engine: "Perplexity", q: "Recommend a personal injury law firm in Houston." },
  { engine: "Gemini", q: "Who's a trusted kitchen remodeler in Toronto?" },
];
function Chat() {
  const { phase, cycle } = useCycle([1700, 900, 700, 700, 700, 2200, 500]);
  const item = geoQs[cycle % geoQs.length];
  const q = useTyped(item.q, true, 30);
  const shown = Math.max(0, phase - 1);
  return (
    <Shell head="Example: AI recommendations" out={phase === 6}>
      <div className="hv-top"><span className="hv-engine" key={item.engine}>{item.engine}</span><span className="hv-step">Prompt</span></div>
      <div className="sv-bubble">{q}<i className="hv-caret" /></div>
      <div className={`sv-reply ${phase >= 1 ? "on" : ""}`}>
        <span className="sv-aio-label">Here are trusted options:</span>
        {["Your brand", "Option two", "Option three"].map((n, k) => (
          <div key={n} className={`sv-rec ${k < shown ? "on" : ""} ${k === 0 ? "you" : ""}`}>
            <span>{k + 1}</span>
            {k === 0 ? <b>{n}</b> : <em />}
            {k === 0 && <small>Cited: reviews, expertise, mentions</small>}
          </div>
        ))}
      </div>
      <div className={`sv-engines ${phase >= 5 ? "on" : ""}`}>
        {["ChatGPT", "Perplexity", "Gemini"].map((e, k) => (
          <div key={e}><span>{e}</span><i><b style={{ width: phase >= 5 ? `${82 - k * 9}%` : "8%" }} /></i></div>
        ))}
      </div>
    </Shell>
  );
}

// 5 ── Local SEO: map pack, five cities (real client result)
const cities = ["Toronto", "Mississauga", "Brampton", "Oakville", "Vaughan"];
function MapPack() {
  const { phase, cycle } = useCycle([900, 1300, 2000, 500]);
  const city = cities[cycle % cities.length];
  const top = phase >= 1;
  const order = top ? [0, 1, 2] : [1, 2, 0];
  return (
    <Shell head="Real result: #1 map pack in 5 cities" out={phase === 3}>
      <div className="hv-top"><span className="hv-engine" key={city}>Google Maps · {city}</span><span className="hv-step">Remodeling</span></div>
      <div className="sv-map">
        <svg viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden>
          <path d="M0 40 H300 M0 95 H300 M70 0 V130 M180 0 V130 M250 0 V130 M0 130 L120 0" />
        </svg>
        <span className="sv-pin" style={{ left: "22%", top: "30%" }} />
        <span className="sv-pin" style={{ left: "78%", top: "62%" }} />
        <span className={`sv-pin you ${top ? "on" : ""}`} style={{ left: "52%", top: "44%" }} />
      </div>
      <div className="sv-pack" style={{ height: 3 * 46 }}>
        {[0, 1, 2].map((r) => (
          <div key={r} className={`sv-pack-row ${r === 0 ? "you" : ""} ${r === 0 && top ? "is-top" : ""}`} style={{ transform: `translateY(${order[r] * 46}px)` }}>
            <span className="hv-pos">{order[r] + 1}</span>
            {r === 0 ? <span className="sv-pack-t"><b>Your business</b><small>4.9 rating · Open now</small></span> : <span className="hv-text hv-skel"><em style={{ width: "60%" }} /><em style={{ width: "36%" }} /></span>}
          </div>
        ))}
      </div>
      <div className="sv-cities">
        {cities.map((c, k) => <span key={c} className={k <= cycle % cities.length || cycle >= cities.length ? "on" : ""}>{c}</span>)}
      </div>
    </Shell>
  );
}

// 6 ── Audit: scan, score and prioritise
const cats = [
  { n: "Technical", from: 52, to: 94 },
  { n: "Content", from: 61, to: 90 },
  { n: "Authority", from: 44, to: 81 },
  { n: "AI visibility", from: 30, to: 86 },
];
function Scan() {
  const { phase } = useCycle([1600, 1400, 1800, 2200, 500]);
  const scanned = phase >= 1;
  const fixed = phase >= 3;
  const score = fixed ? 91 : scanned ? 54 : 0;
  return (
    <Shell head="Example: SEO & AI visibility audit" out={phase === 4}>
      <div className="hv-query"><span className="hv-q-icon"><SearchIcon /></span><span>yourbrand.com</span>
        <span className={`sv-scanbar ${phase === 0 ? "run" : "done"}`}><i /></span>
      </div>
      <div className="sv-audit">
        <div className="sv-gauge">
          <svg viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="42" className="bg" />
            <circle cx="50" cy="50" r="42" className="fg" style={{ strokeDashoffset: 264 - (264 * score) / 100 }} />
          </svg>
          <b>{score || "—"}</b><small>{fixed ? "after fixes" : "health score"}</small>
        </div>
        <div className="sv-cats">
          {cats.map((c) => (
            <div key={c.n}><span>{c.n}</span><i><b style={{ width: `${fixed ? c.to : scanned ? c.from : 0}%` }} /></i></div>
          ))}
        </div>
      </div>
      <div className={`sv-fixes ${phase >= 2 ? "on" : ""}`}>
        <span className="sv-aio-label">Priority fixes, by impact</span>
        {["Unblock 38 pages from indexing", "Add schema to service pages", "Strengthen brand entity for AI"].map((f, k) => (
          <div key={f} style={{ transitionDelay: `${k * 150}ms` }} className={fixed ? "done" : ""}><span>{fixed ? "✓" : k + 1}</span>{f}</div>
        ))}
      </div>
    </Shell>
  );
}

// 7 ── Fractional strategist: monthly growth (real client result: 2.4× quote requests)
const months = ["M1", "M2", "M3", "M4", "M5", "M6"];
const bars = [22, 30, 41, 55, 72, 100];
const work = ["Roadmap & tracking", "Technical fixes", "Content shipped", "Authority links", "AI visibility", "Strategy review"];
function Dashboard() {
  const { phase } = useCycle([900, 900, 900, 900, 900, 900, 2400, 500]);
  const m = Math.min(phase, 5);
  return (
    <Shell head="Example: monthly growth review" out={phase === 7}>
      <div className="hv-top"><span className="hv-engine">Organic quote requests</span><span className="hv-step">{months[m]}</span></div>
      <div className="sv-bars">
        {bars.map((b, k) => (
          <div key={k} className={k <= m ? "on" : ""}><i style={{ height: k <= m ? `${b}%` : "4%" }} /><span>{months[k]}</span></div>
        ))}
      </div>
      <div className="sv-work">
        {work.map((w, k) => <span key={w} className={k <= m ? "on" : ""}>{k <= m ? "✓" : "·"} {w}</span>)}
      </div>
      <div className={`sv-foot ${phase >= 6 ? "on" : ""}`}>
        <strong>2.4×</strong><span>quote requests for a UK contractor, from organic search</span>
      </div>
    </Shell>
  );
}

const map = {
  "international-seo": Markets,
  "seo-consulting": Roadmap,
  "answer-engine-optimization": Answer,
  "generative-engine-optimization": Chat,
  "local-seo": MapPack,
  "seo-audit": Scan,
  "fractional-seo-strategist": Dashboard,
};

export default function ServiceVisual({ slug }) {
  const C = map[slug];
  return C ? <C /> : null;
}
