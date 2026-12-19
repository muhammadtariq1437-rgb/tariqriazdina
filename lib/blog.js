// ─────────────────────────────────────────────────────────────
// Blog registry. Each post's text lives in components/posts/<slug>.js.
//
// status: "draft"     → built only on preview deployments (or BLOG_PREVIEW=1),
//                       marked noindex and shown with a draft banner.
//                       Never in production pages, the sitemap or related links.
//         "published" → built everywhere and listed in the sitemap.
//
// Slugs are permanent. To publish: set status, published (YYYY-MM-DD),
// recheck every source and update `checked`.
// Only change `updated` for a substantive revision.
// Images: `image.stem` + .avif/.webp (1600×900) and -800.avif/-800.webp (800×450);
// `ogImage` is the 1200×630 JPEG for social previews. Rebuild with scripts/build-blog-images.mjs.
// ─────────────────────────────────────────────────────────────

export const blogPreview = process.env.BLOG_PREVIEW === "1" || process.env.VERCEL_ENV === "preview";

/** Primary sources behind factual or changing claims, linked once in the text and listed under each post. `updated` is the date the page itself shows, if any. */
export const sources = {
  "gbp-ranking": { title: "Tips to improve your local ranking on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7091" },
  "gbp-guidelines": { title: "Guidelines for representing your business on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/3038177" },
  "gbp-servicearea": { title: "Manage your service areas for service-area & hybrid businesses", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/9157481" },
  "maps-contrib": { title: "Prohibited & restricted content", publisher: "Maps user-contributed content policy", url: "https://support.google.com/contributionpolicy/answer/7400114" },
  "gs-ai": { title: "Optimizing your website for generative AI features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", updated: "2026-12-02" },
  "gs-snippets": { title: "Featured snippets and your website", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/featured-snippets", updated: "2025-12-10" },
  "gs-sd-policies": { title: "General structured data guidelines", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies", updated: "2026-07-10" },
  "oai-bots": { title: "Overview of OpenAI crawlers", publisher: "OpenAI Platform docs", url: "https://developers.openai.com/api/docs/bots" },
  "pplx-bots": { title: "Perplexity Crawlers", publisher: "Perplexity docs", url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers" },
  "geo-paper": { title: "GEO: Generative Engine Optimization (Aggarwal et al., KDD 2024)", publisher: "arXiv:2311.09735", url: "https://arxiv.org/abs/2311.09735", updated: "2024-06-28" },
};

/** Date every source above was last opened and checked against the text. */
export const SOURCES_CHECKED = "2026-12-19";

const posts = [
  {
    slug: "google-business-profile-optimization-checklist",
    status: "published",
    h1: "Google Business Profile Optimization: A Complete Step-by-Step Checklist for 2027",
    titleTag: "Google Business Profile Optimization Checklist for 2027",
    description: "Check your categories, service areas, photos and reviews, then use a printable checklist to track changes in Google Search and Maps.",
    summary: "What to fix on your profile and in what order, what you can and can’t control in local rankings, and how to tell whether your changes brought more calls, clicks and directions.",
    goal: "Audit your own Business Profile and measure whether the changes helped.",
    published: "2026-12-19",
    updated: null,
    drafted: "2026-12-18",
    readMinutes: 10,
    image: { stem: "/images/blog/google-business-profile-optimization-checklist", width: 1600, height: 900, alt: "A storefront map pin on a simple street map beside a completed checklist." },
    ogImage: { url: "/images/blog/google-business-profile-optimization-checklist-social.jpg", width: 1200, height: 630, alt: "A storefront map pin on a simple street map beside a completed checklist." },
    toc: [
      ["start-with-setup", "Start with the setup"],
      ["how-local-ranking-works", "How Google decides who shows up"],
      ["business-details", "Get the business details right"],
      ["photos-reviews", "Photos and reviews"],
      ["measure", "Measure before and after"],
      ["more-questions", "Two questions owners ask"],
      ["checklist", "Printable checklist"],
    ],
    sources: ["gbp-guidelines", "gbp-ranking", "gbp-servicearea", "maps-contrib"],
    downloads: [
      { href: "/downloads/google-business-profile-checklist.pdf", label: "Printable checklist (PDF, 2 pages)" },
      { href: "/downloads/google-business-profile-tracking-sheet.csv", label: "Before-and-after tracking sheet (CSV)" },
    ],
    related: ["answer-engine-optimization", "generative-engine-optimization"],
  },
  {
    slug: "generative-engine-optimization",
    status: "published",
    h1: "What Is Generative Engine Optimization (GEO)? How AI Search Engines Discover, Understand and Cite Content",
    titleTag: "What Is Generative Engine Optimization (GEO)?",
    description: "How AI search tools find and cite pages, what makes your content easy to cite, and a simple test to check what ChatGPT, Gemini and Perplexity say.",
    summary: "How ChatGPT, Gemini, Perplexity and AI Overviews find and cite pages, what makes your content easy to cite, and a one-hour test to see where you stand.",
    goal: "Observe and record AI citations with a method someone else could repeat.",
    published: "2026-12-19",
    updated: null,
    drafted: "2026-12-18",
    readMinutes: 8,
    image: { stem: "/images/blog/generative-engine-optimization", width: 1600, height: 900, alt: "A source page linked to a numbered citation in an AI answer." },
    ogImage: { url: "/images/blog/generative-engine-optimization-social.jpg", width: 1200, height: 630, alt: "A source page linked to a numbered citation in an AI answer." },
    toc: [
      ["what-is-geo", "What GEO means"],
      ["discovery-retrieval-citation", "How AI tools find, use and cite pages"],
      ["easy-to-verify", "What makes content easy to cite"],
      ["three-tools", "Check one question across three tools"],
      ["what-results-show", "What the results tell you"],
      ["more-questions", "Two questions owners ask"],
      ["worksheet", "Citation worksheet"],
    ],
    sources: ["geo-paper", "gs-ai", "oai-bots", "pplx-bots"],
    downloads: [
      { href: "/downloads/ai-citation-worksheet.csv", label: "Citation worksheet (CSV)" },
      { href: "/downloads/ai-citation-worksheet.pdf", label: "Citation worksheet and instructions (PDF, 2 pages)" },
    ],
    related: ["answer-engine-optimization", "google-business-profile-optimization-checklist"],
  },
  {
    slug: "answer-engine-optimization",
    status: "published",
    h1: "What Is Answer Engine Optimization (AEO)? A Practical Guide with Real Examples",
    titleTag: "What Is Answer Engine Optimization (AEO)? Examples",
    description: "A real answer rewritten edit by edit, how featured snippets and AI Overviews differ, when to use a list or table, and what schema can and can’t do.",
    summary: "A real answer from this site rewritten edit by edit, how featured snippets and AI Overviews differ, when to use a paragraph, list or table, and an editing checklist.",
    goal: "Rewrite one of your own answers and check whether readers find it clearer.",
    published: "2026-12-19",
    updated: null,
    drafted: "2026-12-18",
    readMinutes: 9,
    image: { stem: "/images/blog/answer-engine-optimization", width: 1600, height: 900, alt: "A reader’s question with a short, highlighted answer directly beneath it." },
    ogImage: { url: "/images/blog/answer-engine-optimization-social.jpg", width: 1200, height: 630, alt: "A reader’s question with a short, highlighted answer directly beneath it." },
    toc: [
      ["aeo-seo-geo", "How AEO differs from SEO and GEO"],
      ["snippets-vs-overviews", "Featured snippets and AI Overviews"],
      ["rewrite", "A real rewrite, with every edit explained"],
      ["format", "Paragraph, list or table?"],
      ["check", "How to tell if the rewrite helped"],
      ["more-questions", "Two questions owners ask"],
      ["editing-checklist", "Editing checklist"],
    ],
    sources: ["gs-ai", "gs-snippets", "gs-sd-policies"],
    downloads: [{ href: "/downloads/answer-editing-checklist.pdf", label: "Answer editing checklist (PDF, 1 page)" }],
    related: ["generative-engine-optimization", "google-business-profile-optimization-checklist"],
  },
];

const isVisible = (p) => p.status === "published" || (blogPreview && p.status === "draft");
const newest = (a, b) => (b.published || b.drafted).localeCompare(a.published || a.drafted);

/** Published posts only: safe for the sitemap and production. */
export function getPublishedPosts() {
  return posts.filter((p) => p.status === "published").sort(newest);
}

/** What this build may show: published, plus drafts on previews. */
export function getVisiblePosts() {
  return posts.filter(isVisible).sort(newest);
}

export function getPost(slug) {
  return getVisiblePosts().find((p) => p.slug === slug) || null;
}

/** Link target for another page, or null when the post isn't visible in this build. */
export function postHref(slug) {
  return getPost(slug) ? `/blog/${slug}` : null;
}

export function fmtDate(iso) {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
