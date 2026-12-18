// Cookie consent for analytics (Google Consent Mode v2, Basic mode).
// Nothing from Google loads until a visitor accepts.

export const GTM_ID = "GTM-KPL5TRVK";        // Google Tag Manager container
export const GA4_ID = "G-MXRL246R4Z";        // GA4 tag inside that container

// Bump CONSENT_VERSION when tracking materially changes: everyone is asked again.
export const CONSENT_VERSION = 1;
export const CONSENT_KEY = "trd-consent";
export const CONSENT_MAX_AGE_MS = 183 * 24 * 60 * 60 * 1000; // ~6 months
export const OPEN_EVENT = "trd:open-cookie-settings";

// Analytics only runs on the live custom domain.
export const PRODUCTION_HOSTS = ["tariqriazdina.com", "www.tariqriazdina.com"];

/** "granted" | "denied" | null (no valid decision: ask). */
export function readConsent() {
  try {
    const rec = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
    if (!rec || rec.v !== CONSENT_VERSION || typeof rec.ts !== "number") return null;
    if (Date.now() - rec.ts > CONSENT_MAX_AGE_MS) return null;
    return rec.choice === "granted" || rec.choice === "denied" ? rec.choice : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: CONSENT_VERSION, choice, ts: Date.now() }));
  } catch {
    /* storage blocked: the choice still applies for this page view */
  }
}

export function gtag() {
  window.dataLayer = window.dataLayer || [];
  // Consent Mode reads the Arguments object, exactly as Google's snippet pushes it.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

const DENIED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };

export function setDefaultConsent() {
  if (window.__trdConsentDefault) return;
  window.__trdConsentDefault = true;
  gtag("consent", "default", DENIED);
}

/** Accept: analytics only. Advertising signals stay denied. */
export function grantAnalytics() {
  setDefaultConsent();
  delete window[`ga-disable-${GA4_ID}`];
  gtag("consent", "update", { analytics_storage: "granted" });
}

/** Reject or withdraw: stop GA4 sending anything and remove its first-party cookies. */
export function denyAnalytics() {
  setDefaultConsent();
  window[`ga-disable-${GA4_ID}`] = true;
  gtag("consent", "update", DENIED);
  clearAnalyticsCookies();
}

export function clearAnalyticsCookies() {
  const host = location.hostname;
  const parts = host.split(".");
  const domains = ["", host, `.${host}`];
  for (let i = 1; i < parts.length - 1; i++) domains.push(`.${parts.slice(i).join(".")}`);
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) return;
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}
