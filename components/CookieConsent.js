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

  // The bar spans the bottom of the screen. While it shows, its height is
  // published as --cc-h so the floating buttons sit above it and the end of the
  // page can still be scrolled clear of it.
  useEffect(() => {
    const root = document.documentElement;
    const el = card.current;
    if (!visible || !el) return;
    const set = () => root.style.setProperty("--cc-h", `${el.offsetHeight}px`);
    set();
    root.classList.add("cc-open");
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(set) : null;
    ro?.observe(el);
    return () => { ro?.disconnect(); root.classList.remove("cc-open"); root.style.removeProperty("--cc-h"); };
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
          className={`cc ${shown ? "show" : ""}`}
          role="region"
          aria-labelledby="cc-title"
          aria-describedby="cc-desc"
        >
          <div className="cc-inner">
            <div className="cc-text">
              <h2 id="cc-title" className="cc-title">Your privacy matters.</h2>{" "}
              <p id="cc-desc" className="cc-desc">
                <span className="cc-long">I use analytics cookies to understand how visitors use this website and improve their experience. You can accept or reject them at any time.</span>
                <span className="cc-short">I use analytics cookies to improve this website.</span>
              </p>{" "}
              <Link href="/privacy-policy" className="cc-link">Privacy Policy</Link>
              {choice && (
                <span className="cc-status"> · Current choice: <b>{choice === "granted" ? "Accepted" : "Rejected"}</b></span>
              )}
            </div>
            <div className="cc-actions">
              <button ref={firstBtn} type="button" className="cc-btn" onClick={() => decide("granted")} aria-pressed={choice === "granted"}>Accept</button>
              <button type="button" className="cc-btn" onClick={() => decide("denied")} aria-pressed={choice === "denied"}>Reject</button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
