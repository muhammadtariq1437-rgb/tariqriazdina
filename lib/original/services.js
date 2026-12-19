// All services live on one hub page (/services), grouped into three pillars.
// Each service gets its own section, anchor (#slug) and animation.

export const pillars = [
  {
    id: "rank", label: "Get found", title: "Rank where buyers search", text: "Own the results for the searches that bring customers, in every city and country you serve.",
    outcomes: ["More calls and enquiries from Google", "Top spots in Maps where you work", "A site Google can crawl, trust and rank"],
    ctas: [{ href: "/services/seo", label: "Explore SEO services" }],
  },
  {
    id: "answer", label: "Get recommended", title: "Become the answer AI gives", text: "Be the business Google’s AI Overviews, ChatGPT, Perplexity and Gemini name when buyers ask.",
    outcomes: ["Quoted in AI Overviews and AI Mode", "Recommended by ChatGPT, Gemini and Perplexity", "One clear brand story AI can trust"],
    ctas: [{ href: "/services/aeo", label: "Explore AEO" }, { href: "/services/geo", label: "Explore GEO" }],
  },
  {
    id: "lead", label: "Get direction", title: "Senior strategy, start to finish", text: "A clear plan and an experienced strategist steering every decision toward revenue.",
    outcomes: ["A 90-day roadmap ranked by revenue impact", "Senior guidance for your team or agency", "Monthly reviews of leads and revenue"],
    book: "Get my growth plan",
  },
];

export const services = [
  {
    slug: "local-seo",
    pillar: "rank",
    name: "Local SEO & Google Business Profile",
    short: "Top of the map pack in every city you serve.",
    headline: "Be the first name nearby buyers call.",
    body: "For clinics, law firms and home-service businesses, the map pack is where the phone rings. I build the profile, location pages, reviews and local signals that put you in the top three, city by city.",
    includes: ["Google Business Profile optimisation", "City and service-area pages", "Review growth system", "Citations and local listings", "Call tracking by location"],
    more: { pre: "See how this works for a family-owned contractor in", text: "the Mazzamuto Construction case study", href: "/results/mazzamuto-construction" },
    cta: "Win my local market",
  },
  {
    slug: "international-seo",
    pillar: "rank",
    name: "International SEO",
    short: "The right page, ranking in the right country.",
    headline: "Grow in every market you sell in.",
    body: "Each country searches in its own words. I set up the structure, hreflang and localised content so every market sees the page built for it, and every new country adds its own stream of buyers.",
    includes: ["Market and keyword research per country", "ccTLD, subfolder or subdomain plan", "hreflang implementation", "Localised content strategy", "Market-by-market reporting"],
    more: { pre: "Selling online across borders? Read", text: "the MindWorx Hypnosis case study", href: "/results/mindworx-hypnosis" },
    cta: "Plan my international growth",
  },
  {
    slug: "seo-audit",
    pillar: "rank",
    name: "Technical SEO & AI visibility audit",
    short: "Your biggest opportunities, ranked by impact.",
    headline: "Know exactly where your next growth comes from.",
    body: "A complete review of your technical health, content, authority and AI visibility, delivered as a clear action plan in plain English, with every recommendation ranked by impact.",
    includes: ["Crawl, indexation and Core Web Vitals", "Content and E-E-A-T review", "Schema and entity review", "AI visibility check", "Prioritised plan and walkthrough call"],
    more: { pre: "Curious who does the audit?", text: "Meet the strategist behind it", href: "/about" },
    page: { text: "See everything the audit covers", href: "/services/seo-audit" },
    cta: "Request my audit",
  },
  {
    slug: "answer-engine-optimization",
    pillar: "answer",
    name: "Answer Engine Optimization (AEO)",
    short: "Quoted in AI Overviews, snippets and voice answers.",
    headline: "Be the answer Google reads out.",
    body: "More searches are answered right on the results page. AEO structures your expertise so Google lifts your answer, names your business and sends the most informed buyers your way.",
    includes: ["Buyer question research", "Answer-first page structure", "Schema and structured data", "Featured snippet targeting", "AI Overview citation tracking"],
    more: { pre: "See AEO alongside websites and GEO in", text: "the ST Revolution case study", href: "/results/st-revolution" },
    cta: "Get my AEO roadmap",
  },
  {
    slug: "generative-engine-optimization",
    pillar: "answer",
    name: "Generative Engine Optimization (GEO)",
    short: "Recommended by ChatGPT, Perplexity and Gemini.",
    headline: "When buyers ask AI, it names you.",
    body: "Buyers now ask AI assistants for a shortlist and act on it. I build the brand signals, trusted mentions and citation-ready content that AI models rely on when they recommend a business.",
    includes: ["AI visibility benchmark across assistants", "Brand and entity clarity", "Citation-ready content", "Digital PR and trusted mentions", "Monthly AI share-of-voice tracking"],
    cta: "Check my AI visibility",
  },
  {
    slug: "seo-consulting",
    pillar: "lead",
    name: "SEO consulting & strategy",
    short: "A revenue-first roadmap your team can run.",
    headline: "One clear plan. Every task ranked by impact.",
    body: "I map the searches that bring buyers, size the opportunity and hand your team or agency a 90-day roadmap with clear priorities, owners and timelines, then keep it on course.",
    includes: ["Business and competitor deep-dive", "Revenue-focused opportunity map", "90-day roadmap", "Team and agency briefs", "Strategy reviews"],
    cta: "Hire me as your consultant",
  },
  {
    slug: "fractional-seo-strategist",
    pillar: "lead",
    name: "Fractional SEO strategist",
    short: "Senior SEO leadership, every month.",
    headline: "A senior SEO lead on your team, part-time.",
    body: "I own your organic growth month to month: setting direction, guiding writers and developers and reporting on leads and revenue. You work with me directly, with AEO and GEO built into everything.",
    includes: ["Quarterly roadmaps", "Hands-on guidance for your team", "Technical, content and authority priorities", "AEO and GEO built in", "Monthly leads and revenue review"],
    cta: "Hire me as your strategist",
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

export const engagements = [
  {
    tag: "Start here",
    name: "Audit & roadmap",
    role: "One-time engagement",
    desc: "A full SEO and AI visibility audit, turned into a prioritised 90-day plan.",
    points: ["Technical, content and authority review", "AI visibility benchmark", "90-day roadmap", "Walkthrough call"],
    cta: "Request an audit",
  },
  {
    tag: "Most chosen",
    name: "Fractional strategist",
    role: "Monthly partnership",
    desc: "Senior SEO leadership inside your business, focused on leads and revenue.",
    points: ["Quarterly roadmaps", "Hands-on team guidance", "AEO & GEO built in", "Direct access to me"],
    cta: "Hire me as your strategist",
    featured: true,
  },
  {
    tag: "Project",
    name: "Strategy consulting",
    role: "Defined goal",
    desc: "Focused strategy for a launch, a migration, a new market or a growth push.",
    points: ["Opportunity map", "Roadmap and briefs", "Team or agency guidance", "Strategy reviews"],
    cta: "Hire me as your consultant",
  },
];
