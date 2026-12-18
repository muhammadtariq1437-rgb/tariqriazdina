"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ANALYTICS_EVENT, analyticsOn, track } from "@/lib/analytics";

// Where on the page a link sits, without reading any of its text.
function linkLocation(el) {
  if (el.closest(".wa-float")) return "floating_button";
  if (el.closest(".sticky-cta")) return "sticky_bar";
  if (el.closest(".cc")) return "cookie_card";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  const sec = el.closest("section[id]");
  return sec ? `section_${sec.id}` : "main";
}

function viewEvent(path) {
  const svc = path.match(/^\/services\/(seo|local-seo|seo-audit|aeo|geo)\/?$/);
  if (svc) return ["service_view", { service_name: svc[1] }];
  const cs = path.match(/^\/results\/([a-z0-9-]+)\/?$/);
  if (cs) return ["case_study_view", { case_study: cs[1] }];
  return null;
}

/**
 * Conversion and content events for GA4 (page_view itself comes from the GA4 tag).
 * One delegated listener covers every booking, WhatsApp and email link, present and future.
 */
export default function AnalyticsEvents() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);
  const viewed = useRef(null);
  const calTouched = useRef(false);

  useEffect(() => {
    setOn(analyticsOn());
    const onChange = (e) => setOn(e.detail === true);
    window.addEventListener(ANALYTICS_EVENT, onChange);
    return () => window.removeEventListener(ANALYTICS_EVENT, onChange);
  }, []);

  // service_view / case_study_view: once per page view, and also for the
  // current page if the visitor accepts while on it.
  useEffect(() => {
    calTouched.current = false;
    if (!on || viewed.current === pathname) return;
    viewed.current = pathname;
    const ev = viewEvent(pathname);
    if (ev) track(...ev);
  }, [pathname, on]);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const loc = linkLocation(a);
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_click", { link_location: loc });
      else if (href.startsWith("mailto:")) track("email_click", { link_location: loc });
      else if (/^https?:\/\/(app\.)?cal\.com\//.test(href)) track("book_call_click", { link_location: loc });
    };
    // A click into the embedded calendar moves focus into its iframe and blurs the window.
    const onBlur = () => setTimeout(() => {
      const f = document.activeElement;
      if (!calTouched.current && f?.tagName === "IFRAME" && f.closest("#cal-inline")) {
        calTouched.current = true;
        track("calendar_interaction", { link_location: linkLocation(f) });
      }
    }, 0);
    document.addEventListener("click", onClick, true);
    window.addEventListener("blur", onBlur);
    return () => { document.removeEventListener("click", onClick, true); window.removeEventListener("blur", onBlur); };
  }, []);

  return null;
}
