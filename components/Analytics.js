"use client";

import { useEffect, useState } from "react";
import { GoogleTagManager } from "@next/third-parties/google";

// Google Tag Manager container. GA4 page views are configured inside this
// container, so the site loads only GTM and never a second gtag.js.
export const GTM_ID = "GTM-KPL5TRVK";

// Only the live custom domain is tracked: localhost, Vercel preview URLs and
// *.vercel.app aliases never load the tag.
const PRODUCTION_HOSTS = ["tariqriazdina.com", "www.tariqriazdina.com"];

export default function Analytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(PRODUCTION_HOSTS.includes(window.location.hostname));
  }, []);

  if (!enabled) return null;
  // Loads after hydration (next/script "afterInteractive"), so it does not block rendering.
  return <GoogleTagManager gtmId={GTM_ID} />;
}
