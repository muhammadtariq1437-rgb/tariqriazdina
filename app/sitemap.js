import { site } from "@/lib/site";
import { getPublishedResults } from "@/lib/results";
import { getPublishedPosts } from "@/lib/blog";

// lastModified is the date a page's visible content last changed in a
// substantive way (copy, sections, offers, evidence), taken from the commit
// history. Metadata-only, styling and accessibility-attribute edits do not
// count. Update a date here only when that page's content really changes.
// A page with no reliable date is listed without lastModified.
const CONTENT_UPDATED = {
  "": "2026-12-19",
  "/services": "2026-12-19",
  "/services/seo": "2026-12-19",
  "/services/local-seo": "2026-12-18",
  "/services/seo-audit": "2026-12-18",
  "/services/aeo": "2026-12-19",
  "/services/geo": "2026-12-19",
  "/about": "2026-12-19",
  "/contact": "2026-12-18",
  "/privacy-policy": "2026-12-18",
  "/results": "2026-12-19",
  "/results/st-revolution": "2026-12-18",
  "/results/mindworx-hypnosis": "2026-12-18",
  "/results/mazzamuto-construction": "2026-12-18",
};

// Only approved case studies (and /results once one exists) and published posts (never drafts) are listed.
export default function sitemap() {
  const published = getPublishedResults();
  const posts = getPublishedPosts();
  const postDate = (p) => p.updated || p.published || null;
  const dates = { ...CONTENT_UPDATED };
  posts.forEach((p) => { dates[`/blog/${p.slug}`] = postDate(p); });
  // The blog index changes when a post is published or revised.
  const newest = posts.map(postDate).filter(Boolean).sort().pop();
  if (newest) dates["/blog"] = newest;
  const paths = ["", "/services", "/services/seo", "/services/local-seo", "/services/seo-audit", "/services/aeo", "/services/geo", "/about", "/contact", "/privacy-policy", ...(published.length ? ["/results", ...published.map((r) => `/results/${r.slug}`)] : []), ...(posts.length ? ["/blog", ...posts.map((p) => `/blog/${p.slug}`)] : [])];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    ...(dates[p] ? { lastModified: dates[p] } : {}),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
