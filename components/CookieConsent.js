"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GoogleTagManager } from "@next/third-parties/google";
import { setAnalyticsOn } from "@/lib/analytics";
import { GTM_ID, OPEN_EVENT, PRODUCTION_HOSTS, readConsent, saveConsent, grantAnalytics, denyAnalytics, setDefaultConsent } from "@/lib/consent";

/**
 * Non-blocking cookie consent card + consent-gated Google Tag Manager.
 * It lives in the root layout, so it is not remounted (or re-animated) on page navigation.
 * `analytics` is true only for Vercel production builds.
 */
export default function CookieConsent({ analytics = false }) {
  const [choice, setChoice] = useState(null);     // "granted" | "denied" | null
  const [visible, setVisible] = useState(false);  // card mounted
  const [shown, setShown] = useState(false);      // card animated in
  const [loadTag, setLoadTag] = useState(false);  // GTM requested (once per page life)
  const returnFocus = useRef(null);
  const firstBtn = useRef(null);
  const card = useRef(null);
  const hideTimer = useRef(null);
  const [pos, setPos] = useState("a"); // "a": default corner; "b", "c": fallbacks

  const trackingHost = analytics && typeof window !== "undefined" && PRODUCTION_HOSTS.includes(window.location.hostname);

  const open = useCallback((focus) => {
    clearTimeout(hideTimer.current);
    setVisible(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setShown(true);
      if (focus) firstBtn.current?.focus();
    }));
  }, []);

  const close = useCallback(() => {
    setShown(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hideTimer.current = setTimeout(() => setVisible(false), reduce ? 0 : 320);
    if (returnFocus.current && document.contains(returnFocus.current)) returnFocus.current.focus();
    returnFocus.current = null;
  }, []);

  // First load: apply a stored decision, or show the card.
  useEffect(() => {
    setDefaultConsent();
    const stored = readConsent();
    setChoice(stored);
    if (stored === "granted") {
      grantAnalytics();
      setLoadTag(true);
    } else if (stored === "denied") {
      denyAnalytics();
    } else {
      // Small delay so the card never competes with the first paint.
      const t = setTimeout(() => open(false), 700);
      return () => clearTimeout(t);
    }
  }, [open]);

  // "Cookie settings" link in the footer.
  useEffect(() => {
    const onOpen = (e) => {
      returnFocus.current = e.detail?.trigger || document.activeElement;
      open(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [open]);

  // Escape closes the card when it was opened from the footer (no decision is made).
  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => { if (e.key === "Escape" && choice && card.current?.contains(document.activeElement)) close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, choice, close]);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  // Keep the card off content marked data-cc-avoid (homepage statistics, hero
  // buttons, the example panel). It stays in its usual corner unless that corner
  // would cover such content on screen; then it moves to the first free fallback.
  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    const place = () => {
      raf = 0;
      const el = card.current;
      if (!el) return;
      const avoid = [...document.querySelectorAll("[data-cc-avoid]")]
        .map((n) => n.getBoundingClientRect())
        .filter((r) => r.width && r.bottom > 0 && r.top < innerHeight);
      if (!avoid.length) { setPos("a"); return; }
      const w = el.offsetWidth, h = el.offsetHeight, vw = document.documentElement.clientWidth, vh = innerHeight;
      const mobile = matchMedia("(max-width: 960px)").matches;
      const sticky = mobile && document.querySelector(".sticky-cta.show") ? 90 : 12;
      const slots = mobile
        ? { a: [12, vh - sticky - h, vw - 82, vh - sticky], b: [12, 76, vw - 82, 76 + h] }
        : { a: [22, vh - 22 - h, 22 + w, vh - 22], b: [vw - 96 - w, vh - 22 - h, vw - 96, vh - 22], c: [vw - 22 - w, 96, vw - 22, 96 + h] };
      // Covered area per slot; the first slot that covers nothing wins, otherwise the one that covers least.
      const covered = ([l, t, r, b]) => avoid.reduce((sum, a) => sum + Math.max(0, Math.min(r, a.right) - Math.max(l, a.left)) * Math.max(0, Math.min(b, a.bottom) - Math.max(t, a.top)), 0);
      const pick = Object.keys(slots).reduce((best, k) => (covered(slots[k]) < covered(slots[best]) ? k : best), "a");
      setPos(pick);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(place); };
    place();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(raf); };
  }, [visible]);

  // Custom events (lib/analytics) are sent only while GTM is actually running with consent.
  useEffect(() => {
    setAnalyticsOn(Boolean(loadTag && trackingHost && choice === "granted"));
  }, [loadTag, trackingHost, choice]);

  const decide = (value) => {
    saveConsent(value);
    setChoice(value);
    if (value === "granted") {
      grantAnalytics();
      setLoadTag(true); // no-op if GTM already loaded this page life: no duplicate page view
    } else {
      denyAnalytics();
    }
    close();
  };

  return (
    <>
      {loadTag && trackingHost && <GoogleTagManager gtmId={GTM_ID} />}
      {visible && (
        <section
          ref={card}
          className={`cc cc-pos-${pos} ${shown ? "show" : ""}`}
          role="region"
          aria-labelledby="cc-title"
          aria-describedby="cc-desc"
        >
          <h2 id="cc-title" className="cc-title">Your privacy matters</h2>
          <p id="cc-desc" className="cc-desc">
            I use analytics cookies to understand how visitors use this website and improve their experience. You can accept or reject them at any time.
          </p>
          {choice && (
            <p className="cc-status">Current choice: <b>{choice === "granted" ? "Accepted" : "Rejected"}</b></p>
          )}
          <div className="cc-actions">
            <button ref={firstBtn} type="button" className="cc-btn" onClick={() => decide("granted")} aria-pressed={choice === "granted"}>Accept</button>
            <button type="button" className="cc-btn" onClick={() => decide("denied")} aria-pressed={choice === "denied"}>Reject</button>
          </div>
          <Link href="/privacy-policy" className="cc-link">Privacy Policy</Link>
        </section>
      )}
    </>
  );
}
