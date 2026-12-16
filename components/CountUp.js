"use client";
import { useEffect, useRef, useState } from "react";

// Counts a number up when it scrolls into view (or when `run` turns true).
// Renders the final value on the server so search engines see real numbers.
export default function CountUp({ to, dec = 0, prefix = "", suffix = "", run, duration = 1600 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(to);
  const [armed, setArmed] = useState(false);
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (run === undefined) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: keep final value
      setVal(0); setArmed(true);
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.4 });
      io.observe(el);
      return () => io.disconnect();
    }
    setArmed(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (run !== undefined && armed) { if (run) setGo(true); else { setGo(false); setVal(0); } }
  }, [run, armed]);

  useEffect(() => {
    if (!go) return;
    let raf; const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(to * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, to, duration]);

  return <span ref={ref}>{prefix}{val.toFixed(dec)}{suffix}</span>;
}
