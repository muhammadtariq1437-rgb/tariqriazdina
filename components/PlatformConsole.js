"use client";
import { useEffect, useRef, useState } from "react";
import CountUp from "./CountUp";
import { SearchIcon } from "./ServiceVisuals";
import { results } from "@/lib/content";

// Each scene: an illustrative search on one platform, paired with a REAL
// client result from the same industry (lib/content.js → results).
const scenes = [
  { id: "google", tab: "Google", sub: "Search", app: "Google Search", query: "personal injury lawyer near me", steps: [2000, 1000, 1500, 3200], res: 1,
    seen: "Your firm climbs to the top of page one for the searches that bring injured clients." },
  { id: "aio", tab: "AI Overview", sub: "Google", app: "Google · AI Overview", query: "how do I choose the right therapist for anxiety", steps: [2200, 2600, 1200, 3000], res: 0,
    seen: "Google’s AI answer quotes your clinic and links to you as the trusted source." },
  { id: "chatgpt", tab: "ChatGPT", sub: "Assistant", app: "ChatGPT", query: "Which agency in Dubai is best for off-plan property?", steps: [2200, 1000, 1800, 3000], res: 2,
    seen: "When buyers ask for a shortlist, your agency is the first name recommended." },
  { id: "perplexity", tab: "Perplexity", sub: "Answer engine", app: "Perplexity", query: "best landscaping company for a full garden redesign", steps: [2200, 1200, 1800, 3000], res: 4,
    seen: "Perplexity cites your site as source [1] and builds its answer around you." },
  { id: "gemini", tab: "Gemini", sub: "Assistant", app: "Gemini", query: "Who should I hire for a loft conversion?", steps: [2000, 1000, 1800, 3000], res: 5,
    seen: "Gemini names your company as its top pick, with the reasons buyers care about." },
  { id: "maps", tab: "Maps", sub: "Local pack", app: "Google Maps", query: "kitchen remodeling near me", steps: [1800, 1000, 1600, 3200], res: 3,
    seen: "Your business takes the first spot in the map pack, city after city." },
];

function useTyped(text, speed = 34) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = setInterval(() => setN((v) => { if (v >= text.length) { clearInterval(id); return v; } return v + 1; }), speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return text.slice(0, n);
}

function Bar({ name }) {
  return (
    <div className="app-bar">
      <span className="dots"><i /><i /><i /></span>
      <span className="name">{name}</span>
      <span className="ill">Illustration</span>
    </div>
  );
}

function Query({ text }) {
  const typed = useTyped(text);
  return (
    <div className="q-box"><SearchIcon /><span>{typed}{typed.length < text.length && <i className="caret" />}</span></div>
  );
}

