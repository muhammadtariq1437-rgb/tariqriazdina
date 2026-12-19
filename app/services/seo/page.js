import { shareImage } from "@/lib/site";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import SearchShowcase from "@/components/SearchShowcase";
import { PlanPortrait } from "@/components/Illustrations";
import { Crumbs, Faq, RelatedProject, SampleLabel, Schema, serviceSchema } from "@/components/ServiceParts";

const title = "SEO for Service Businesses | Tariq Riaz Dina";
const description = "SEO for service businesses: I help your service pages win the searches buyers make when they are ready to call, not just the advice searches around them.";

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
  { q: "What is included in your SEO services?", a: "Technical SEO, keyword and intent research, service and location pages, on-page optimization, internal linking, schema, authority building and monthly reporting on the inquiries search brings in." },
  { q: "Do you guarantee first-page rankings?", a: "No honest consultant can, because Google decides rankings. What I guarantee is a clear plan, work prioritized by impact and transparent reporting on what is moving." },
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
  { when: "Weeks 1–3", t: "Audit and opportunity map", d: "Technical health, content gaps and competitors, ranked by impact on leads." },
  { when: "Months 1–3", t: "Fix and build", d: "Technical fixes shipped, key pages rewritten and new pages launched in priority order." },
  { when: "Month 3 onward", t: "Grow and report", d: "Authority, new content and a monthly review of the inquiries search brings in." },
];

const signs = [
  "Competitors outrank you for your main services",
  "Most inquiries come from referrals or paid ads",
  "Your site gets visitors but few inquiries",
  "Traffic dropped after a redesign or migration",
  "You serve several areas but rank in only one",
  "You don’t know which searches bring customers",
];

// Sample page audit for an illustrative remodeling business. Not client data.
const audit = [
  { q: "kitchen remodel cost", now: "Blog: “How much does a kitchen remodel cost?”", should: "The same article. It matches the advice intent.", fix: "Keep it. Add a clear link to the kitchen remodeling service page." },
  { q: "kitchen remodeling contractor in [town]", now: "Blog: the cost article", should: "Kitchen remodeling service page", fix: "Name the service and town in the service page title and first lines. Link to it from the article." },
  { q: "bathroom remodel near me", now: "Homepage", should: "Bathroom remodeling service page", fix: "Add the service area, process and project proof to the service page." },
];

