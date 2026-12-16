"use client";
import SearchShowcase from "./SearchShowcase";

// Every service shows its own search showcase: its own buyer questions,
// platforms, project appearances and colour theme (see lib/showcase.js).
const labels = {
  "local-seo": "Local SEO in action",
  "international-seo": "International SEO in action",
  "seo-audit": "SEO audit in action",
  "answer-engine-optimization": "AEO in action",
  "generative-engine-optimization": "GEO in action",
  "seo-consulting": "SEO strategy in action",
  "fractional-seo-strategist": "Ongoing SEO leadership in action",
};

export default function ServiceVisual({ slug, caseStudies = [] }) {
  if (!labels[slug]) return null;
  return <SearchShowcase set={slug} compact caseStudies={caseStudies} label={labels[slug]} />;
}
