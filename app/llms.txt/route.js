// /llms.txt: a short Markdown guide to this site for AI tools, following the
// llms.txt proposal (https://llmstxt.org/). Built from the same data as the
// pages, so it lists only published work, guides and resources.
import { site, profiles } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";
import { getPublishedResults } from "@/lib/results";
import { projectCard } from "@/lib/caseStudies";

export const dynamic = "force-static";

const u = (path) => `${site.url}${path}`;

const services = [
  ["/services", "Services overview", "All services and the ways to work together: a one-time audit, monthly SEO leadership or project consulting."],
  ["/services/seo", "SEO", "Technical SEO, content and authority for the searches that bring customers."],
  ["/services/local-seo", "Local SEO and Google Business Profile", "Google Maps and local search visibility in the areas a business serves."],
  ["/services/seo-audit", "SEO and AI visibility audit", "A review of technical health, content, authority and AI visibility, turned into a prioritized plan."],
  ["/services/aeo", "Answer Engine Optimization (AEO)", "Content structured so Google’s AI Overviews, AI Mode and featured snippets can use it as a direct answer."],
  ["/services/geo", "Generative Engine Optimization (GEO)", "Brand, entity and content work for how ChatGPT, Gemini and Perplexity describe and cite a business."],
];

function build() {
  const results = getPublishedResults();
  const posts = getPublishedPosts();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is an SEO, Local SEO, AEO and GEO consultant. He helps service businesses get found on Google Search and Maps and described accurately by AI search tools such as ChatGPT, Gemini, Perplexity and Google’s AI Overviews.`,
    "",
    "He works with clinics, health and wellness brands, law firms, real estate, construction and home-service businesses, and also owns and leads search strategy at ST Revolution, a digital growth agency.",
    "",
    "## Services",
    "",
    ...services.map(([path, name, desc]) => `- [${name}](${u(path)}): ${desc}`),
    "",
    "## About and selected work",
    "",
    `- [About ${site.name}](${u("/about")}): Background, approach and how he works with clients.`,
    `- [Selected Work](${u("/results")}): Projects on Google and in AI search, with each project’s relationship stated.`,
    ...results.map((r) => {
      const rel = projectCard[r.slug]?.relation === "My agency" ? `${site.name}’s own agency` : "Client project";
      return `- [${r.client} case study](${u(`/results/${r.slug}`)}): ${rel}. ${r.summary}`;
    }),
    "",
    "## Guides",
    "",
    ...posts.map((p) => `- [${p.h1}](${u(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "## Resources",
    "",
    ...posts.flatMap((p) => (p.downloads || []).map((d) => `- [${d.label}](${u(d.href)}): From “${p.h1.includes("?") ? `${p.h1.split("?")[0]}?` : p.titleTag.replace(/ for 2027$/, "")}”.`)),
    "",
    "## Contact",
    "",
    `- [Contact page](${u("/contact")}): Inquiry form, email and WhatsApp.`,
    `- [Book a free 30-minute call](${site.bookingUrl}): Booking calendar on Cal.com.`,
    `- Email: ${site.email}`,
    ...profiles.map((s) => `- [${s.label}](${s.href})`),
    "",
    "## Optional",
    "",
    `- [Blog](${u("/blog")}): All published guides.`,
    `- [Privacy Policy](${u("/privacy-policy")}): How the site handles analytics and inquiries.`,
    `- [Sitemap](${u("/sitemap.xml")}): Every public page.`,
    "",
  ];
  return lines.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
