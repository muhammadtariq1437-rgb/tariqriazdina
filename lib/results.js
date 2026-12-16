// ─────────────────────────────────────────────────────────────
// Client results: ONE shared collection for the homepage, /results and
// /results/[slug]. Server-side only: never import this file from a
// "use client" component (pass the filtered records down as props instead).
//
// Publishing rule: only records with status "approved" are built in
// production. "pending" records appear only in previews (RESULTS_PREVIEW=1
// locally, or a Vercel preview deployment) with a visible "Pending" badge.
//
// Private material (raw exports, unredacted screenshots, contracts) belongs
// in /private, which is git-ignored and never imported here. Only redacted,
// approved images go in /public/results/<slug>/.
// ─────────────────────────────────────────────────────────────

/**
 * @typedef {"approved" | "pending"} Status
 * @typedef {{ name: boolean, logo: boolean, numbers: boolean, screenshots: boolean, quote: boolean }} Permissions
 * @typedef {{ label: string, value: string, baseline?: string, final?: string,
 *             definition?: string, period?: string, comparison?: string, source?: string }} Metric
 * @typedef {{ src: string, alt: string, caption: string, width: number, height: number,
 *             kind?: "before" | "after" | "evidence", date?: string }} Evidence
 * @typedef {{ platform: string, mode?: string, query: string, date: string, location?: string,
 *             language?: string, device?: string, position?: number,
 *             appearance: "ranked" | "mentioned" | "recommended" | "cited",
 *             linkedUrl?: string, evidence?: Evidence }} Appearance
 * @typedef {{ date: string, text: string }} Outcome
 *
 * @typedef {Object} ResultRecord
 * @property {string} slug
 * @property {Status} status
 * @property {boolean} [featured]
 * @property {Permissions} permissions
 * @property {string} client           Public name, or approved anonymous description
 * @property {string} [url]
 * @property {string} industry
 * @property {string} [geography]
 * @property {{ start?: string, end?: string, months?: number }} dates
 * @property {string[]} services       Service slugs from lib/services.js
 * @property {string} [summary]        One sentence: what I did
 * @property {string} [contribution]   My personal role
 * @property {string} [goal]
 * @property {string} [challenge]
 * @property {string[]} [actions]
 * @property {Metric} [headline]       Prominent outcome (hidden if missing)
 * @property {Metric[]} [metrics]
 * @property {Outcome[]} [outcomes]
 * @property {Appearance[]} [appearances]
 * @property {Evidence[]} [evidence]
 * @property {string} [limitations]
 * @property {{ text: string, by: string, approved: boolean }} [quote]
 * @property {string} [cta]
 * @property {string[]} [missing]      What is still needed before approval (preview only)
 */

const none = { name: false, logo: false, numbers: false, screenshots: false, quote: false };

/** @type {ResultRecord[]} */
const records = [
  {
    slug: "st-revolution",
    status: "pending",
    featured: true,
    permissions: { ...none, name: true },
    client: "ST Revolution",
    url: "https://strevolution.com/",
    industry: "Websites, SEO & AI search",
    dates: {},
    services: [],
    summary: "",
    // Preview-only placeholder so the evidence viewer can be reviewed.
    evidence: [{ src: "/results/_preview/evidence-placeholder.png", alt: "Placeholder image standing in for an approved, redacted screenshot", caption: "Placeholder for your approved screenshot", width: 1600, height: 1000, kind: "evidence" }],
    missing: [
      "Your relationship to ST Revolution and your personal role",
      "Industry, market, start and end dates",
      "Starting problem, goals and what you changed",
      "Baseline and final values, metric definitions, comparison periods and sources",
      "Search appearances: exact query, platform, mode, date, location, language, device, position, link and approved capture",
      "Permission to show name, logo, numbers and screenshots",
    ],
  },
  {
    slug: "mental-health-clinic-us",
    status: "pending",
    permissions: none,
    client: "Mental health and wellness clinic",
    industry: "Mental health & wellness",
    geography: "United States",
    dates: { months: 9 },
    services: [],
    headline: { label: "organic leads", value: "+212%" },
    missing: ["Evidence and metric definition for +212% organic leads", "Baseline, final values and comparison periods", "Dates, your role and actions", "Publication permission"],
  },
  {
    slug: "personal-injury-law-firm-us",
    status: "pending",
    permissions: none,
    client: "Personal injury law firm",
    industry: "Law firms",
    geography: "United States",
    dates: { months: 12 },
    services: [],
    headline: { label: "consultations", value: "3.1×" },
    missing: ["Evidence and metric definition for 3.1× consultations", "Baseline, final values and comparison periods", "Dates, your role and actions", "Publication permission"],
  },
  {
    slug: "real-estate-agency-uae",
    status: "pending",
    permissions: none,
    client: "Real estate agency",
    industry: "Real estate",
    geography: "United Arab Emirates",
    dates: { months: 8 },
    services: [],
    headline: { label: "organic traffic", value: "+168%" },
    missing: ["Evidence and source for +168% organic traffic", "Baseline, final values and comparison periods", "Dates, your role and actions", "Publication permission"],
  },
  {
    slug: "kitchen-bath-remodeler-canada",
    status: "pending",
    permissions: none,
    client: "Kitchen and bath remodeler",
    industry: "Home improvement",
    geography: "Canada",
    dates: { months: 6 },
    services: [],
    headline: { label: "map pack position in 5 cities", value: "#1" },
    missing: ["Which 5 cities, which queries, dates and device for the map pack #1 claim", "Map pack screenshots or rank-tracker exports", "Your role and actions", "Publication permission"],
  },
  {
    slug: "landscaping-company-australia",
    status: "pending",
    permissions: none,
    client: "Landscaping company",
    industry: "Landscaping",
    geography: "Australia",
    dates: { months: 7 },
    services: [],
    headline: { label: "calls from search", value: "+134%" },
    missing: ["Evidence and metric definition for +134% calls (GBP calls, call tracking?)", "Baseline, final values and comparison periods", "Dates, your role and actions", "Publication permission"],
  },
  {
    slug: "home-improvement-contractor-uk",
    status: "pending",
    permissions: none,
    client: "Home improvement contractor",
    industry: "Home improvement",
    geography: "United Kingdom",
    dates: { months: 10 },
    services: [],
    headline: { label: "quote requests", value: "2.4×" },
    missing: ["Evidence and metric definition for 2.4× quote requests", "Baseline, final values and comparison periods", "Dates, your role and actions", "Publication permission"],
  },
];

/** Previews show pending records; production builds never do. */
export const previewMode = process.env.RESULTS_PREVIEW === "1" || process.env.VERCEL_ENV === "preview";

const order = (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0);

/** Approved records only. Safe for sitemap, metadata and production. */
export function getPublishedResults() {
  return records.filter((r) => r.status === "approved").sort(order);
}

/** What this build may display: approved, plus pending in previews. */
export function getVisibleResults() {
  return records.filter((r) => r.status === "approved" || (previewMode && r.status === "pending")).sort(order);
}

export function getResult(slug) {
  return getVisibleResults().find((r) => r.slug === slug) || null;
}

/** Strip preview-only notes before a record leaves the server in production. */
export function toPublic(r) {
  const { missing, ...rest } = r;
  return previewMode ? r : rest;
}

/** Labels for filters. */
export const industryOf = (r) => r.industry;
