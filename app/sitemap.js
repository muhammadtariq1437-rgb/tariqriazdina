import { site } from "@/lib/site";
import { getPublishedResults } from "@/lib/results";

// Only approved case studies (and /results once one exists) are listed.
export default function sitemap() {
  const published = getPublishedResults();
  const paths = ["", "/services", "/services/seo", "/services/local-seo", "/services/seo-audit", "/services/aeo", "/services/geo", "/about", "/contact", "/privacy-policy", ...(published.length ? ["/results", ...published.map((r) => `/results/${r.slug}`)] : [])];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }));
}
