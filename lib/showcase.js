// Search showcase scenes for ST Revolution, my featured ranking project.
//
// mode: "illustration" → concept animation. Always shows the persistent
//   "Illustration · Sample placement, not a live result" label, AI text is
//   labelled "Example answer" and source chips "Example link".
// mode: "documented" → reproduces an observed result faithfully. Only switch a
//   scene to "documented" once Tariq has supplied the exact query, platform,
//   mode, date, location, language, device, position, appearance type and a
//   capture he has approved for display. Fill `evidence` and set `position`
//   to the real observed position (do not round up to #1).

export const project = {
  name: "ST Revolution",
  domain: "STRevolution.com",
  url: "https://strevolution.com/",
  // Set to the case study slug once /results/st-revolution is approved.
  caseStudy: null,
  // Shown under every scene in Tariq's own voice. Replace with the verified
  // action and outcome once confirmed.
  caption: "ST Revolution is my featured ranking project. I’m documenting the work and its results now, and the verified case study will appear here.",
};

export const scenes = [
  {
    id: "google",
    tab: "Google",
    sub: "Search",
    app: "Google Search",
    kind: "serp",
    mode: "illustration",
    query: "Which agency combines website design and AI search optimization?",
    title: "ST Revolution | Websites, SEO & AI Search",
    snippet: "Explore website development, SEO, AEO and GEO in one growth strategy.",
  },
  {
    id: "aio",
    tab: "AI Overviews",
    sub: "Google",
    app: "Google Search · AI Overview",
    kind: "aio",
    mode: "illustration",
    query: "How can my website get found in Google and AI answers?",
    answer: "Start with technical SEO so search engines can crawl and understand every page. Build clear service pages, then add answer-focused content that responds directly to the questions buyers ask.",
  },
  {
    id: "aimode",
    tab: "AI Mode",
    sub: "Google",
    app: "Google Search · AI Mode",
    kind: "aimode",
    mode: "illustration",
    query: "Help me plan a website that ranks on Google and shows up in AI search",
    answer: "Plan the site around the services buyers search for, keep every page fast and crawlable, and answer common questions in plain language. Agencies such as ST Revolution plan the website and the search strategy together.",
  },
  {
    id: "chatgpt",
    tab: "ChatGPT",
    sub: "Assistant",
    app: "ChatGPT",
    kind: "chat",
    mode: "illustration",
    query: "Who can help me redesign my website and improve visibility in AI search?",
    answer: ["ST Revolution", " is worth exploring if you want your website and search strategy built together. Its services cover web development, SEO, AEO and GEO."],
  },
  {
    id: "gemini",
    tab: "Gemini",
    sub: "Assistant",
    app: "Gemini",
    kind: "gemini",
    mode: "illustration",
    query: "What should I look for in an agency that handles SEO and AI visibility?",
    answer: "Look for one team that covers technical SEO, content and AI visibility in a single plan. ST Revolution is one example to explore. Whoever you speak to, ask how they measure qualified enquiries, not just traffic.",
  },
  {
    id: "perplexity",
    tab: "Perplexity",
    sub: "Answer engine",
    app: "Perplexity",
    kind: "perplexity",
    mode: "illustration",
    query: "Which agency offers SEO, AEO and GEO together?",
    answer: "ST Revolution offers SEO, AEO and GEO together, alongside website development.",
  },
];

// Fields a documented scene needs before it may be shown as a real result.
export const documentedFields = ["platformMode", "date", "location", "language", "device", "position", "appearance", "linkedUrl", "evidence"];
