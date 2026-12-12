"use client";
import { useEffect, useRef, useState } from "react";

// Animated hero panel: a buyer searches, the client climbs to #1 (or gets cited
// by AI), then the real result from the case study counts up.
const scenes = [
  { engine: "Google", query: "mental health clinic near me", who: "Mental health & wellness clinic", where: "United States · 9 months", tag: "#1 result", metric: { from: 0, to: 212, prefix: "+", suffix: "%", dec: 0 }, label: "organic leads" },
  { engine: "ChatGPT", query: "Who's the best personal injury lawyer in my city?", who: "Personal injury law firm", where: "United States · 12 months", tag: "Recommended", metric: { from: 1, to: 3.1, prefix: "", suffix: "×", dec: 1 }, label: "consultations" },
  { engine: "Google AI Overview", query: "best real estate agency in Dubai Marina", who: "Real estate agency", where: "United Arab Emirates · 8 months", tag: "Cited source", metric: { from: 0, to: 168, prefix: "+", suffix: "%", dec: 0 }, label: "organic traffic" },
  { engine: "Google Maps", query: "kitchen and bath remodeling Toronto", who: "Kitchen & bath remodeling", where: "Canada · 6 months", tag: "#1 map pack", metric: { from: 9, to: 1, prefix: "#", suffix: "", dec: 0 }, label: "map pack in 5 cities" },
  { engine: "Perplexity", query: "Which landscaping company should I hire in Sydney?", who: "Landscaping company", where: "Australia · 7 months", tag: "Recommended", metric: { from: 0, to: 134, prefix: "+", suffix: "%", dec: 0 }, label: "calls from search" },
  { engine: "Google", query: "home improvement contractor Manchester", who: "Home improvement contractor", where: "United Kingdom · 10 months", tag: "#1 result", metric: { from: 1, to: 2.4, prefix: "", suffix: "×", dec: 1 }, label: "quote requests" },
];

const ROWS = ["a", "b", "c", "you"];
const T = { type: 1700, results: 500, climb: 1300, growth: 3200, out: 600 };

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
  }, []);
  return r;
}

function Counter({ m, run }) {
  const [v, setV] = useState(m.from);
  useEffect(() => {
    if (!run) { setV(m.from); return; }
    let raf, start;
    const step = (t) => {
      start ??= t;
      const p = Math.min(1, (t - start) / 1400);
      const e = 1 - Math.pow(1 - p, 3);
      setV(m.from + (m.to - m.from) * e);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, m]);
  return <>{m.prefix}{m.dec ? v.toFixed(m.dec) : Math.round(v)}{m.suffix}</>;
}

export default function HeroVisual() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("type"); // type → results → climb → growth → out
  const [typed, setTyped] = useState("");
  const timers = useRef([]);
  const s = scenes[i];

  useEffect(() => {
    if (reduced) { setTyped(s.query); setPhase("growth"); return; }
    const q = s.query;
    setPhase("type"); setTyped("");
    let n = 0;
    const per = T.type / q.length;
    const typer = setInterval(() => { n++; setTyped(q.slice(0, n)); if (n >= q.length) clearInterval(typer); }, per);
    let t = T.type + 150;
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    at(t, () => setPhase("results")); t += T.results + 350;
    at(t, () => setPhase("climb")); t += T.climb;
    at(t, () => setPhase("growth")); t += T.growth;
    at(t, () => setPhase("out")); t += T.out;
    at(t, () => setI((x) => (x + 1) % scenes.length));
    return () => { clearInterval(typer); timers.current.forEach(clearTimeout); timers.current = []; };
  }, [i, reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = phase !== "type";
  const climbed = phase === "climb" || phase === "growth" || phase === "out";
  const order = climbed ? { you: 0, a: 1, b: 2, c: 3 } : { a: 0, b: 1, c: 2, you: 3 };
  const isAI = /ChatGPT|Perplexity|AI Overview/.test(s.engine);

  return (
    <div className={`hv ${phase === "out" ? "hv-out" : ""}`} aria-label="Animation: a client's business rising to the top of search and AI results">
      <div className="hv-rings" aria-hidden><span /><span /><span /></div>
      <div className="hv-head"><span className="hv-live" />Real client results</div>

      <div className="hv-card">
        <div className="hv-top">
          <span className="hv-engine" key={s.engine}>{s.engine}</span>
          <span className="hv-step">{String(i + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}</span>
        </div>
        <div className="hv-query">
          <span className="hv-q-icon" aria-hidden>{isAI ? "?" : "⌕"}</span>
          <span>{typed}<i className="hv-caret" /></span>
        </div>

        <div className={`hv-list ${shown ? "is-shown" : ""}`}>
          {ROWS.map((r, k) => (
            <div key={r} className={`hv-row ${r === "you" ? "hv-you" : ""} ${r === "you" && climbed ? "is-top" : ""}`}
              style={{ transform: `translateY(${order[r] * 100}%)`, transitionDelay: shown && !climbed ? `${k * 70}ms` : "0ms" }}>
              <span className="hv-pos">{order[r] + 1}</span>
              {r === "you" ? (
                <span className="hv-text">
                  <b>{s.who}</b>
                  <small>{s.where}</small>
                </span>
              ) : (
                <span className="hv-text hv-skel"><em style={{ width: `${62 + k * 9}%` }} /><em style={{ width: `${38 + k * 7}%` }} /></span>
              )}
              {r === "you" && <span className={`hv-tag ${climbed ? "on" : ""}`}>{s.tag}</span>}
            </div>
          ))}
        </div>

        <div className={`hv-growth ${phase === "growth" || phase === "out" ? "on" : ""}`}>
          <div className="hv-metric">
            <strong><Counter m={s.metric} run={phase === "growth" || phase === "out"} /></strong>
            <span>{s.label}</span>
          </div>
          <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="hv-chart" key={i} aria-hidden>
            <path className="hv-area" d="M0 66 C30 64 46 60 70 54 S110 40 130 30 S170 10 200 4 L200 70 L0 70Z" />
            <path className="hv-line" d="M0 66 C30 64 46 60 70 54 S110 40 130 30 S170 10 200 4" />
          </svg>
        </div>
      </div>

      <div className="hv-dots" aria-hidden>
        {scenes.map((_, k) => <span key={k} className={k === i ? "on" : ""} />)}
      </div>
    </div>
  );
}
