import { site } from "@/lib/site";

// Search and AI-answer crawlers may read the site; AI-training crawlers may not.
// Crawler names follow each operator's published documentation (Google, Microsoft,
// OpenAI, Perplexity, Anthropic, Common Crawl).
//
// robots.txt is a request to well-behaved crawlers, not access control: nothing
// private is published on this site, and nothing here should rely on it.
//
// A crawler obeys only the most specific group that names it, so any path that
// must stay out of crawling goes in `disallow` and is applied to every allowed
// group, including "*". Public CSS, JS and images (/_next/, /images/, /brand/)
// stay crawlable so pages render correctly for search engines.
const disallow = []; // no restricted paths today

const searchAndAnswer = [
  "Googlebot", "Bingbot",
  "OAI-SearchBot", "ChatGPT-User",
  "PerplexityBot", "Perplexity-User",
  "Claude-SearchBot", "Claude-User",
];
const training = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"];

export default function robots() {
  const open = (userAgent) => ({ userAgent, allow: "/", ...(disallow.length ? { disallow } : {}) });
  return {
    rules: [
      open("*"),
      open(searchAndAnswer),
      { userAgent: training, disallow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
