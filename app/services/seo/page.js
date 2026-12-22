import Link from "next/link";
import { shareImage } from "@/lib/site";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/original/FinalCTA";
import SearchShowcase from "@/components/original/SearchShowcase";
import { PlanPortrait } from "@/components/original/Illustrations";
import { Crumbs, Faq, Projects, Schema, serviceSchema } from "@/components/original/ServiceParts";

const title = "SEO Services That Turn Searches Into Customers | Tariq Riaz Dina";
const description = "SEO services from a senior consultant: technical SEO, content and authority that rank your business on Google for the searches that bring customers, and set you up for AI search.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services/seo" },
  openGraph: { type: "website", images: [shareImage], title, description, url: "/services/seo" },
  twitter: { card: "summary_large_image", images: [shareImage], title, description },
};

const faqs = [
  { q: "How much do SEO services cost?", a: "It depends on how competitive your market is and how much your site needs. After a free strategy call I propose a fixed scope, either a one-off audit and roadmap or a monthly engagement, so you know the cost before you commit." },
  { q: "How long does SEO take to show results?", a: "Technical fixes and better titles can move rankings within weeks. Competitive service keywords usually take three to six months of steady work. I set expectations keyword by keyword after the audit, not before." },
  { q: "What is included in your SEO services?", a: "Technical SEO, keyword and intent research, service and location pages, on-page optimisation, internal linking, schema, authority building and monthly reporting on the enquiries search brings in." },
  { q: "Do you guarantee first-page rankings?", a: "No honest consultant can, because Google decides rankings. What I guarantee is a clear plan, work prioritised by impact and transparent reporting on what is moving." },
  { q: "Can you work with my web developer or marketing agency?", a: "Yes. I set the strategy and write briefs your developer, writers or agency can ship, then review the work so it matches the plan." },
];

const trio = [
  {
    icon: <><path d="M4 6h16M4 12h10M4 18h7" /><circle cx="18" cy="16" r="3" /><path d="M20.2 18.2L22 20" /></>,
    t: "Technical SEO",
    d: "Every important page fast, crawlable and understood by Google.",
    items: ["Crawling and indexing", "Core Web Vitals", "Site structure and internal links", "Schema markup"],
  },
  {
    icon: <><path d="M5 4h10l4 4v12H5z" /><path d="M15 4v4h4M8 12h8M8 16h6" /></>,
    t: "Content",
    d: "Pages that match what buyers search for, and convince them to call.",
    items: ["Keyword and intent research", "Service and location pages", "Answer-first copy", "Titles that earn the click"],
  },
  {
    icon: <><path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8L3.5 9.2l5.9-.9z" /></>,
    t: "Authority",
    d: "The trust signals that lift you above competitors.",
    items: ["Digital PR and mentions", "Reviews and local listings", "Links from relevant sites", "Consistent brand details"],
  },
];

const steps = [
  { when: "Week 1", t: "Discovery call", d: "Your goals, your markets and what a new customer is worth to you." },
  { when: "Weeks 1 to 3", t: "Audit and opportunity map", d: "Technical health, content gaps and competitors, ranked by impact on leads." },
  { when: "Months 1 to 3", t: "Fix and build", d: "Technical fixes shipped, key pages rewritten and new pages launched in priority order." },
  { when: "Month 3 onward", t: "Grow and report", d: "Authority, new content and a monthly review of the enquiries search brings in." },
];

const signs = [
  "Competitors outrank you for your main services",
  "Most enquiries come from referrals or paid ads",
  "Your site gets visitors but few enquiries",
  "Traffic dropped after a redesign or migration",
  "You serve several areas but rank in only one",
  "You don’t know which searches bring customers",
];

