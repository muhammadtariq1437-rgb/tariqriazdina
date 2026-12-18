// All services live on one hub page (/services), grouped into three pillars.
// Each service gets its own section, anchor (#slug) and animation. Local SEO
// and the audit also have their own pages (page: …); the anchors stay so
// older links keep working.

export const pillars = [
  {
    id: "rank", label: "Get found", q: "How do I get found for the services I sell?", title: "Rank where buyers search", text: "Improve visibility for the services you sell, in the areas and countries you serve.",
    outcomes: ["More calls and inquiries from Google", "Stronger Maps visibility where you work", "A site Google can crawl, trust and rank"],
    ctas: [{ href: "/services/seo", label: "Explore SEO services" }, { href: "/services/local-seo", label: "Explore local SEO" }],
  },
  {
    id: "answer", label: "Get recommended", q: "How do I become easier for AI to quote?", title: "Be easier for AI to quote", text: "Make your business easier for Google’s AI Overviews, ChatGPT, Perplexity and Gemini to find, verify and mention.",
    outcomes: ["Answers structured for AI Overviews and AI Mode", "Clear, consistent facts for ChatGPT, Gemini and Perplexity", "One clear brand story AI can check"],
    ctas: [{ href: "/services/aeo", label: "Explore AEO" }, { href: "/services/geo", label: "Explore GEO" }],
  },
  {
    id: "lead", label: "Get direction", q: "Who steers the plan from start to finish?", title: "Senior strategy, start to finish", text: "A clear plan and an experienced strategist steering each decision toward calls and inquiries.",
    outcomes: ["A 90-day roadmap ranked by business impact", "Senior guidance for your team or agency", "Monthly reviews of calls and inquiries"],
    ctas: [{ href: "/services/seo-audit", label: "Explore the audit" }],
  },
];

