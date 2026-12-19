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

/** Primary sources, cited beside the claims they support. `updated` is the date the page itself shows, if any. */
export const sources = {
  "gbp-ranking": { title: "Tips to improve your local ranking on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7091" },
  "gbp-guidelines": { title: "Guidelines for representing your business on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/3038177" },
  "gbp-category": { title: "Manage your business category", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7249669" },
  "gbp-servicearea": { title: "Manage your service areas for service-area & hybrid businesses", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/9157481" },
  "gbp-services": { title: "Manage your services on your Business Profile", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/9455399" },
  "gbp-special-hours": { title: "How to set Special hours", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/6303076" },
  "gbp-verify": { title: "Verify your business on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7107242" },
  "gbp-photoguide": { title: "Tips for business-specific photos on your Business Profile", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/6123536" },
  "gbp-photos": { title: "Manage your Business Profile photos & videos", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/6103862" },
  "gbp-reviews": { title: "Tips to get more reviews", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/3474122" },
  "maps-contrib": { title: "Prohibited & restricted content", publisher: "Maps user-contributed content policy", url: "https://support.google.com/contributionpolicy/answer/7400114" },
  "gbp-perf": { title: "Understand your Business Profile performance & insights", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/9918094" },
  "gs-ai": { title: "Optimizing your website for generative AI features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", updated: "2026-12-02" },
  "gs-snippets": { title: "Featured snippets and your website", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/featured-snippets", updated: "2025-12-10" },
  "gs-sd-intro": { title: "Introduction to structured data markup in Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data", updated: "2025-12-10" },
  "gs-sd-policies": { title: "General structured data guidelines", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies", updated: "2026-07-10" },
  "gs-article": { title: "Article structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/article", updated: "2026-09-08" },
  "gs-helpful": { title: "Creating helpful, reliable, people-first content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content", updated: "2026-10-05" },
  "gs-genai": { title: "Google Search’s guidance on using generative AI content on your website", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content", updated: "2026-12-01" },
  "gs-links": { title: "Link best practices for Google", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable", updated: "2025-12-10" },
  "sc-perf": { title: "Performance report (Search results)", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" },
  "oai-search": { title: "Searching the web with ChatGPT", publisher: "OpenAI Help Center", url: "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt" },
  "oai-bots": { title: "Overview of OpenAI crawlers", publisher: "OpenAI Platform docs", url: "https://developers.openai.com/api/docs/bots" },
  "gemini-sources": { title: "View related sources from Gemini Apps", publisher: "Gemini Apps Help", url: "https://support.google.com/gemini/answer/14143489" },
  "pplx-how": { title: "How does Perplexity work?", publisher: "Perplexity Help Center", url: "https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work" },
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
    summary: "A self-audit for owners: what to check before you edit, which fixes you control, what distance decides, and how to record a dated baseline for calls, clicks and directions.",
    goal: "Audit your own Business Profile and measure whether the changes helped.",
    published: "2026-12-19",
    updated: null,
    drafted: "2026-12-18",
    readMinutes: 12,
    image: { stem: "/images/blog/google-business-profile-optimization-checklist", width: 1600, height: 900, alt: "A storefront map pin on a simple street map beside a completed checklist." },
    ogImage: { url: "/images/blog/google-business-profile-optimization-checklist-social.jpg", width: 1200, height: 630, alt: "A storefront map pin on a simple street map beside a completed checklist." },
    toc: [
      ["before-editing", "What to check before editing"],
      ["relevance-distance-prominence", "Relevance, distance and prominence"],
      ["categories-services-hours", "Categories, services, hours and service areas"],
      ["photos-reviews", "Photos and genuine reviews"],
      ["did-it-help", "Whether the changes helped"],
      ["more-questions", "Two common questions"],
      ["checklist", "Printable checklist"],
    ],
    sources: ["gbp-guidelines", "gbp-verify", "gbp-ranking", "gbp-category", "gbp-services", "gbp-servicearea", "gbp-special-hours", "gbp-photos", "gbp-photoguide", "gbp-reviews", "maps-contrib", "gbp-perf", "gs-genai"],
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
    description: "Learn how an AI mention differs from a citation and run a three-platform test to check whether linked sources support an answer.",
    summary: "How AI search tools find, use and link to pages, and a repeatable worksheet for checking one question in ChatGPT, Gemini and Perplexity without guessing.",
    goal: "Observe and record AI citations with a method someone else could repeat.",
    published: "2026-12-19",
    updated: null,
    drafted: "2026-12-18",
    readMinutes: 11,
    image: { stem: "/images/blog/generative-engine-optimization", width: 1600, height: 900, alt: "A source page linked to a numbered citation in an AI answer." },
    ogImage: { url: "/images/blog/generative-engine-optimization-social.jpg", width: 1200, height: 630, alt: "A source page linked to a numbered citation in an AI answer." },
    toc: [
      ["what-is-geo", "What GEO means"],
      ["discovery-retrieval-citation", "Discovery, retrieval and citation"],
      ["easy-to-verify", "Claims that are easy to verify"],
      ["three-tools", "Comparing three AI tools"],
      ["what-results-show", "What the results can tell you"],
      ["more-questions", "Two common questions"],
      ["worksheet", "Citation worksheet"],
    ],
    sources: ["gs-ai", "geo-paper", "oai-bots", "oai-search", "gemini-sources", "pplx-how", "pplx-bots", "gs-links", "gs-genai"],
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
    description: "Compare real before-and-after passages, learn when to use a table or steps, and see what structured data can and cannot accomplish.",
    summary: "A worked edit of a real passage from this site, the difference between featured snippets and AI Overviews, a format decision table and an editing checklist.",
    goal: "Rewrite one of your own answers and check whether readers find it clearer.",
    published: "2026-12-19",
    updated: null,
    drafted: "2026-12-18",
    readMinutes: 12,
    image: { stem: "/images/blog/answer-engine-optimization", width: 1600, height: 900, alt: "A reader’s question with a short, highlighted answer directly beneath it." },
    ogImage: { url: "/images/blog/answer-engine-optimization-social.jpg", width: 1200, height: 630, alt: "A reader’s question with a short, highlighted answer directly beneath it." },
    toc: [
      ["aeo-seo-geo", "How AEO differs from SEO and GEO"],
      ["snippets-vs-overviews", "Featured snippets and AI Overviews"],
      ["rewrite", "A worked rewrite, with edits shown"],
      ["format", "Paragraph, list or table"],
      ["check", "Checking whether it helps"],
      ["more-questions", "Two common questions"],
      ["editing-checklist", "Editing checklist"],
    ],
    sources: ["gs-ai", "gs-snippets", "gs-sd-intro", "gs-sd-policies", "gs-article", "sc-perf", "gs-helpful", "gs-genai"],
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
