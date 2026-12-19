"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";

const NS = "30min";

// Cal.com's official inline embed loader (app.cal.com/embed/embed.js).
function loadCal() {
  if (window.Cal) return;
  (function (C, A, L) {
    const p = (a, ar) => a.q.push(ar);
    const d = C.document;
    C.Cal = C.Cal || function () {
      const cal = C.Cal; const ar = arguments;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1]; api.q = api.q || [];
        if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");
}

/** Inline booking calendar. Falls back to a plain link if the embed can't load. */
export default function CalEmbed() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    loadCal();
    const Cal = window.Cal;
    if (!Cal.ns?.[NS]) Cal("init", NS, { origin: "https://app.cal.com" });
    Cal.ns[NS]("inline", { elementOrSelector: "#cal-inline", config: { layout: "month_view" }, calLink: site.calLink });
    Cal.ns[NS]("ui", { hideEventTypeDetails: false, layout: "month_view", cssVarsPerTheme: { light: { "cal-brand": "#5756A6" }, dark: { "cal-brand": "#B9B8F5" } } });
    // Confirmed bookings only (Cal.com reports them from inside the embed). No booking details are sent.
    if (!window.__trdCalBookingHook) {
      window.__trdCalBookingHook = true;
      let last = 0;
      const done = () => { if (Date.now() - last < 10000) return; last = Date.now(); track("booking_completed", { booking_source: "contact_page_calendar" }); };
      Cal.ns[NS]("on", { action: "bookingSuccessfulV2", callback: done });
      Cal.ns[NS]("on", { action: "bookingSuccessful", callback: done });
    }
    // If nothing has rendered after a while (blocked script, offline), show the fallback link.
    const t = setTimeout(() => { if (!document.querySelector("#cal-inline iframe")) setFailed(true); }, 9000);
    return () => clearTimeout(t);
  }, []);

  // Browsers don't apply :focus to a cross-origin iframe, so show the keyboard focus ring on
  // the calendar's wrapper while focus is inside the Cal.com frame.
  useEffect(() => {
    const box = document.getElementById("cal-inline");
    if (!box) return;
    const sync = () => setTimeout(() => box.classList.toggle("has-focus", !!document.activeElement?.closest?.("#cal-inline")), 0);
    window.addEventListener("blur", sync);
    window.addEventListener("focus", sync);
    document.addEventListener("focusin", sync);
    return () => { window.removeEventListener("blur", sync); window.removeEventListener("focus", sync); document.removeEventListener("focusin", sync); };
  }, []);
  return (
    <div className="cal-wrap">
      <div id="cal-inline" className="cal-inline" />
      <p className={`cal-fallback ${failed ? "show" : ""}`}>
        Calendar not loading? <a href={site.bookingUrl} className="link-u" target="_blank" rel="noopener noreferrer">Open it on Cal.com<span className="sr-only"> (opens in a new tab)</span></a>.
      </p>
    </div>
  );
}
