// Extra conversion content per service page.
// proof: indexes into caseStudies (lib/content.js)
// pairs: internal links to related services, with the reason they work together.
export const serviceExtras = {
  "international-seo": {
    proof: [2, 0, 5],
    trust: "Clients ranking across the US, UK, UAE, Canada and Australia",
    steps: [
      { t: "Market selection", b: "We pick the countries with the highest revenue potential and size the search demand in each." },
      { t: "Structure & hreflang", b: "The right architecture and hreflang setup so every market gets its own page." },
      { t: "Localised content", b: "Pages written for how buyers in each country actually search and decide." },
      { t: "Local authority", b: "Market-specific links, mentions and listings that build trust country by country." },
    ],
    mid: { title: "Planning your next market? Let’s map it together.", cta: "Plan my international SEO" },
    pairs: [
      { slug: "generative-engine-optimization", why: "make sure AI assistants recommend you in every language" },
      { slug: "seo-audit", why: "check your current setup before expanding" },
      { slug: "local-seo", why: "win the map pack in each new city" },
    ],
  },
  "seo-consulting": {
    proof: [1, 5, 0],
    trust: "Senior strategy behind 3.1× more consultations for a US law firm",
    steps: [
      { t: "Discovery", b: "Your business model, buyers, competitors and the revenue goals SEO needs to serve." },
      { t: "Opportunity map", b: "The searches that bring buyers, sized and grouped by commercial value." },
      { t: "90-day roadmap", b: "Every task ranked by impact and effort, with clear owners and timelines." },
      { t: "Guided execution", b: "Regular strategy reviews that keep your team or agency focused on results." },
    ],
    mid: { title: "Ready for a strategy built around revenue?", cta: "Hire me as your SEO consultant" },
    pairs: [
      { slug: "seo-audit", why: "start with a full diagnosis" },
      { slug: "fractional-seo-strategist", why: "keep senior strategy in place every month" },
      { slug: "answer-engine-optimization", why: "add AI Overviews to the plan" },
    ],
  },
  "answer-engine-optimization": {
    proof: [0, 2, 1],
    trust: "Built for AI Overviews, featured snippets and voice answers",
    steps: [
      { t: "Question research", b: "Every question your buyers ask before they choose, from Google, forums and sales calls." },
      { t: "Answer-first pages", b: "Content structured so search engines can lift your answer directly." },
      { t: "Schema & entities", b: "Structured data and entity signals that make your expertise machine-readable." },
      { t: "Track & expand", b: "Monitor where you’re cited and keep expanding your answer coverage." },
    ],
    mid: { title: "Want Google to quote your business?", cta: "Get my AEO roadmap" },
    pairs: [
      { slug: "generative-engine-optimization", why: "extend your visibility to ChatGPT and Perplexity" },
      { slug: "seo-consulting", why: "fold AEO into a complete strategy" },
      { slug: "seo-audit", why: "find quick answer-placement wins" },
    ],
  },
  "generative-engine-optimization": {
    proof: [1, 0, 3],
    trust: "Visibility tracked across ChatGPT, Perplexity, Gemini and Copilot",
    steps: [
      { t: "AI visibility audit", b: "We test the prompts your buyers use and record exactly where you appear today." },
      { t: "Entity clarity", b: "Consistent, clear brand information across your site and the wider web." },
      { t: "Citation-ready content", b: "Pages and proof that AI models can confidently quote and recommend." },
      { t: "Trusted mentions", b: "Digital PR, reviews and listings on the sources AI tools rely on." },
    ],
    mid: { title: "Find out what AI says about your business.", cta: "Check my AI visibility" },
    pairs: [
      { slug: "answer-engine-optimization", why: "win Google’s AI Overviews too" },
      { slug: "international-seo", why: "be recommended in every market you serve" },
      { slug: "fractional-seo-strategist", why: "keep AI visibility growing every month" },
    ],
  },
  "local-seo": {
    proof: [3, 4, 5],
    trust: "#1 in the map pack across 5 cities for a Canadian remodeler",
    steps: [
      { t: "Local audit", b: "Your profile, citations, reviews and competitors in every city you serve." },
      { t: "Profile & pages", b: "Google Business Profile optimisation plus city and service-area pages." },
      { t: "Reviews & citations", b: "A simple system for genuine reviews and consistent listings everywhere." },
      { t: "Expand city by city", b: "Repeat what works in each new location, tracking calls by city." },
    ],
    mid: { title: "Want your phone ringing from every city you serve?", cta: "Win my local market" },
    pairs: [
      { slug: "seo-audit", why: "find your fastest local ranking wins" },
      { slug: "generative-engine-optimization", why: "get recommended when buyers ask AI for local options" },
      { slug: "fractional-seo-strategist", why: "manage growth across all your locations" },
    ],
  },
  "seo-audit": {
    proof: [0, 2, 3],
    trust: "Every finding explained in plain English, ranked by impact",
    steps: [
      { t: "Full crawl", b: "Your entire site crawled the way Google sees it, plus Search Console and analytics data." },
      { t: "AI visibility check", b: "How ChatGPT, Perplexity and Google’s AI currently describe your brand." },
      { t: "Prioritised plan", b: "Every opportunity ranked by impact, effort and revenue potential." },
      { t: "Walkthrough call", b: "We go through every finding together so your team knows exactly what to do." },
    ],
    mid: { title: "See exactly where your next growth will come from.", cta: "Request an SEO audit" },
    pairs: [
      { slug: "seo-consulting", why: "turn the findings into a full roadmap" },
      { slug: "fractional-seo-strategist", why: "have me lead the implementation" },
      { slug: "international-seo", why: "audit before launching in new markets" },
    ],
  },
  "fractional-seo-strategist": {
    proof: [5, 1, 0],
    trust: "2.4× more quote requests for a UK contractor in 10 months",
    steps: [
      { t: "Onboarding", b: "Audit, goals and tracking set up in the first weeks, so we measure what matters." },
      { t: "Quarterly roadmap", b: "Clear priorities for content, technical work and authority every quarter." },
      { t: "Hands-on leadership", b: "I guide your writers and developers directly and review the work." },
      { t: "Monthly review", b: "A clear report on leads and revenue, and the plan for next month." },
    ],
    mid: { title: "Bring senior SEO leadership into your business.", cta: "Hire a fractional SEO strategist" },
    pairs: [
      { slug: "seo-audit", why: "begin with a complete diagnosis" },
      { slug: "generative-engine-optimization", why: "AI visibility is built into every month" },
      { slug: "local-seo", why: "great for multi-location businesses" },
    ],
  },
};
