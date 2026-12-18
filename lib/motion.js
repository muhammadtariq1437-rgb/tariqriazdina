"use client";
import { useEffect, useState } from "react";

// One pause for every rotating example on the page. Pausing the hero plate
// also pauses the search showcase, and the other way round.
let paused = false;
const subs = new Set();

export function setMotionPaused(v) {
  paused = v;
  subs.forEach((fn) => fn(v));
}

export function useMotionPaused() {
  const [v, setV] = useState(paused);
  useEffect(() => {
    subs.add(setV);
    setV(paused);
    return () => subs.delete(setV);
  }, []);
  return [v, setMotionPaused];
}