export const services = [
  {
    slug: "local-seo",
    pillar: "rank",
    page: "/services/local-seo",
    name: "Local SEO & Google Business Profile",
    short: "Stronger Maps visibility in the areas you serve.",
    headline: "Be easier to choose for nearby buyers.",
    body: "For clinics, law firms and home-service businesses, the map pack is often where the phone rings. I work on the profile, location pages, reviews and local signals that help you compete there, area by area.",
    includes: ["Google Business Profile optimization", "City and service-area pages", "Review request process", "Citations and local listings", "Call tracking by location"],
    more: { pre: "See how this works for a family-owned contractor in", text: "the Mazzamuto Construction project", href: "/results/mazzamuto-construction" },
    cta: "Win my local market",
  },
  {
    slug: "international-seo",
    pillar: "rank",
    name: "International SEO",
    short: "The right page, ranking in the right country.",
    headline: "Grow in the markets you sell in.",
    body: "Each country searches in its own words. I set up the structure, hreflang and localized content so each market sees the page built for it.",
    includes: ["Market and keyword research per country", "ccTLD, subfolder or subdomain plan", "hreflang implementation", "Localized content strategy", "Market-by-market reporting"],
    more: { pre: "Selling online across borders? Read", text: "the MindWorx Hypnosis project", href: "/results/mindworx-hypnosis" },
    cta: "Plan my international growth",
  },
  {
    slug: "seo-audit",
    pillar: "rank",
    page: "/services/seo-audit",
    name: "Technical SEO & AI visibility audit",
    short: "Your biggest opportunities, ranked by impact.",
    headline: "Know what to fix first.",
    body: "A review of your technical health, content, authority and AI visibility, delivered as a clear action plan in plain English, with each recommendation ranked by impact.",
    includes: ["Crawl, indexation and Core Web Vitals", "Content and E-E-A-T review", "Schema and entity review", "AI visibility check", "Prioritized plan and walkthrough call"],
    more: { pre: "Curious who does the audit?", text: "Meet the strategist behind it", href: "/about" },
    cta: "Request my audit",
  },
  {
    slug: "answer-engine-optimization",
    pillar: "answer",
    page: "/services/aeo",
    name: "Answer Engine Optimization (AEO)",
    short: "Content structured for AI Overviews, snippets and voice answers.",
    headline: "Make your expertise easier to quote.",
    body: "More searches are answered right on the results page. AEO structures your expertise so Google can understand it, quote it and name your business as the source. Google decides what it shows.",
    includes: ["Buyer question research", "Answer-first page structure", "Schema and structured data", "Featured snippet targeting", "AI Overview citation tracking"],
    more: { pre: "See question-led pages in", text: "the Mazzamuto Construction project", href: "/results/mazzamuto-construction" },
    cta: "Get my AEO roadmap",
  },
  {
    slug: "generative-engine-optimization",
    pillar: "answer",
    page: "/services/geo",
    name: "Generative Engine Optimization (GEO)",
    short: "Clearer facts for ChatGPT, Perplexity and Gemini.",
    headline: "Track how AI assistants describe you.",
    body: "Buyers now ask AI assistants for a shortlist. I check how assistants describe you, which sources they rely on and where the facts are wrong, then strengthen the signals they use.",
    includes: ["AI visibility benchmark across assistants", "Brand and entity clarity", "Citation-ready content", "Digital PR and trusted mentions", "Monthly AI share-of-voice tracking"],
    more: { pre: "See consistent brand facts in", text: "the ST Revolution project", href: "/results/st-revolution" },
    cta: "Check my AI visibility",
  },
  {
    slug: "seo-consulting",
    pillar: "lead",
    name: "SEO consulting & strategy",
    short: "A roadmap your team can run.",
    headline: "One clear plan. Each task ranked by impact.",
    body: "I map the searches that bring buyers, size the opportunity and hand your team or agency a 90-day roadmap with clear priorities, owners and timelines, then keep it on course.",
    includes: ["Business and competitor deep-dive", "Opportunity map by business impact", "90-day roadmap", "Team and agency briefs", "Strategy reviews"],
    cta: "Hire me as your consultant",
  },
  {
    slug: "fractional-seo-strategist",
    pillar: "lead",
    name: "Fractional SEO strategist",
    short: "Senior SEO leadership, every month.",
    headline: "A senior SEO lead on your team, part-time.",
    body: "I lead your organic growth month to month: setting direction, guiding writers and developers and reporting on calls and inquiries. You work with me directly, with AEO and GEO built in.",
    includes: ["Quarterly roadmaps", "Hands-on guidance for your team", "Technical, content and authority priorities", "AEO and GEO built in", "Monthly review of calls and inquiries"],
    cta: "Hire me as your strategist",
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

// Three ways to work together. Scope, timing and ownership only: no prices or
// deadlines until Tariq confirms them.
export const engagements = [
  {
    id: "audit",
    name: "One-time audit",
    fit: "You want to know what to fix first.",
    deliverables: ["Technical, content, local and AI visibility review", "Issues ranked by business impact", "A 90-day plan", "Walkthrough call"],
    timing: "One-off. Turnaround agreed before work starts.",
    implements: "Your team, developer or agency, using the plan.",
    output: "A prioritized plan you keep.",
    next: { href: "/services/seo-audit", label: "See what the audit covers" },
  },
  {
    id: "monthly",
    name: "Monthly SEO leadership",
    fit: "You want regular implementation and someone accountable for direction.",
    deliverables: ["Quarterly roadmap", "Monthly priorities and briefs", "Review of changes before they go live", "Monthly report on calls, inquiries and visibility"],
    timing: "Ongoing, reviewed each month.",
    implements: "Your developer or writers, briefed and reviewed by me. We agree who makes each change.",
    output: "A monthly report and next month’s priorities.",
    next: { href: "/services#fractional-seo-strategist", label: "How monthly leadership works" },
  },
  {
    id: "project",
    name: "Project consulting",
    fit: "You have one defined change, such as a migration, new service pages or a new market.",
    deliverables: ["Agreed scope and success measures", "Plan and briefs for the change", "Reviews while the work is built", "A check after launch"],
    timing: "Set by the project and agreed before work starts.",
    implements: "Your team or agency. I guide the work and review it.",
    output: "The change shipped against an agreed brief.",
    next: { href: "/services#seo-consulting", label: "How project consulting works" },
  },
];

// The service pages, each led by the owner's question it answers.
export const servicePages = [
  { href: "/services/seo", name: "SEO", q: "Why does my website rank for advice but miss searches for my services?" },
  { href: "/services/local-seo", name: "Local SEO", q: "Why do competitors appear on Google Maps closer to my customers?" },
  { href: "/services/seo-audit", name: "SEO and AI visibility audit", q: "What should I fix first if organic inquiries suddenly drop?" },
  { href: "/services/aeo", name: "AEO", q: "How can I make a complex service easier to explain in search results?" },
  { href: "/services/geo", name: "GEO", q: "Why might AI assistants mention competitors but leave out my business?" },
];