export default function SeoPage() {
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap split">
          <div>
            <Crumbs name="SEO" />
            <span className="kicker">SEO services</span>
            <h1 className="h1">SEO services that turn Google searches into <em>customers.</em></h1>
            <p className="lead">
              I find the searches your buyers actually use, fix what holds your site back and build the pages and authority
              that move you up Google, city by city and market by market.
            </p>
            <div className="btn-row">
              <BookButton className="btn">Book an SEO strategy call</BookButton>
              <Link href="/results" className="btn btn-line">See client results</Link>
            </div>
          </div>
          <PlanPortrait />
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>01</b> The short answer</span>
            <h2 className="h2" data-reveal>What is SEO?</h2>
            <div className="answer-box" data-reveal>
              <p>
                SEO (search engine optimization) is the work of making your website the page Google chooses to show when
                someone searches for what you sell. It rests on three things: a site Google can crawl and understand,
                content that answers what buyers search for, and the authority that makes Google trust you over competitors.
              </p>
            </div>
            <p data-reveal>
              Good SEO now feeds AI search too. Google’s AI Overviews and assistants such as ChatGPT lean on pages that
              already rank and explain things clearly, so I plan every project with{" "}
              <Link href="/services/aeo" className="body-link">answer engine optimization</Link> and{" "}
              <Link href="/services/geo" className="body-link">generative engine optimization</Link> in mind from day one.
            </p>
          </div>
          <div className="trio-aside" data-reveal>
            <h3 className="h3" style={{ marginBottom: 16 }}>Key takeaways</h3>
            <ul className="takeaways">
              <li>SEO brings enquiries every month without paying for each click.</li>
              <li>Google rewards the page that answers the searcher best, not the longest page.</li>
              <li>The same foundations decide whether AI answers mention you.</li>
              <li>Results compound: every page that ranks keeps working for you.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> What I work on</span>
              <h2 className="h2" data-reveal>Three levers that <em>move rankings.</em></h2>
            </div>
            <p className="lead" data-reveal>
              Most sites need all three. Where you start depends on what is holding you back, which is why every engagement
              begins with a <Link href="/services/seo-audit" className="body-link">technical SEO and AI visibility audit</Link>.
            </p>
          </div>
          <div className="trio">
            {trio.map((c, k) => (
              <div key={c.t} data-reveal style={{ "--d": `${k * 90}ms` }}>
                <span className="ind-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{c.icon}</svg></span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> On the results page</span>
              <h2 className="h2" data-reveal>What a first-page <em>result looks like.</em></h2>
            </div>
            <p className="lead" data-reveal>Searches buyers make every day, and how three of the businesses I work with show up for them.</p>
          </div>
          <SearchShowcase set="seo" label="SEO in action" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>04</b> How it works</span>
            <h2 className="h2" data-reveal>From first call to <em>first page.</em></h2>
            <p data-reveal>
              You work with a senior strategist, not an account manager. I lead the plan, guide whoever ships the work and
              report on what it brings in. <Link href="/about" className="body-link">Read how I work</Link>.
            </p>
            <div className="btn-row" data-reveal><BookButton className="btn">Start with a free call</BookButton></div>
          </div>
          <ol className="vtl">
            {steps.map((s, k) => (
              <li key={s.t} data-reveal style={{ "--d": `${k * 90}ms` }}>
                <span className="n">{k + 1}</span>
                <span className="when">{s.when}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>05</b> Is it time?</span>
              <h2 className="h2" data-reveal>Six signs SEO is your <em>next best move.</em></h2>
            </div>
            <p className="lead" data-reveal>
              If more than two sound familiar, a strategy call will show you where the quickest wins are. If location is the
              issue, start with <Link href="/services#local-seo" className="body-link">local SEO and Google Business Profile</Link>.
            </p>
          </div>
          <ul className="signs">{signs.map((s) => <li key={s} data-reveal>{s}</li>)}</ul>
        </div>
      </section>

      <Projects kicker="Projects" title={<>Businesses I’ve <em>ranked.</em></>} lead="From a digital agency to a hypnotherapist and a California contractor." />

      <Faq title={<>SEO, <em>answered.</em></>} faqs={faqs} className="section paper" />

      <FinalCTA title={<>Let’s get you <em>found first.</em></>} cta="Book my SEO strategy call" secondary={null} />
      <Schema data={serviceSchema({ slug: "seo", name: "SEO services", serviceType: "Search Engine Optimization", description, faqs })} />
    </>
  );
}
