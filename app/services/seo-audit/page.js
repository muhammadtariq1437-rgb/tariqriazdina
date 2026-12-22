import { shareImage } from "@/lib/site";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import { AuditReport } from "@/components/Illustrations";
import { Crumbs, Faq, SampleLabel, Schema, serviceSchema } from "@/components/ServiceParts";

const title = "SEO and AI Visibility Audit | Tariq Riaz Dina";
const description = "An SEO and AI visibility audit: tracking, technical health, content, local presence and AI answers, turned into a 90-day plan ranked by business impact.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services/seo-audit" },
  openGraph: { type: "website", images: [shareImage], title, description, url: "/services/seo-audit" },
  twitter: { card: "summary_large_image", images: [shareImage], title, description },
};

const faqs = [
  { q: "Who implements the fixes?", a: "Your team, developer or agency, using the plan. I can brief them and review the changes, or we agree who makes each change before work starts." },
  { q: "Do I need to give you access?", a: "Read access to Search Console and GA4 makes the audit far more useful. Without it I work from public data and say what I couldn’t check." },
  { q: "Is the audit useful if we never work together again?", a: "Yes. The plan is yours to keep, and it’s written for whoever implements it." },
  { q: "Does the audit cover AI search?", a: "Yes. I check how Google’s AI answers and assistants such as ChatGPT, Gemini and Perplexity describe you for a set of buyer prompts, and which sources they cite." },
];

const dropSteps = [
  ["Check tracking", "Did a form, call tracking number or GA4 tag change? A broken tag looks like a traffic drop."],
  ["Compare queries", "In Search Console, compare the same weeks before and after. Which queries lost clicks?"],
  ["Compare landing pages", "Which pages lost those clicks? Was one redesigned, moved or set to noindex?"],
  ["Then change the site", "Fix the cause you found, not the one you suspect."],
];

const scope = [
  ["Tracking", ["Forms, calls and bookings recorded", "Search Console and GA4 set up correctly"]],
  ["Technical health", ["Crawling and indexing", "Core Web Vitals", "Redirects and site structure"]],
  ["Content", ["Search intent by page", "Service-page gaps", "Internal links to service pages"]],
  ["Local presence", ["Business Profile", "Name, address and phone consistency", "Town and service-area pages"]],
  ["AI visibility", ["How assistants describe you", "Sources they cite", "Schema and entity clarity"]],
];

const process = [
  ["Free call and scope", "We agree what the audit covers and when you’ll get it."],
  ["Access and review", "Read access to your tools, then the review itself."],
  ["Walkthrough call", "I take you through the findings and answer questions."],
  ["Your 90-day plan", "Fixes ordered by impact, each with an owner and a check."],
];

// Sample finding for an illustrative remodeler. Not client data.
const finding = [
  ["Issue", "The kitchen remodeling page was set to noindex during a site redesign."],
  ["Business impact", "Google can’t show the page, so searches for kitchen remodeling in your town land on a blog post or a competitor."],
  ["Recommended fix", "Remove the noindex tag, add the page to the sitemap and request indexing in Search Console."],
  ["Test", "URL Inspection shows the page is on Google, and impressions return for its queries in Search Console."],
];

// Sample plan structure. Phases are an example; your plan is set by the audit.
const plan = [
  ["Weeks 1 to 2", "Tracking and critical technical fixes"],
  ["Weeks 3 to 6", "Service pages and internal links"],
  ["Weeks 7 to 12", "Local presence, authority and AI visibility"],
];

export default function SeoAuditPage() {
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap split">
          <div>
            <Crumbs name="SEO audit" />
            <span className="kicker">SEO and AI visibility audit</span>
            <h1 className="h1">SEO and AI <em>visibility audit.</em></h1>
            <p className="lead">
              A review of your tracking, technical health, content, local presence and AI visibility, turned into a 90-day
              plan ranked by business impact.
            </p>
            <div className="btn-row">
              <BookButton className="btn">Book a free strategy call</BookButton>
              <Link href="#sample" className="btn btn-line">See a sample finding</Link>
            </div>
          </div>
          <AuditReport />
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>01</b> The short answer</span>
            <h2 className="h2" data-reveal>What should I fix first if organic <em>inquiries suddenly drop?</em></h2>
            <div className="answer-box" data-reveal>
              <p>Verify tracking first. Then compare queries and landing pages before changing the site.</p>
            </div>
          </div>
          <ol className="vtl">
            {dropSteps.map(([t, d], k) => (
              <li key={t} data-reveal style={{ "--d": `${k * 90}ms` }}>
                <span className="n">{k + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Scope</span>
              <h2 className="h2" data-reveal>What does the audit <em>cover?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Tracking, technical health, content, local presence and AI visibility.</p>
          </div>
          <div className="tool-groups scope-groups" data-reveal>
            {scope.map(([g, items]) => <div key={g}><h3>{g}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>03</b> Turnaround</span>
            <h2 className="h2" data-reveal>How long does the <em>audit take?</em></h2>
            <p className="answer" data-reveal>Turnaround is agreed before work starts, based on your site’s size and the access you can share.</p>
            <div className="btn-row" data-reveal><BookButton className="btn">Book a free strategy call</BookButton></div>
          </div>
          <ol className="vtl">
            {process.map(([t, d], k) => (
              <li key={t} data-reveal style={{ "--d": `${k * 90}ms` }}>
                <span className="n">{k + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section sand" id="sample">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>04</b> Sample finding</span>
              <h2 className="h2" data-reveal>What does a finding <em>look like?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Each finding states the issue, its business impact, the fix and how to test it.</p>
          </div>
          <div className="finding" data-reveal>
            <SampleLabel>Sample · an illustrative remodeler, not client data</SampleLabel>
            <dl>{finding.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>05</b> The 90-day plan</span>
              <h2 className="h2" data-reveal>What happens in the <em>90-day plan?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Fixes in order of impact, each with an owner and a check that shows it worked.</p>
          </div>
          <SampleLabel>Sample plan structure · your phases are set by the audit</SampleLabel>
          <ol className="plan-phases" data-reveal>
            {plan.map(([w, t]) => <li key={w}><span>{w}</span><b>{t}</b></li>)}
          </ol>
          <p className="muted small on-dark" data-reveal>
            Who makes each change is agreed in the plan. See <Link href="/services#hire" className="link-u">ways to work together</Link> if
            you’d like help after the audit.
          </p>
        </div>
      </section>

      <Faq title={<>What do owners ask <em>about the audit?</em></>} faqs={faqs} className="section paper" />

      <FinalCTA title={<>What’s holding your <em>inquiries back?</em></>} text="Book a free 30-minute call. We’ll agree what the audit should cover and the first three things to check." cta="Book a free strategy call" secondary={null} />
      <Schema data={serviceSchema({ slug: "seo-audit", name: "SEO and AI visibility audit", serviceType: "SEO audit", description, faqs })} />
    </>
  );
}