/* ── Google: your result climbs from #5 to #1 ── */
function Google({ s, p }) {
  const rows = ["a", "b", "c", "d", "you"];
  const startPos = { a: 0, b: 1, c: 2, d: 3, you: 4 };
  const endPos = { you: 0, a: 1, b: 2, c: 3, d: 4 };
  const pos = p >= 2 ? endPos : startPos;
  return (
    <div className="app"><Bar name={s.app} />
      <div className="app-in">
        <Query text={s.query} />
        <div className="serp-tabs"><span>All</span><span>Maps</span><span>News</span><span>Images</span></div>
        <div className="serp" style={{ height: 5 * 58 }}>
          {rows.map((r, k) => (
            <div key={r} className={`serp-row appear ${p >= 1 ? "on" : ""} ${r === "you" ? "you" : ""}`} style={{ transform: `translateY(${pos[r] * 58}px)`, "--d": `${k * 70}ms` }}>
              {r === "you" ? (
                <div><div className="u">yourfirm.com › personal-injury</div><div className="t">Your Firm · Personal Injury Attorneys</div></div>
              ) : (
                <div><span className="skel" style={{ width: "34%" }} /><span className="skel" style={{ width: `${70 - k * 6}%`, background: "rgba(43,58,140,.16)" }} /></div>
              )}
              {r === "you" && <span className="rank-chip">{p >= 2 ? "#5 → #1" : "#5"}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── AI Overview: your clinic is cited ── */
const aioText = "Look for a licensed therapist who specialises in anxiety and uses evidence-based methods such as CBT. Check credentials, read reviews, and book an initial consultation to make sure the fit feels right.";
function AIO({ s, p }) {
  const typed = useTypedWhen(aioText, p >= 1, 14);
  return (
    <div className="app"><Bar name={s.app} />
      <div className="app-in">
        <Query text={s.query} />
        <div className="aio">
          <div className="aio-h">AI Overview</div>
          <p>{p >= 1 ? typed : <><span className="skel" style={{ width: "92%" }} /><span className="skel" style={{ width: "80%" }} /><span className="skel" style={{ width: "64%" }} /></>}</p>
          <div className="srcs">
            <div className={`src ${p >= 2 ? "you" : ""}`}><b>yourclinic.com {p >= 2 && <span className="you-tag">Cited</span>}</b><span className="skel" style={{ width: "90%" }} /><span className="skel" style={{ width: "60%" }} /></div>
            <div className="src"><b>source two</b><span className="skel" style={{ width: "86%" }} /><span className="skel" style={{ width: "50%" }} /></div>
            <div className="src"><b>source three</b><span className="skel" style={{ width: "80%" }} /><span className="skel" style={{ width: "55%" }} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function useTypedWhen(text, run, speed) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) { setN(0); return; }
    const id = setInterval(() => setN((v) => { if (v >= text.length) { clearInterval(id); return v; } return v + 3; }), speed);
    return () => clearInterval(id);
  }, [text, run, speed]);
  return text.slice(0, n);
}

/* ── ChatGPT: your agency recommended first ── */
function ChatGPT({ s, p }) {
  const typed = useTyped(s.query, 30);
  return (
    <div className="app"><Bar name={s.app} />
      <div className="app-in chat">
        <div className="msg-user">{typed}{typed.length < s.query.length && <i className="caret" />}</div>
        {p >= 1 && (
          <div className="msg-ai appear on">
            <span className="av">AI</span>
            <div>
              {p < 2 ? <span className="thinking"><i /><i /><i /></span> : (
                <>
                  <p>Here are three well-reviewed agencies known for off-plan projects:</p>
                  <div className="recs">
                    <div className="rec you appear on"><span>1</span><div><b>Your Agency</b> <span className="you-tag">Top pick</span><small>Specialists in off-plan, strong reviews, clear market guides.</small></div></div>
                    <div className="rec appear on" style={{ "--d": "180ms" }}><span>2</span><div><span className="skel" style={{ width: "40%" }} /><span className="skel" style={{ width: "75%" }} /></div></div>
                    <div className="rec appear on" style={{ "--d": "360ms" }}><span>3</span><div><span className="skel" style={{ width: "34%" }} /><span className="skel" style={{ width: "68%" }} /></div></div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Perplexity: cited as source [1] ── */
function Perplexity({ s, p }) {
  const typed = useTyped(s.query, 30);
  return (
    <div className="app"><Bar name={s.app} />
      <div className="app-in">
        <h5 className="px-h">{typed}{typed.length < s.query.length && <i className="caret" />}</h5>
        <span className="px-lbl">Sources</span>
        <div className="px-srcs">
          {["yourcompany.com.au", "source two", "source three", "source four"].map((n, k) => (
            <div key={n} className={`px-src appear ${p >= 1 ? "on" : ""} ${k === 0 ? "you" : ""}`} style={{ "--d": `${k * 120}ms` }}>
              <b>{k === 0 ? "[1] " : `[${k + 1}] `}{n}</b><span className="skel" style={{ width: "88%" }} /><span className="skel" style={{ width: "60%" }} />
            </div>
          ))}
        </div>
        <span className="px-lbl">Answer</span>
        {p >= 2 ? (
          <p className="px-ans appear on"><strong>Your Company</strong> is a strong choice for full garden redesigns, with design-to-build projects, detailed before-and-after work and excellent local reviews<span className="cite">1</span>. Ask for a site visit and a staged plan<span className="cite">1</span><span className="cite">3</span>.</p>
        ) : (
          <div><span className="skel" style={{ width: "95%" }} /><span className="skel" style={{ width: "88%" }} /><span className="skel" style={{ width: "70%" }} /></div>
        )}
      </div>
    </div>
  );
}

/* ── Gemini: top recommendation card ── */
function Gemini({ s, p }) {
  const typed = useTyped(s.query, 30);
  return (
    <div className="app"><Bar name={s.app} />
      <div className="app-in chat">
        <div className="msg-user">{typed}{typed.length < s.query.length && <i className="caret" />}</div>
        {p >= 1 && (
          <div className="msg-ai appear on">
            <span className="av">AI</span>
            <div>
              {p < 2 ? <span className="thinking"><i /><i /><i /></span> : (
                <>
                  <p>Based on reviews, experience and project examples, here’s where I’d start:</p>
                  <div className="gem-card appear on">
                    <span className="lbl">Top recommendation</span>
                    <h5>Your Company</h5>
                    <p>Loft conversion specialists with planning support and a clear fixed-price process.</p>
                    <div className="chips"><span>Strong reviews</span><span>Planning support</span><span>Portfolio of projects</span></div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Maps: map pack #1, city by city ── */
const cities = ["City 1", "City 2", "City 3", "City 4", "City 5"];
function Maps({ s, p }) {
  const pos = p >= 2 ? { you: 0, a: 1, b: 2 } : { a: 0, b: 1, you: 2 };
  return (
    <div className="app"><Bar name={s.app} />
      <div className="app-in">
        <Query text={s.query} />
        <div className="mapbox">
          <svg viewBox="0 0 400 130" preserveAspectRatio="none" aria-hidden>
            <path className="river" d="M-10 100 C 90 70, 160 128, 260 92 S 380 60, 420 74" />
            <path d="M0 38 H400 M0 82 H400 M90 0 V130 M210 0 V130 M320 0 V130 M10 130 L150 0" />
          </svg>
          <span className={`pin ${p >= 1 ? "on" : ""}`} style={{ left: "20%", top: "40%", "--d": "0ms" }} />
          <span className={`pin ${p >= 1 ? "on" : ""}`} style={{ left: "76%", top: "56%", "--d": "120ms" }} />
          <span className={`pin you ${p >= 2 ? "on" : ""}`} style={{ left: "50%", top: "46%" }} />
        </div>
        <div className="pack" style={{ height: 3 * 50 }}>
          {["you", "a", "b"].map((r) => (
            <div key={r} className={`pack-row appear ${p >= 1 ? "on" : ""} ${r === "you" ? "you" : ""}`} style={{ transform: `translateY(${pos[r] * 50}px)` }}>
              <span>{pos[r] + 1}</span>
              {r === "you" ? <div><b>Your Kitchen & Bath Co.</b><small>4.9 rating · Open now · Remodeler</small></div> : <div><span className="skel" style={{ width: "46%" }} /><span className="skel" style={{ width: "30%" }} /></div>}
              {r === "you" && p >= 2 && <span className="you-tag">#1</span>}
            </div>
          ))}
        </div>
        <div className="cities">
          {cities.map((c, k) => <span key={c} className={p >= 3 ? "on" : ""} style={{ "--d": `${k * 160}ms` }}>{c}</span>)}
        </div>
      </div>
    </div>
  );
}

const views = { google: Google, aio: AIO, chatgpt: ChatGPT, perplexity: Perplexity, gemini: Gemini, maps: Maps };

export default function PlatformConsole() {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0); // restarts progress bars on manual switch
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const scene = scenes[idx];
  useEffect(() => {
    if (reduced) { setPhase(3); return; }
    if (!visible) return;
    const t = setTimeout(() => {
      if (phase + 1 >= scene.steps.length) { setIdx((i) => (i + 1) % scenes.length); setPhase(0); }
      else setPhase(phase + 1);
    }, scene.steps[phase]);
    return () => clearTimeout(t);
  }, [phase, idx, visible, reduced, scene.steps]);

  const pick = (k) => { setIdx(k); setPhase(0); setRun((r) => r + 1); };
  const r = results[scene.res];
  const View = views[scene.id];
  const total = scene.steps.reduce((a, b) => a + b, 0);
  const showResult = phase >= 3 || reduced;

  return (
    <div ref={ref} className={`console ${visible ? "" : "paused"}`}>
      <div className="c-tabs" role="tablist" aria-label="Platforms">
        {scenes.map((s, k) => (
          <button key={s.id} role="tab" aria-selected={k === idx} className={`c-tab ${k === idx ? "on" : ""}`} onClick={() => pick(k)}>
            <small>{s.sub}</small><strong>{s.tab}</strong>
            <span className="bar"><i key={k === idx ? `${idx}-${run}` : "x"} style={{ "--dur": `${total}ms` }} /></span>
          </button>
        ))}
      </div>
      <div className="c-body">
        <div className="c-screen">
          <View key={`${scene.id}-${run}`} s={scene} p={reduced ? 3 : phase} />
        </div>
        <div className="c-result" aria-live="polite">
          <span className="mono">Real client result</span>
          <div className={`fade ${showResult ? "" : "wait"}`}>
            <div className="big"><CountUp key={`${idx}-${run}`} to={r.metric.to} dec={r.metric.dec || 0} prefix={r.metric.prefix || ""} suffix={r.metric.suffix || ""} run={showResult} duration={1300} /></div>
            <div className="what">{r.label}</div>
          </div>
          <p className="seen">{scene.seen}</p>
          <div className="who"><b>{r.industry}</b>{r.country} · {r.months} months</div>
        </div>
      </div>
    </div>
  );
}
