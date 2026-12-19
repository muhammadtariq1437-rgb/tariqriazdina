// Long-form case study content for approved records in lib/results.js.
//
// Rule: every fact here is either approved by Tariq or observable on the
// project's live site (public pages, XML sitemaps, title tags, structured
// data). Site counts are historical observations from 17 Dec 2026 and say
// nothing about performance. No rankings, traffic, calls or consultations are
// published until dated, sourced, permitted evidence is supplied. Missing
// evidence is tracked in lib/results.js (`missing`), never shown publicly.

const CHECKED = "17 Dec 2026";

// How each project relates to Tariq, who it serves and its search challenge.
// Used on project cards so ST Revolution is never grouped with clients.
export const projectCard = {
  "st-revolution": { relation: "My agency", audience: "Business owners and marketing leads hiring an agency", challenge: "Many services competing for attention in one of Google’s toughest markets" },
  "mindworx-hypnosis": { relation: "Client project", audience: "Entrepreneurs looking for help with stress and burnout, online", challenge: "Earning trust nationally in a sensitive, crowded category" },
  "mazzamuto-construction": { relation: "Client project", audience: "Homeowners planning remodels in five Contra Costa County towns", challenge: "Each town is its own local market, on Google and in Maps" },
};

export const caseStudies = {
  "mazzamuto-construction": {
    theme: "forest",
    h1: <>Mazzamuto Construction — <em>local SEO for remodeling services</em></>,
    metaDescription: "Local SEO for a family-owned Martinez, CA contractor: service and city pages, what is on the site, and what still needs local search evidence.",
    lead: "A family-owned general contractor in Martinez, California, serving homeowners across five Contra Costa County towns. This page separates what is on the site from what still needs local search evidence.",
    opening: {
      q: "Do five city pages mean a contractor ranks in five cities?",
      a: "No. Each city needs its own search evidence, and Maps visibility needs a separate check.",
      body: "The site has a page for each core service in each town. That is coverage, not proof of rankings. Below is the evidence each town needs, and where it would come from.",
    },
    cityEvidence: {
      cities: ["Martinez", "Concord", "Lafayette", "Walnut Creek", "Pleasant Hill"],
      sources: [
        ["Search clicks by service page", "Google Search Console, filtered to each town’s service pages and queries such as “kitchen remodel [town]”"],
        ["Maps visibility", "A dated Google Maps position check for each town, recorded with the exact query and search location"],
        ["Calls and direction requests", "Google Business Profile performance report, kept separate from website clicks"],
      ],
      status: "No dated local evidence is published yet, so no city is described as ranking.",
      caveat: "Not every call is from SEO. Business Profile calls include past customers, referrals and people who already know the company.",
    },
    role: "Local SEO, AEO and GEO",
    services: [["Local SEO", "/services/local-seo"], ["SEO", "/services/seo"], ["AEO", "/services/aeo"]],
    snapshot: [
      ["358", "URLs in the site’s XML sitemap"],
      ["5", "cities with their own service pages"],
      ["161", "pages built around a homeowner’s question"],
      ["1958", "year the family business started"],
    ],
    snapshotNote: `Counted from mazzconst.com’s public XML sitemap on ${CHECKED}. These describe the site, not its rankings or leads.`,
    answer: "A family-owned general contractor in Martinez, California, for homeowners planning large remodels.",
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
      points: ["High-ticket, high-trust purchase", "Each town is its own market", "Cost and permit questions come before the call", "AI answers now shortlist contractors"],
    },
    strategy: [
      { t: "One page per core service and town", b: "Dedicated pages for the core services in Martinez, Concord, Lafayette, Walnut Creek and Pleasant Hill, so each town’s searches land on a page written for that town." },
      { t: "Answer the questions homeowners ask first", b: "Cost, timeline, permit and hiring questions answered directly, one question per page, in the words homeowners use. These are the passages Google’s AI Overviews and assistants can quote." },
      { t: "Show the proof behind the promise", b: "Project write-ups, testimonials and plain-English process pages, from how an estimate is built to how a kitchen project runs, give Google and buyers the trust signals a big decision needs." },
      { t: "Local signals that agree everywhere", b: "A homepage title that states the trade and town, and business details kept consistent across the site, Google Business Profile and directories, so search engines and AI tools describe Mazzamuto the same way." },
    ],
    visual: {
      kind: "cities",
      title: "Pages per city",
      caption: `Live URLs that name each city, from the sitemap on ${CHECKED}. This shows coverage, not rankings.`,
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
    measure: ["Search Console clicks to each town’s service pages, same pages and queries in each period", "Dated Maps position checks per town, with query and location recorded", "Business Profile calls and direction requests, reported separately from website inquiries", "Estimate requests from the website, by landing page"],
    takeaway: "Local search rewards the contractor that is most clearly relevant to each town. Coverage, direct answers and visible proof do that work together.",
  },

  "mindworx-hypnosis": {
    theme: "teal",
    h1: <>MindWorx Hypnosis — <em>reaching entrepreneurs through search</em></>,
    metaDescription: "How an online hypnotherapy practice reaches entrepreneurs through search, separating article traffic from service-page visits and consultations.",
    lead: "An online hypnotherapy practice led by Melanie McCool, CHt, for entrepreneurs dealing with stress and burnout. This page separates article traffic from the visits and consultations that matter to the practice.",
    opening: {
      q: "Did the articles bring potential clients to the practice?",
      a: "Article counts can’t answer that. Check service-page visits and completed consultations separately.",
      body: "No approved figures are published yet, so here is how the question would be answered.",
      plan: [
        ["Blog visits", "Search clicks and visits that land on articles. Useful for reach, but most readers are not looking to book."],
        ["Service-page visits", "Search clicks to the 12 problem-specific service pages, compared with the same pages and dates a year earlier."],
        ["Completed consultations", "Only from booking records, counted when a consultation actually took place, not when a form was started."],
      ],
    },
    role: "SEO, AEO and GEO",
    services: [["SEO", "/services/seo"], ["GEO", "/services/geo"], ["AEO", "/services/aeo"]],
    snapshot: [
      ["12", "problem-specific service pages"],
      ["213", "articles in the content library"],
      ["24", "core site pages, from FAQ to testimonials"],
      ["CHt", "certified hypnotherapist leading the practice"],
    ],
    snapshotNote: `Counted from mindworxco.com’s public sitemaps and pages on ${CHECKED}. These describe the site, not its traffic or bookings.`,
    answer: "An online hypnotherapy practice for entrepreneurs dealing with stress, burnout and performance.",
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
      { t: "Expertise you can verify", b: "An about page with Melanie’s credentials and story, marked up so search engines recognize her as a person, plus testimonials, a What to Expect page, an FAQ and a clear disclaimer." },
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
    measure: ["Search clicks to service pages, reported separately from article visits", "Completed consultations from booking records, not form starts", "Positions for problem-specific searches such as “hypnosis for burnout”", "Free consult bookings from organic search", "Whether ChatGPT, Gemini and Perplexity name MindWorx for entrepreneur burnout questions", "Engagement on service pages from the content library"],
    takeaway: "In wellbeing, the practice that is easiest to understand and easiest to trust wins the click and the recommendation. Niche, proof and structure come first.",
  },

  "st-revolution": {
    theme: "iris",
    h1: <>SEO strategy for <em>ST Revolution</em></>,
    lead: "I own ST Revolution and lead its search strategy. Here’s how I apply that work to my own agency.",
    ownership: "I own ST Revolution and lead its search strategy. Here’s how I apply that work to my own agency.",
    offerNote: "ST Revolution’s website offers its own free 45-minute agency strategy call. That is separate from the free 30-minute call you can book with me on this site.",
    role: "SEO, AEO & GEO Strategy Lead",
    opening: {
      q: "How do you help buyers choose between dozens of agency services?",
      a: "At ST Revolution, my agency, I group related services around the problems buyers want to solve.",
      example: {
        group: ["Search Engine Optimization", "https://strevolution.com/services/search-engine-optimization/"],
        page: ["Local SEO", "https://strevolution.com/services/local-seo/"],
        text: "A buyer who needs more local calls starts at the Search Engine Optimization group page, which links 13 specialist pages, and moves to Local SEO instead of reading a page about everything.",
        checked: "18 Dec 2026",
      },
    },
    services: [["SEO", "/services/seo"], ["AEO", "/services/aeo"], ["GEO", "/services/geo"]],
    snapshot: [
      ["36", "service pages, one per service"],
      ["7", "service groups, from SEO to automation"],
      ["38", "articles for buyers comparing options"],
      ["5", "published project write-ups"],
    ],
    snapshotNote: `Counted from strevolution.com’s public sitemaps on ${CHECKED}. These describe the site’s scale, not its performance.`,
    answer: "My AI-driven digital growth agency, for business owners who research carefully before hiring.",
    business: [
      "ST Revolution is an AI-driven digital growth agency. It builds revenue-generating websites and runs SEO, AEO and GEO programs, alongside paid media, AI chatbots and business automation.",
      "Its buyers are business owners and marketing leads who research carefully before they hire: agency or freelancer, what it costs, and what they should get for the money.",
    ],
    challenge: {
      title: "Many services, one clear identity",
      body: [
        "Agency searches are some of the most competitive on Google. A wide service range can blur relevance: if one page tries to rank for everything, it ranks for nothing.",
        "Buyers also ask AI assistants to shortlist agencies. Those answers favor businesses whose services, positioning and proof are stated clearly and consistently across the web.",
      ],
      points: ["Highly competitive agency searches", "Broad range dilutes relevance", "Buyers research before hiring", "AI assistants shortlist agencies"],
    },
    strategy: [
      { t: "One page per service, grouped by need", b: "A dedicated page for each service under seven service group pages, so a search for “technical SEO” or “AI chatbot development” lands on a page built for exactly that." },
      { t: "Content for buyers who are comparing", b: "Articles that answer hiring questions directly, such as agency versus consultant, what a website costs and why a site isn’t ranking, meeting buyers at the decision stage." },
      { t: "Structured for answer engines", b: "A homepage FAQ marked up with FAQPage structured data, and answer-first service copy that Google’s AI Overviews and assistants can quote." },
      { t: "Proof that travels", b: "Project write-ups, an about page and a consistent description of the agency across its site and profiles, so AI tools can describe it consistently." },
    ],
    visual: {
      kind: "groups",
      title: "Service architecture",
      rows: [["Search Engine Optimization", 13], ["Website Development", 8], ["AI & Automation Solutions", 7], ["Software & SaaS Development", 6], ["Marketing & Paid Media", 6], ["Quality Assurance & Testing", 4], ["Design & Creative", 3]],
      caption: "Specialist pages linked from each of ST Revolution’s seven service group pages, checked 18 Dec 2026.",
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
    measure: ["Non-branded search clicks to each service group and its pages, compared over the same dates", "Strategy calls booked from organic search, from booking records", "Citations in Google AI Overviews for buyer questions, logged with query and date", "How ChatGPT, Gemini and Perplexity describe the agency, logged with prompt and date"],
    takeaway: "For a multi-service business, clarity is the strategy: one page per service, direct answers to buyer questions and a consistent story AI can repeat.",
  },
};
