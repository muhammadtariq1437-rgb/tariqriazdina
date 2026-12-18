// Custom GA4 events. They are sent only while analytics is on: the visitor
// accepted, this is the production build and GTM has loaded on the live domain.
// Never pass personal information (names, emails, phone numbers, messages).
import { gtag } from "@/lib/consent";

export const ANALYTICS_EVENT = "trd:analytics";

export function analyticsOn() {
  return typeof window !== "undefined" && window.__trdAnalytics === true;
}

export function setAnalyticsOn(on) {
  if (window.__trdAnalytics === on) return;
  window.__trdAnalytics = on;
  window.dispatchEvent(new CustomEvent(ANALYTICS_EVENT, { detail: on }));
}

export function track(name, params = {}) {
  if (!analyticsOn()) return;
  gtag("event", name, params);
}
