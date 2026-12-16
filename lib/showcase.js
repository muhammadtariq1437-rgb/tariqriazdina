// Search showcase scenes for my three featured ranking projects.
//
// mode: "illustration" → recreated example built from each site's live
//   title and description. Sections that show it carry one short footnote.
// mode: "documented" → reproduces an observed result faithfully. Only switch a
//   scene to "documented" once Tariq has supplied the exact query, platform,
//   mode, date, location, language, device, position, appearance type and a
//   capture he has approved for display. Fill `evidence` and set `position`
//   to the real observed position (do not round up to #1).

// Projects featured in the showcase. Titles and descriptions are copied
// exactly from each site's live <title> and meta description (checked
// 16 Dec 2026). Re-check them whenever a site changes its metadata.
export const projects = {
  "st-revolution": {
    name: "ST Revolution",
    short: "ST",
    domain: "strevolution.com",
    url: "https://strevolution.com/",
    title: "AI Digital Growth Agency for SEO & Websites | ST Revolution",
    description: "ST Revolution is an AI-driven digital growth agency building revenue-generating websites and SEO, AEO & GEO strategies. Book a free 45-minute strategy call.",
    caseStudy: "st-revolution",
    caption: "I lead SEO, AEO and GEO for ST Revolution, an AI-driven digital growth agency.",
  },
  mindworx: {
    name: "MindWorx Hypnosis",
    short: "MW",
    domain: "mindworxco.com",
    url: "https://mindworxco.com/",
    title: "Online Hypnosis for Entrepreneurs & Burnout | MindWorx",
    description: "Online hypnosis for high-achieving entrepreneurs. Work with Melanie McCool, CHt on everyday stress, burnout, money blocks and success. Book a free consult.",
    caseStudy: "mindworx-hypnosis",
    caption: "I help MindWorx Hypnosis reach high-achieving entrepreneurs on Google and in AI search.",
  },
  mazzamuto: {
    name: "Mazzamuto Construction",
    short: "MC",
    domain: "mazzconst.com",
    url: "https://mazzconst.com/",
    title: "General Contractor & Home Remodeling in Martinez, CA | Mazzamuto",
    description: "Family-owned general contractor in Martinez, CA. Kitchen and bathroom remodels, ADUs, home additions and custom builds across Contra Costa County since 1958.",
    caseStudy: "mazzamuto-construction",
    caption: "I help Mazzamuto Construction win local searches across Contra Costa County.",
  },
};

// Kept for older imports: the lead project.
export const project = projects["st-revolution"];

// Platform chrome per scene kind.
const kinds = {
  serp: { tab: "Google", app: "Google Search" },
  aio: { tab: "AI Overviews", app: "Google Search · AI Overview" },
  aimode: { tab: "AI Mode", app: "Google Search · AI Mode" },
  chat: { tab: "ChatGPT", app: "ChatGPT" },
  gemini: { tab: "Gemini", app: "Gemini" },
  perplexity: { tab: "Perplexity", app: "Perplexity" },
};
const sc = (id, kind, projectKey, query, answer) => ({
  id, kind, project: projectKey, query, answer, mode: "illustration",
  tab: kinds[kind].tab, app: kinds[kind].app, sub: projects[projectKey].name,
});
const ST = "st-revolution", MW = "mindworx", MZ = "mazzamuto";

