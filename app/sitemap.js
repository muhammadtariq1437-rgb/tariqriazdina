import { site } from "@/lib/site";
import { services } from "@/lib/services";
export default function sitemap() {
  const paths = ["", "/about", "/services", "/case-studies", "/contact", ...services.map((s) => `/services/${s.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }));
}
