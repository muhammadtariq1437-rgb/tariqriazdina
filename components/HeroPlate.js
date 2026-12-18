"use client";
import { useEffect, useState } from "react";
import { projectOf, scenes } from "@/lib/showcase";
import { useMotionPaused } from "@/lib/motion";

// Small rotating panel under the portrait: where my ranking projects appear in the
// search showcase. Illustrative, labelled as such. Its pause is shared with the
// showcase, so one button stops all rotating examples.
export default function HeroPlate() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useMotionPaused();
  const [hold, setHold] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (reduced || paused || hold) return;
    const id = setInterval(() => setI((n) => (n + 1) % scenes.length), 2600);
    return () => clearInterval(id);
  }, [reduced, paused, hold]);
  const s = scenes[i];
  return (
    <div
      className="plate"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHold(true); }}
      onPointerLeave={() => setHold(false)}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setHold(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
    >
      <p className="plate-label">Illustrative examples</p>
      <div className="plate-row">
        <div className="plate-stage">
          {scenes.map((sc, k) => (
            <div key={sc.id} className={`plate-item ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
              <b>{sc.tab}</b>
              <span>{projectOf(sc).name} · <a href={projectOf(sc).url} target="_blank" rel="noopener noreferrer" className="st-link" tabIndex={k === i ? 0 : -1}>{projectOf(sc).domain}<span className="sr-only"> (opens in a new tab)</span></a></span>
            </div>
          ))}
        </div>
        {!reduced && (
          <button type="button" className="plate-btn" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? "Resume rotating examples" : "Pause rotating examples"} title={paused ? "Resume rotating examples" : "Pause rotating examples"}>
            {paused
              ? <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
              : <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" /></svg>}
          </button>
        )}
      </div>
      <span className="sr-only" aria-live="off">Current example: {s.tab}</span>
    </div>
  );
}