export default function SeoPage() {
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap split">
          <div>
            <Crumbs name="SEO" />
            <span className="kicker">SEO services</span>
            <h1 className="h1">SEO for <em>service businesses.</em></h1>
            <p className="lead">
              I help your service pages win the searches buyers make when they’re ready to call, not just the advice searches
              around them.
            </p>
            <div className="btn-row">
              <BookButton className="btn">Book a free strategy call</BookButton>
              <Link href="#sample" className="btn btn-line">See a sample page audit</Link>
            </div>
          </div>
          <PlanPortrait />
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>01</b> The short answer</span>
            <h2 className="h2" data-reveal>Why does my website rank for advice but <em>miss searches for my services?</em></h2>
            <div className="answer-box" data-reveal>
              <p>Helpful articles attract readers while service pages leave buyers’ questions unanswered.</p>
            </div>
            <p data-reveal>
              Someone searching “kitchen remodel cost” wants advice. Someone searching “kitchen remodeling contractor” wants
              to hire. SEO (search engine optimization) makes sure each search lands on the page built for it, and that the
              service page answers what a buyer needs before they call.
            </p>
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
              <li>SEO can bring inquiries without paying for each click.</li>
              <li>Google rewards the page that answers the searcher best, not the longest page.</li>
              <li>The same foundations decide whether AI answers mention you.</li>
              <li>Pages that rank can keep working for you long after they’re published.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section sand" id="sample">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Sample page audit</span>
              <h2 className="h2" data-reveal>What does a page audit <em>look like?</em></h2>
            </div>
            <p className="lead answer" data-reveal>It compares each search with the page that ranks, then fixes the page that should.</p>
          </div>
          <div data-reveal>
            <SampleLabel>Sample · an illustrative remodeling business, not client data</SampleLabel>
            <div className="table-scroll" role="region" aria-label="Sample query-to-page comparison" tabIndex={0}>
              <table className="cmp audit-tbl">
                <thead><tr><th scope="col">Search</th><th scope="col">Page that ranks now</th><th scope="col">Page that should</th><th scope="col">Fix</th></tr></thead>
                <tbody>
                  {audit.map((r) => <tr key={r.q}><th scope="row">“{r.q}”</th><td>{r.now}</td><td>{r.should}</td><td>{r.fix}</td></tr>)}
                </tbody>
              </table>
            </div>
          </div>
          <div className="before-after" data-reveal>
            <SampleLabel>Sample · revised service introduction</SampleLabel>
            <div className="ba-grid">
              <div className="ba before"><span>Before</span><p>Welcome to our kitchen remodeling page. We are passionate about quality and have years of experience delivering beautiful results.</p></div>
              <div className="ba after"><span>After</span><p>Kitchen remodeling in [town] and nearby areas. We handle design, permits and construction, and give you a written estimate before work starts.</p></div>
            </div>
            <p className="muted small">The revision names the service and area, then answers what a buyer checks first: who does the work and what happens next.</p>
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> What I work on</span>
              <h2 className="h2" data-reveal>What does SEO work <em>include?</em></h2>
            </div>
            <p className="lead" data-reveal>
              Technical fixes, content and authority. Where you start depends on what holds you back, so most work begins with an{" "}
              <Link href="/services/seo-audit" className="body-link">SEO and AI visibility audit</Link>.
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
              <span className="kicker" data-reveal><b>04</b> Illustrative examples</span>
              <h2 className="h2" data-reveal>How might a service page <em>appear in Google?</em></h2>
            </div>
            <p className="lead answer" data-reveal>These examples are recreated from each site’s live title and description. They aren’t ranking captures.</p>
          </div>
          <SearchShowcase set="seo" label="SEO in action" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>05</b> How it works</span>
            <h2 className="h2" data-reveal>What happens after <em>the first call?</em></h2>
            <p className="answer" data-reveal>An audit, then fixes and new pages in priority order, reviewed every month.</p>
            <p data-reveal>
              You work with a senior strategist, not an account manager. I lead the plan, guide whoever ships the work and
              report on what it brings in. <Link href="/about" className="body-link">Read how I work</Link>.
            </p>
            <div className="btn-row" data-reveal><BookButton className="btn">Book a free strategy call</BookButton></div>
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
              <span className="kicker" data-reveal><b>06</b> Is it time?</span>
              <h2 className="h2" data-reveal>How do I know SEO is <em>my next step?</em></h2>
            </div>
            <p className="lead answer" data-reveal>
              If two or more of these sound familiar. If location is the issue, start with{" "}
              <Link href="/services/local-seo" className="body-link">local SEO</Link>.
            </p>
          </div>
          <ul className="signs">{signs.map((s) => <li key={s} data-reveal>{s}</li>)}</ul>
        </div>
      </section>

      <RelatedProject
        slug="mindworx-hypnosis"
        question={<>Which project shows <em>this problem?</em></>}
        answer="MindWorx Hypnosis has a large article library that needs to lead readers to its service pages."
        why="Blog visits, service-page visits and completed consultations are measured separately."
      />

      <Faq title={<>What do owners ask <em>about SEO?</em></>} faqs={faqs} className="section paper" />

      <FinalCTA title={<>Which of your services should <em>rank first?</em></>} text="Book a free 30-minute call. You’ll leave with three priorities for your service pages." cta="Book a free strategy call" secondary={null} />
      <Schema data={serviceSchema({ slug: "seo", name: "SEO services", serviceType: "Search Engine Optimization", description, faqs })} />
    </>
  );
}
