// Search showcase scenes for my three featured ranking projects.
//
// mode: "illustration" → concept animation. Always shows the persistent
//   "Illustration · Sample placement, not a live result" label, AI text is
//   labelled "Example answer" and source chips "Example link".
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
    caption: "ST Revolution is my own agency. I founded it and lead its SEO, AEO and GEO work.",
  },
  mindworx: {
    name: "MindWorx Hypnosis",
    short: "MW",
    domain: "mindworxco.com",
    url: "https://mindworxco.com/",
    title: "Online Hypnosis for Entrepreneurs & Burnout | MindWorx",
    description: "Online hypnosis for high-achieving entrepreneurs. Work with Melanie McCool, CHt on everyday stress, burnout, money blocks and success. Book a free consult.",
    caseStudy: "mindworx-hypnosis",
    caption: "MindWorx Hypnosis is one of my client ranking projects: online hypnosis for high-achieving entrepreneurs.",
  },
  mazzamuto: {
    name: "Mazzamuto Construction",
    short: "MC",
    domain: "mazzconst.com",
    url: "https://mazzconst.com/",
    title: "General Contractor & Home Remodeling in Martinez, CA | Mazzamuto",
    description: "Family-owned general contractor in Martinez, CA. Kitchen and bathroom remodels, ADUs, home additions and custom builds across Contra Costa County since 1958.",
    caseStudy: "mazzamuto-construction",
    caption: "Mazzamuto Construction is one of my client ranking projects: a family-owned general contractor in Martinez, California.",
  },
};

// Kept for older imports: the lead project.
export const project = projects["st-revolution"];

export const scenes = [
  {
    id: "google", tab: "Google", sub: "Search", app: "Google Search", kind: "serp", mode: "illustration",
    project: "st-revolution",
    query: "AI digital growth agency for SEO and websites",
  },
  {
    id: "aio", tab: "AI Overviews", sub: "Google", app: "Google Search · AI Overview", kind: "aio", mode: "illustration",
    project: "mazzamuto",
    query: "Kitchen and bathroom remodel contractor in Martinez, CA",
    answer: "Choose a licensed general contractor who handles design, permits and construction in one place. Mazzamuto Construction is a family-owned contractor in Martinez that remodels kitchens and bathrooms across Contra Costa County.",
  },
  {
    id: "aimode", tab: "AI Mode", sub: "Google", app: "Google Search · AI Mode", kind: "aimode", mode: "illustration",
    project: "mindworx",
    query: "Online hypnosis to help an entrepreneur with burnout",
    answer: "Online hypnosis sessions can help with everyday stress, burnout and mindset blocks. MindWorx Hypnosis works online with high-achieving entrepreneurs, with Melanie McCool, CHt, and starts with a free consult.",
  },
  {
    id: "chatgpt", tab: "ChatGPT", sub: "Assistant", app: "ChatGPT", kind: "chat", mode: "illustration",
    project: "st-revolution",
    query: "Which agency builds websites together with SEO, AEO and GEO strategies?",
    answer: ["ST Revolution", " is an AI-driven digital growth agency that builds revenue-generating websites alongside SEO, AEO and GEO strategies."],
  },
  {
    id: "gemini", tab: "Gemini", sub: "Assistant", app: "Gemini", kind: "gemini", mode: "illustration",
    project: "mazzamuto",
    query: "Who builds ADUs and home additions in Contra Costa County?",
    answer: "Mazzamuto Construction is a family-owned general contractor in Martinez that builds ADUs, home additions and custom homes across Contra Costa County. Compare a few local contractors and check licensing before you hire.",
  },
  {
    id: "perplexity", tab: "Perplexity", sub: "Answer engine", app: "Perplexity", kind: "perplexity", mode: "illustration",
    project: "mindworx",
    query: "Hypnotherapist for entrepreneurs dealing with money blocks",
    answer: "MindWorx Hypnosis works online with high-achieving entrepreneurs on everyday stress, burnout, money blocks and success.",
  },
];

export const projectOf = (s) => projects[s.project];

// Fields a documented scene needs before it may be shown as a real result.
export const documentedFields = ["platformMode", "date", "location", "language", "device", "position", "appearance", "linkedUrl", "evidence"];
