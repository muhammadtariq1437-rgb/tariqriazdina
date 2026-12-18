import { site } from "@/lib/site";
import { getPublishedResults } from "@/lib/results";
import { getPublishedPosts } from "@/lib/blog";

// Only approved case studies (and /results once one exists) and published posts (never drafts) are listed.
export default function sitemap() {
  const published = getPublishedResults();
  const posts = getPublishedPosts();
  const paths = ["", "/services", "/services/seo", "/services/local-seo", "/services/seo-audit", "/services/aeo", "/services/geo", "/about", "/contact", "/privacy-policy", ...(published.length ? ["/results", ...published.map((r) => `/results/${r.slug}`)] : []), ...(posts.length ? ["/blog", ...posts.map((p) => `/blog/${p.slug}`)] : [])];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }));
}
