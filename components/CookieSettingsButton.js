"use client";

import { OPEN_EVENT } from "@/lib/consent";

/** Footer link that reopens the cookie consent card. */
export default function CookieSettingsButton({ className = "" }) {
  return (
    <button
      type="button"
      className={`linklike ${className}`}
      onClick={(e) => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { trigger: e.currentTarget } }))}
    >
      Cookie settings
    </button>
  );
}
