"use client";
import { useEffect, useState } from "react";

const items = [
  { where: "Google", tag: "Rank #1", line: "“personal injury lawyer near me”" },
  { where: "AI Overview", tag: "Cited", line: "“how to choose a therapist”" },
  { where: "ChatGPT", tag: "Recommended", line: "“best off-plan agency in Dubai”" },
  { where: "Perplexity", tag: "Source [1]", line: "“top landscapers for a garden redesign”" },
  { where: "Gemini", tag: "Top pick", line: "“who should I hire for a loft conversion”" },
  { where: "Google Maps", tag: "Map pack #1", line: "“kitchen remodeling near me”" },
];

export default function HeroPlate() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % items.length), 2600);
    return () => clearInterval(id);
  }, []);
  const prev = (i - 1 + items.length) % items.length;
  return (
    <div className="plate" aria-label="Platforms I optimise for">
      <span className="plate-label">Built to win<br />everywhere</span>
      <div className="plate-stage" aria-live="off">
        {items.map((it, k) => (
          <div key={it.where} className={`plate-item ${k === i ? "on" : k === prev ? "off" : ""}`} aria-hidden={k !== i}>
            <b>{it.where} <i>{it.tag}</i></b>
            <span>e.g. {it.line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
