import SearchShowcase from "./SearchShowcase";
import { AuditReport, EntityGraph, MarketMap, PhotoMonthly, Roadmap } from "./Illustrations";

// The services hub mixes formats: two animated showcases, the rest
// illustrations or a photo, so no two sections look alike.
const visuals = {
  "local-seo": () => <SearchShowcase set="local-seo" compact label="Local SEO in action" />,
  "international-seo": () => <MarketMap />,
  "seo-audit": () => <AuditReport />,
  "answer-engine-optimization": () => <SearchShowcase set="answer-engine-optimization" compact label="AEO in action" />,
  "generative-engine-optimization": () => <EntityGraph />,
  "seo-consulting": () => <Roadmap />,
  "fractional-seo-strategist": () => <PhotoMonthly />,
};

export default function ServiceVisual({ slug }) {
  const V = visuals[slug];
  return V ? <V /> : null;
}
