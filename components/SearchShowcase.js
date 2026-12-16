"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { projectOf, scenes as allScenes } from "@/lib/showcase";

// Interactive search showcase featuring my ranking projects (one per scene).
// - Server render and no-JS: every scene is shown in its final, readable state.
// - With JS: one scene at a time, auto-playing; tabs, pause/resume and replay.
// - Pauses on hover, keyboard focus, when off-screen, or when the user pauses.
// - Reduced motion: final states only, no autoplay.
// - Screen readers get the full query once (no character-by-character output).

const TYPE_MS = 36;
const STEP_RESULTS = 900;
const STEP_LINK = 1100;
const STEP_HOLD = 4400;
const TICK = 50;

const timing = (s) => {
  const type = s.query.length * TYPE_MS;
  return { type, results: type + STEP_RESULTS, link: type + STEP_RESULTS + STEP_LINK, total: type + STEP_RESULTS + STEP_LINK + STEP_HOLD };
};

function phaseAt(s, t) {
  const tm = timing(s);
  if (t < tm.type) return 0;
  if (t < tm.results) return 1;
  if (t < tm.link) return 2;
  return 3;
}

const ext = { target: "_blank", rel: "noopener noreferrer" };

function ProjectLink({ p, children = p.domain, className = "" }) {
  return (
    <a href={p.url} {...ext} className={`st-link ${className}`}>
      {children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false">
      <circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" strokeLinecap="round" />
    </svg>
  );
}

// Reserves the full height of the text so typing never shifts the layout.
function Typed({ text, n, as: Tag = "span", className = "" }) {
  const done = n >= text.length;
  return (
    <Tag className={`typed ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="typed-ghost" aria-hidden="true">{text}</span>
      <span className="typed-live" aria-hidden="true">{text.slice(0, n)}{!done && <i className="caret" />}</span>
    </Tag>
  );
}

function Skel({ w = "70%" }) { return <span className="skel" style={{ width: w }} aria-hidden="true" />; }
function Tag({ children }) { return <span className="ex-tag">{children}</span>; }

function Scene({ s, n }) {
  const P = projectOf(s);
  switch (s.kind) {
    case "serp": {
      const pos = Math.max(1, s.position || 1);
      const rows = Array.from({ length: 4 }, (_, k) => k + 1);
      return (
        <>
          <div className="q-box"><SearchIcon /><Typed text={s.query} n={n} /></div>
          <div className="serp-tabs" aria-hidden="true"><span>All</span><span>Images</span><span>News</span><span>Videos</span></div>
          <ol className="serp reveal" aria-label="Example results">
            {rows.map((r) => r === pos ? (
              <li key="st" className="serp-you hl">
                <span className="fav" aria-hidden="true">{P.short}</span>
                <div>
                  <div className="serp-site">{P.name} · <ProjectLink p={P} /></div>
                  <div className="serp-t">{P.title}</div>
                  <p className="serp-s">{P.description}</p>
                </div>
              </li>
            ) : (
              <li key={r} className="serp-other" aria-hidden="true"><Skel w="30%" /><Skel w="62%" /><Skel w="80%" /></li>
            ))}
          </ol>
        </>
      );
    }
    case "aio":
      return (
        <>
          <div className="q-box"><SearchIcon /><Typed text={s.query} n={n} /></div>
          <div className="aio reveal">
            <div className="aio-h">AI Overview <Tag>Example answer</Tag></div>
            <p>{s.answer}</p>
            <ul className="srcs" aria-label="Example sources">
              <li className="src hl"><Tag>Example link</Tag><ProjectLink p={P} /><span className="src-t">{P.title}</span></li>
              <li className="src" aria-hidden="true"><Skel w="60%" /><Skel w="85%" /></li>
              <li className="src src-3" aria-hidden="true"><Skel w="50%" /><Skel w="80%" /></li>
            </ul>
          </div>
        </>
      );
    case "aimode":
      return (
        <div className="aim">
          <div className="aim-q"><Typed text={s.query} n={n} /></div>
          <div className="aim-body reveal">
            <div>
              <Tag>Example answer</Tag>
              <p>{s.answer}</p>
            </div>
            <ul className="aim-srcs" aria-label="Example sources">
              <li className="src hl"><Tag>Example link</Tag><ProjectLink p={P} /><span className="src-t">{P.title}</span></li>
              <li className="src" aria-hidden="true"><Skel w="55%" /><Skel w="80%" /></li>
            </ul>
          </div>
        </div>
      );
    case "chat":
      return (
        <div className="chat">
          <Typed as="div" className="msg-user" text={s.query} n={n} />
          <div className="msg-ai reveal">
            <span className="av" aria-hidden="true">AI</span>
            <div>
              <Tag>Example answer</Tag>
              <p><strong>{s.answer[0]}</strong> (<ProjectLink p={P} className="hl" />){s.answer[1]}</p>
            </div>
          </div>
        </div>
      );
    case "gemini":
      return (
        <div className="chat">
          <Typed as="div" className="msg-user" text={s.query} n={n} />
          <div className="msg-ai reveal">
            <span className="av" aria-hidden="true">AI</span>
            <div>
              <Tag>Example answer</Tag>
              <p>{s.answer}</p>
              <div className="src-card hl"><Tag>Example link</Tag><ProjectLink p={P} /><span className="src-t">{P.title}</span></div>
            </div>
          </div>
        </div>
      );
    case "perplexity":
      return (
        <>
          <Typed as="h4" className="px-h" text={s.query} n={n} />
          <div className="reveal">
            <span className="px-lbl">Sources</span>
            <ol className="px-srcs" aria-label="Example sources">
              <li className="px-src hl"><Tag>Example link</Tag><span>[1] <ProjectLink p={P} /> · {P.title}</span></li>
              <li className="px-src" aria-hidden="true"><span>[2]</span><Skel w="80%" /></li>
              <li className="px-src" aria-hidden="true"><span>[3]</span><Skel w="70%" /></li>
            </ol>
            <span className="px-lbl">Answer <Tag>Example answer</Tag></span>
            <p className="px-ans">{s.answer}<a href={P.url} {...ext} className="cite st-link" aria-label={`Source 1, ${P.domain} (opens in a new tab)`}>1</a></p>
          </div>
        </>
      );
    default:
      return null;
  }
}

function SceneLabel({ s }) {
  if (s.mode === "documented") {
    return <p className="sc-label doc">Documented result · {[s.date, s.location, s.device].filter(Boolean).join(" · ")}</p>;
  }
  return <p className="sc-label">Illustration · Sample placement, not a live result</p>;
}

export default function SearchShowcase({ ids, compact = false, label = "Search showcase", caseStudies = [] }) {
  const scenes = ids ? allScenes.filter((s) => ids.includes(s.id)) : allScenes;
  const [idx, setIdx] = useState(0);
  const [t, setT] = useState(() => timing(scenes[0]).total); // final state for SSR
  const [started, setStarted] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef(null);
  const tabRefs = useRef([]);
  const uid = `sc${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMq = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onMq);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(ref.current);
    return () => { io.disconnect(); mq.removeEventListener?.("change", onMq); };
  }, []);

  // Start from the beginning the first time the showcase is seen.
  useEffect(() => {
    if (visible && !started && !reduced) { setStarted(true); setT(0); }
  }, [visible, started, reduced]);

  const scene = scenes[idx];
  const P = projectOf(scene);
  const tm = timing(scene);
  const paused = userPaused || hover || focus;
  const running = started && visible && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setT((v) => {
        if (v + TICK < tm.total) return v + TICK;
        if (scenes.length > 1) setIdx((i) => (i + 1) % scenes.length);
        return 0;
      });
    }, TICK);
    return () => clearInterval(id);
  }, [running, idx, tm.total, scenes.length]);

  const select = (k) => { setIdx(k); setT(reduced ? timing(scenes[k]).total : 0); };
  const replay = () => { setUserPaused(false); setT(0); setStarted(true); };
  const onTabKey = (e, k) => {
    const last = scenes.length - 1;
    let next = null;
    if (e.key === "ArrowRight") next = k === last ? 0 : k + 1;
    if (e.key === "ArrowLeft") next = k === 0 ? last : k - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) { e.preventDefault(); select(next); tabRefs.current[next]?.focus(); }
  };

  const activePhase = reduced ? 3 : phaseAt(scene, t);
  const typedN = reduced ? scene.query.length : Math.floor(t / TYPE_MS);
  const progress = Math.min(1, t / tm.total);

  return (
    <div
      ref={ref}
      className={`sc ${compact ? "sc-compact" : ""}`}
      role="region"
      aria-label={label}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setFocus(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false); }}
    >
      {scenes.length > 1 && (
        <div className="sc-tabs" role="tablist" aria-label="Platforms">
          {scenes.map((s, k) => (
            <button
              key={s.id}
              ref={(el) => (tabRefs.current[k] = el)}
              id={`${uid}-tab-${s.id}`}
              role="tab"
              type="button"
              aria-selected={k === idx}
              aria-controls={`${uid}-panel-${s.id}`}
              tabIndex={k === idx ? 0 : -1}
              className={`sc-tab ${k === idx ? "on" : ""}`}
              onClick={() => select(k)}
              onKeyDown={(e) => onTabKey(e, k)}
            >
              <small>{s.sub}</small><strong>{s.tab}</strong>
              <span className="bar" aria-hidden="true"><i style={{ transform: `scaleX(${k === idx ? progress : 0})` }} /></span>
            </button>
          ))}
        </div>
      )}

      <div className="sc-body">
        <div className="sc-screens">
          {scenes.map((s, k) => {
            const on = k === idx;
            const p = on ? activePhase : 3;
            const n = on ? typedN : s.query.length;
            return (
              <div
                key={s.id}
                id={`${uid}-panel-${s.id}`}
                role={scenes.length > 1 ? "tabpanel" : undefined}
                aria-labelledby={scenes.length > 1 ? `${uid}-tab-${s.id}` : undefined}
                className={`sc-panel ${on ? "on" : ""}`}
                data-p={p}
              >
                <SceneLabel s={s} />
                <div className="app">
                  <div className="app-bar"><span className="dots" aria-hidden="true"><i /><i /><i /></span><span className="name">{s.app}</span></div>
                  <div className="app-in"><Scene s={s} n={n} /></div>
                </div>
                <p className="sc-attrib">My work on {projectOf(s).name}: {projectOf(s).caption}</p>
              </div>
            );
          })}
        </div>

        <aside className="sc-side" data-p={activePhase}>
          <div className="sc-caption">
            <span className="mono">My work on {P.name}</span>
            <p>{P.caption}</p>
            <div className="sc-links">
              <ProjectLink p={P}>Visit {P.domain}</ProjectLink>
              {caseStudies.includes(P.caseStudy) && <Link href={`/results/${P.caseStudy}`} className="st-link">View case study<span className="sr-only">: {P.name}</span></Link>}
            </div>
          </div>
          <div className="sc-controls">
            <button type="button" className="sc-btn" onClick={() => setUserPaused((v) => !v)} disabled={reduced} aria-pressed={userPaused}>
              {userPaused ? <><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>Resume</> : <><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" /></svg>Pause</>}
            </button>
            <button type="button" className="sc-btn" onClick={replay} disabled={reduced}>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5a4.5 4.5 0 1 1-4.2 2.9" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M1 1v3.4h3.4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>Replay
            </button>
            <span className="sc-state" aria-hidden="true">{reduced ? "Motion reduced" : paused ? "Paused" : ""}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
