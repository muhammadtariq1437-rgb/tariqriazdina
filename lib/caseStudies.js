// Long-form case study content for approved records in lib/results.js.
//
// Rule: every fact here is either approved by Tariq or observable on the
// client's live site (public pages, XML sitemaps, title tags, structured
// data), checked on 17 Dec 2026. No rankings, traffic or lead numbers are
// published until dated, sourced evidence is supplied.

const CHECKED = "17 Dec 2026";

export const caseStudies = {
  "mazzamuto-construction": {
    theme: "forest",
    h1: <>Mazzamuto Construction: winning <em>local remodeling searches</em> across Contra Costa County.</>,
    lead: "How a family-owned general contractor in Martinez, California, is set up to be found by homeowners city by city: on Google, in the map results and in AI answers.",
    role: "Local SEO, AEO and GEO",
    services: [["Local SEO", "/services#local-seo"], ["SEO", "/services/seo"], ["AEO", "/services/aeo"]],
    snapshot: [
      ["358", "URLs in the site’s XML sitemap"],
      ["5", "cities with their own service pages"],
      ["161", "pages built around a homeowner’s question"],
      ["1958", "year the family business started"],
    ],
    snapshotNote: `Counted from mazzconst.com’s public XML sitemap on ${CHECKED}.`,
    business: [
      "Mazzamuto Construction is a family-owned general contractor based in Martinez, California, building since 1958. The team handles kitchen and bathroom remodels, whole-home renovations, ADUs and home additions, custom homes, flooring, countertops and metal roofing across Contra Costa County.",
      "Projects are large, personal and expensive, so homeowners take their time. They compare several contractors, read about costs, permits and timelines for their own city, and only then call.",
    ],
    challenge: {
      title: "Being the obvious choice in five different towns",
      body: [
        "A remodeler in Martinez doesn’t compete for one search. Homeowners in Concord, Lafayette, Walnut Creek and Pleasant Hill search with their own town in the query, and each town has its own competitors, permit rules and price expectations.",
        "On top of that, more of these homeowners now ask Google’s AI Overviews or ChatGPT which contractor to trust, so the business has to be described clearly and consistently everywhere those answers are drawn from.",
      ],
      points: ["High-ticket, high-trust purchase", "Every city is its own market", "Cost and permit questions come before the call", "AI answers now shortlist contractors"],
    },
    strategy: [
      { t: "One page for every city and service", b: "Dedicated pages for the core services in Martinez, Concord, Lafayette, Walnut Creek and Pleasant Hill, so each town’s searches land on a page written for that town." },
      { t: "Answer the questions homeowners ask first", b: "Cost, timeline, permit and hiring questions answered directly, one question per page, in the words homeowners use. These are the passages Google’s AI Overviews and assistants can quote." },
      { t: "Show the proof behind the promise", b: "Project write-ups, testimonials and plain-English process pages, from how an estimate is built to how a kitchen project runs, give Google and buyers the trust signals a big decision needs." },
      { t: "Local signals that agree everywhere", b: "A homepage title that states the trade and town, and business details kept consistent across the site, Google Business Profile and directories, so search engines and AI tools describe Mazzamuto the same way." },
    ],
    visual: {
      kind: "cities",
      title: "Pages per city",
      caption: `Live URLs that name each city, from the sitemap on ${CHECKED}.`,
      rows: [["Pleasant Hill", 31], ["Martinez", 30], ["Concord", 30], ["Walnut Creek", 30], ["Lafayette", 28]],
      chips: ["Kitchens", "Bathrooms", "Whole-home", "ADUs", "Additions", "Flooring", "Countertops", "Roofing"],
    },
    questions: {
      title: "Questions the site answers, by town",
      items: [
        ["How much does a bathroom remodel cost in Martinez?", "https://mazzconst.com/how-much-does-a-bathroom-remodel-cost-in-martinez/"],
        ["How much does a kitchen remodel cost in Concord, CA?", "https://mazzconst.com/how-much-does-a-kitchen-remodel-cost-in-concord-ca/"],
        ["How long does it take to build an ADU in Lafayette?", "https://mazzconst.com/how-long-does-it-take-to-build-an-adu-in-lafayette/"],
        ["What does a home addition cost in Pleasant Hill?", "https://mazzconst.com/blogs-what-does-a-home-addition-cost-in-pleasant-hill/"],
        ["What should I ask a remodeling contractor before hiring in Lafayette?", "https://mazzconst.com/what-should-i-ask-a-remodeling-contractor-before-hiring-in-lafayette/"],
        ["How long does a metal roof last in Martinez’s climate?", "https://mazzconst.com/how-long-does-a-metal-roof-last-in-martinezs-climate-mazzamuto-cons/"],
      ],
    },
    trust: [
      ["How we build your estimate", "https://mazzconst.com/how-we-build-your-estimate/"],
      ["How a kitchen project goes", "https://mazzconst.com/how-a-kitchen-project-goes/"],
      ["What’s in your design contract", "https://mazzconst.com/whats-in-your-design-contract/"],
      ["Client testimonials", "https://mazzconst.com/testimonials/"],
    ],
    measure: ["Map pack and organic positions for each city and service", "Calls, form fills and estimate requests from search", "Google Business Profile actions", "Mentions in AI Overviews and assistant answers for “best remodeler in…” questions"],
    takeaway: "Local search rewards the contractor that is most clearly relevant to each town. Coverage, direct answers and visible proof do that work together.",
  },

  "mindworx-hypnosis": {
    theme: "teal",
    h1: <>MindWorx Hypnosis: reaching <em>high-achieving entrepreneurs</em> on Google and in AI search.</>,
    lead: "How an online hypnotherapy practice, led by Melanie McCool, CHt, is positioned to be found nationally by the exact clients it helps most.",
    role: "SEO, AEO and GEO",
    services: [["SEO", "/services/seo"], ["GEO", "/services/geo"], ["AEO", "/services/aeo"]],
    snapshot: [
      ["12", "problem-specific service pages"],
      ["213", "articles in the content library"],
      ["24", "core site pages, from FAQ to testimonials"],
      ["CHt", "certified hypnotherapist leading the practice"],
    ],
    snapshotNote: `Counted from mindworxco.com’s public sitemaps and pages on ${CHECKED}.`,
    business: [
      "MindWorx is the practice of Melanie McCool, CHt, who calls herself the Entrepreneur’s Hypnotist. After burning out in business herself, she now helps high achievers with stress, burnout, money blocks, sleep, public speaking and performance.",
      "Sessions are offered online by video, so clients can come from anywhere. That widens the market, and it also means competing with every online hypnotherapist and wellness app, not just the practices down the road.",
    ],
    challenge: {
      title: "Earning trust in a sensitive, crowded category",
      body: [
        "People searching for help with burnout or anxiety are cautious. Google holds health and wellbeing content to a higher standard of experience and trust, and buyers want to know exactly who they’ll be working with before they book.",
        "A broad “hypnotherapist” position competes with everyone. The opportunity is to own the specific problems entrepreneurs search for, and to make sure AI assistants can name Melanie when someone asks who helps founders with burnout.",
      ],
      points: ["Wellbeing searches demand proof of expertise", "National competition, online delivery", "Specific problems, not generic terms", "AI must understand who the practitioner is"],
    },
    strategy: [
      { t: "A sharp niche in the first line", b: "The homepage title leads with “Online Hypnosis for Entrepreneurs & Burnout”, telling Google, AI tools and buyers exactly who the practice is for." },
      { t: "One page per problem", b: "Separate pages for burnout, stress, overthinking, sleep, public speaking, success, fears and more, so each search lands on a page that speaks to that problem." },
      { t: "Expertise you can verify", b: "An about page with Melanie’s credentials and story, marked up so search engines recognise her as a person, plus testimonials, a What to Expect page, an FAQ and a clear disclaimer." },
      { t: "A content library that feeds the services", b: "More than 200 articles on stress, confidence, success and wellbeing: a base of topical authority to link into the matching service pages, so it supports the pages that book clients." },
    ],
    visual: {
      kind: "hub",
      title: "Topic map",
      center: ["Online hypnosis", "for entrepreneurs"],
      nodes: ["Burnout", "Stress", "Overthinking", "Sleep", "Public speaking", "Success", "Fears", "Sports performance"],
      caption: `Service pages on mindworxco.com, ${CHECKED}.`,
    },
    questions: {
      title: "Problems the site answers",
      items: [
        ["Hypnosis for burnout", "https://mindworxco.com/services/burnout-hypnosis/"],
        ["Hypnosis for stress", "https://mindworxco.com/hypnosis-for-stress/"],
        ["Hypnosis for overthinking", "https://mindworxco.com/services/hypnosis-for-overthinking/"],
        ["Hypnosis for public speaking", "https://mindworxco.com/services/hypnosis-for-public-speaking/"],
        ["Hypnosis for sleep", "https://mindworxco.com/services/hypnosis-for-sleep/"],
        ["Hypnosis via video conference", "https://mindworxco.com/hypnosis-via-video-conference/"],
      ],
    },
    trust: [
      ["About Melanie McCool, CHt", "https://mindworxco.com/about/"],
      ["What to expect", "https://mindworxco.com/what-to-expect/"],
      ["Client testimonials", "https://mindworxco.com/mindworx-testimonials/"],
      ["FAQ", "https://mindworxco.com/faq/"],
    ],
    measure: ["Positions for problem-specific searches such as “hypnosis for burnout”", "Free consult bookings from organic search", "Whether ChatGPT, Gemini and Perplexity name MindWorx for entrepreneur burnout questions", "Engagement on service pages from the content library"],
    takeaway: "In wellbeing, the practice that is easiest to understand and easiest to trust wins the click and the recommendation. Niche, proof and structure come first.",
  },

  "st-revolution": {
    theme: "iris",
    h1: <>ST Revolution: an agency built to be <em>found and recommended</em> for the services it sells.</>,
    lead: "How an AI-driven digital growth agency structures a broad service range so Google ranks the right page and AI assistants know exactly what it does.",
    role: "SEO, AEO and GEO strategy",
    services: [["SEO", "/services/seo"], ["AEO", "/services/aeo"], ["GEO", "/services/geo"]],
    snapshot: [
      ["36", "service pages, one per service"],
      ["7", "service groups, from SEO to automation"],
      ["38", "articles for buyers comparing options"],
      ["5", "published project write-ups"],
    ],
    snapshotNote: `Counted from strevolution.com’s public sitemaps on ${CHECKED}.`,
    business: [
      "ST Revolution is an AI-driven digital growth agency. It builds revenue-generating websites and runs SEO, AEO and GEO programmes, alongside paid media, AI chatbots and business automation.",
      "Its buyers are business owners and marketing leads who research carefully before they hire: agency or freelancer, what it costs, and what they should get for the money.",
    ],
    challenge: {
      title: "Many services, one clear identity",
      body: [
        "Agency searches are some of the most competitive on Google. A wide service range can blur relevance: if one page tries to rank for everything, it ranks for nothing.",
        "Buyers also ask AI assistants to shortlist agencies. Those answers favour businesses whose services, positioning and proof are stated clearly and consistently across the web.",
      ],
      points: ["Highly competitive agency searches", "Broad range dilutes relevance", "Buyers research before hiring", "AI assistants shortlist agencies"],
    },
    strategy: [
      { t: "One page per service, grouped by need", b: "Thirty-six dedicated service pages in seven groups, so a search for “technical SEO” or “AI chatbot development” lands on a page built for exactly that." },
      { t: "Content for buyers who are comparing", b: "Articles that answer hiring questions directly, such as agency versus consultant, what a website costs and why a site isn’t ranking, meeting buyers at the decision stage." },
      { t: "Structured for answer engines", b: "A homepage FAQ marked up with FAQPage structured data, and answer-first service copy that Google’s AI Overviews and assistants can quote." },
      { t: "Proof that travels", b: "Project write-ups, an about page and a consistent description of the agency across its site and profiles, so AI tools describe it the same way every time." },
    ],
    visual: {
      kind: "groups",
      title: "Service architecture",
      rows: [["Websites & software", 11], ["SEO", 10], ["AI & automation", 5], ["Paid media", 3], ["Design & CRO", 3], ["AI search (AEO & GEO)", 2], ["QA & testing", 2]],
      caption: `Service pages on strevolution.com by group, ${CHECKED}.`,
    },
    questions: {
      title: "Buyer questions the site answers",
      items: [
        ["Why is my website not ranking on Google?", "https://strevolution.com/why-is-my-website-not-ranking-on-google/"],
        ["How much does a business website cost?", "https://strevolution.com/how-much-does-a-business-website-cost/"],
        ["Digital marketing consultant vs agency", "https://strevolution.com/digital-marketing-consultant-vs-agency/"],
        ["Local SEO vs traditional SEO", "https://strevolution.com/local-seo-vs-traditional-seo/"],
        ["How to hire a digital marketing agency", "https://strevolution.com/how-to-hire-a-digital-marketing-agency/"],
        ["Is your website ready for AI search?", "https://strevolution.com/is-your-website-ready-for-ai-search-10-things-to-fix-in-2026/"],
      ],
    },
    trust: [
      ["Answer engine optimization service", "https://strevolution.com/services/answer-engine-optimization/"],
      ["Generative engine optimization service", "https://strevolution.com/services/generative-engine-optimization/"],
      ["Projects", "https://strevolution.com/projects/"],
      ["FAQ", "https://strevolution.com/faq/"],
    ],
    measure: ["Positions for each service page’s main searches", "Strategy calls booked from organic search", "Citations in Google AI Overviews for buyer questions", "How ChatGPT, Gemini and Perplexity describe the agency"],
    takeaway: "For a multi-service business, clarity is the strategy: one page per service, direct answers to buyer questions and a consistent story AI can repeat.",
  },
};