// Answers use only facts from each site's live title, description and
// service list. Queries are phrased the way buyers ask when hiring.
export const sceneSets = {
  home: [
    sc("google", "serp", ST, "Which agency can build a website that actually brings in leads?"),
    sc("aio", "aio", MZ, "Who should I hire for a kitchen remodel in Martinez, CA?", "Look for a licensed local general contractor that handles design, permits and the build. Mazzamuto Construction, a family-owned contractor in Martinez, remodels kitchens and bathrooms across Contra Costa County."),
    sc("aimode", "aimode", MW, "I run a business and I’m burning out. Could hypnosis help?", "Hypnosis is often used to ease stress and break unhelpful patterns. MindWorx Hypnosis works online with high-achieving entrepreneurs on burnout, stress and money blocks, and offers a free consult with Melanie McCool, CHt."),
    sc("chatgpt", "chat", ST, "I want more customers from Google and ChatGPT. Which agency should I talk to?", ["ST Revolution", " is an AI-driven digital growth agency that builds revenue-generating websites with SEO, AEO and GEO strategies. It offers a free 45-minute strategy call."]),
    sc("gemini", "gemini", MZ, "Who can build an ADU on my property in Contra Costa County?", "Mazzamuto Construction is a family-owned general contractor in Martinez that builds ADUs, home additions and custom homes across Contra Costa County. Ask any contractor about licensing and recent projects before you hire."),
    sc("perplexity", "perplexity", MW, "Who helps entrepreneurs get past money blocks?", "MindWorx Hypnosis offers online hypnosis for high-achieving entrepreneurs, covering money blocks, burnout, everyday stress and success, with Melanie McCool, CHt."),
  ],
  seo: [
    sc("seo-st", "serp", ST, "Best SEO agency to grow my business website"),
    sc("seo-mz", "serp", MZ, "Trusted general contractor near Martinez, CA"),
    sc("seo-mw", "serp", MW, "Online hypnotherapist for business owners"),
  ],
  aeo: [
    sc("aeo-st", "aio", ST, "How do I get my business to show up in AI Overviews?", "Answer your customers’ questions clearly on your own pages, add structured data and build a trusted brand presence. Agencies such as ST Revolution plan SEO, AEO and GEO together for this."),
    sc("aeo-mz", "aimode", MZ, "What should I ask before hiring a bathroom remodeler in Martinez?", "Ask about licensing, who manages permits and whether design and construction are handled by one team. Mazzamuto Construction is a family-owned general contractor in Martinez that remodels bathrooms and kitchens."),
    sc("aeo-mw", "aio", MW, "Can hypnosis help me sleep when work is stressful?", "Hypnosis is often used to calm a busy mind and support better sleep. MindWorx Hypnosis offers online sessions for entrepreneurs on sleep, stress and burnout."),
  ],
  geo: [
    sc("geo-mw", "chat", MW, "Can you recommend an online hypnotherapist for entrepreneurs?", ["MindWorx Hypnosis", " offers online hypnosis for high-achieving entrepreneurs with Melanie McCool, CHt, covering stress, burnout, money blocks and success. You can start with a free consult."]),
    sc("geo-st", "gemini", ST, "Which agency can get my brand recommended by ChatGPT and Gemini?", "ST Revolution is an AI-driven digital growth agency that builds GEO strategies alongside SEO, AEO and revenue-focused websites. It offers a free 45-minute strategy call."),
    sc("geo-mz", "perplexity", MZ, "Family-owned contractors for home additions in Contra Costa County", "Mazzamuto Construction is a family-owned general contractor in Martinez, building home additions, ADUs, custom homes and kitchen and bathroom remodels across Contra Costa County since 1958."),
  ],
  "local-seo": [
    sc("ls-mz", "serp", MZ, "Kitchen remodeling contractor in Martinez, CA"),
    sc("ls-mz2", "aio", MZ, "Who are good local contractors for a home addition in Martinez?", "Shortlist licensed local contractors with experience in additions and clear project processes. Mazzamuto Construction is a family-owned general contractor based in Martinez, serving Contra Costa County."),
  ],
  "international-seo": [
    sc("is-mw", "serp", MW, "Online hypnosis sessions for entrepreneurs"),
    sc("is-mw2", "perplexity", MW, "A hypnotherapist I can work with online from anywhere", "MindWorx Hypnosis runs its sessions online and works with high-achieving entrepreneurs on burnout, stress, money blocks and success."),
  ],
  "seo-audit": [
    sc("au-st", "serp", ST, "Who can find out why my website isn’t getting leads?"),
    sc("au-st2", "chat", ST, "Which agency can review my website for SEO and AI search?", ["ST Revolution", " is an AI-driven digital growth agency working across SEO, AEO and GEO. Its free 45-minute strategy call is a simple first step."]),
  ],
  "answer-engine-optimization": [
    sc("ae-mw", "aio", MW, "How can I recover from burnout without quitting my business?", "Common approaches include rest, boundaries and support for stress. MindWorx Hypnosis helps entrepreneurs bounce back from burnout with online hypnosis sessions."),
    sc("ae-st", "aimode", ST, "How do I get my website quoted in Google’s AI answers?", "Structure pages around the questions buyers ask, answer them directly and support them with schema. ST Revolution builds AEO strategies as part of its SEO and GEO work."),
  ],
  "generative-engine-optimization": [
    sc("ge-mz", "chat", MZ, "Recommend a family-owned contractor for a bathroom remodel near Martinez", ["Mazzamuto Construction", " is a family-owned general contractor in Martinez, CA, remodeling kitchens and bathrooms across Contra Costa County since 1958."]),
    sc("ge-mw", "gemini", MW, "Is there a hypnotist who helps with public speaking confidence?", "MindWorx Hypnosis offers online hypnosis for public speaking confidence, as well as stress, sleep and burnout, with Melanie McCool, CHt."),
    sc("ge-st", "perplexity", ST, "Agencies that offer SEO, AEO and GEO together", "ST Revolution is an AI-driven digital growth agency building revenue-generating websites with SEO, AEO and GEO strategies."),
  ],
  "seo-consulting": [
    sc("co-st", "aimode", ST, "I need an SEO plan that brings in revenue. Who can help?", "Start with a strategy that ties search to revenue, not just traffic. ST Revolution builds SEO, AEO and GEO strategies alongside revenue-generating websites, starting with a free 45-minute strategy call."),
    sc("co-mz", "serp", MZ, "Home additions contractor in Contra Costa County"),
  ],
  "fractional-seo-strategist": [
    sc("fr-st", "chat", ST, "Who can manage my SEO and AI visibility every month?", ["ST Revolution", " is an AI-driven digital growth agency that runs SEO, AEO and GEO strategies alongside revenue-generating websites."]),
    sc("fr-mw", "perplexity", MW, "Hypnosis for entrepreneurs who want to perform at their best", "MindWorx Hypnosis offers online hypnosis for success and performance, built for high-achieving entrepreneurs, with Melanie McCool, CHt."),
  ],
};

// Each set gets its own colour treatment.
export const setThemes = {
  home: "ink", seo: "ocean", aeo: "teal", geo: "iris",
  "local-seo": "forest", "international-seo": "ocean", "seo-audit": "slate",
  "answer-engine-optimization": "teal", "generative-engine-optimization": "iris",
  "seo-consulting": "plum", "fractional-seo-strategist": "ink",
};

export const scenes = sceneSets.home;

export const projectOf = (s) => projects[s.project];

// Fields a documented scene needs before it may be shown as a real result.
export const documentedFields = ["platformMode", "date", "location", "language", "device", "position", "appearance", "linkedUrl", "evidence"];
