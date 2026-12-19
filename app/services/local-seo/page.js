import { shareImage } from "@/lib/site";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import SearchShowcase from "@/components/SearchShowcase";
import { Crumbs, Faq, RelatedProject, SampleLabel, Schema, serviceSchema } from "@/components/ServiceParts";
import { GuideLink } from "@/components/BlogParts";

const title = "Local SEO for Businesses That Depend on Nearby Customers | Tariq Riaz Dina";
const description = "Local SEO for Google Maps, Business Profiles and local calls: what affects where you appear, what distance limits, and a sample profile audit.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services/local-seo" },
  openGraph: { type: "website", images: [shareImage], title, description, url: "/services/local-seo" },
  twitter: { card: "summary_large_image", images: [shareImage], title, description },
};

const faqs = [
  { q: "Can I rank in Maps in a town where I have no office?", a: "It’s harder, because distance matters. A page for that town can still help you appear in the regular search results there." },
  { q: "Should I add a virtual office to show up in more towns?", a: "No. Google’s guidelines don’t allow virtual offices unless they’re staffed during business hours, and an ineligible address can get a profile suspended." },
  { q: "Do reviews affect where I appear in Maps?", a: "Google says review count and score are part of prominence. Replying to reviews also shows buyers you respond." },
  { q: "How long do local SEO changes take?", a: "Profile fixes can show within weeks. Reviews and local mentions build over months. I set expectations for your market after the audit." },
];

const canChange = [
  "Categories and services on your Business Profile",
  "Service and town pages on your website",
  "Reviews, and how you reply to them",
  "Name, address and phone, matched everywhere",
  "Local links and mentions",
];

const cannotChange = [
  "Where the searcher is standing",
  "Your verified business address",
  "Google’s rules for service-area businesses",
];

// Sample profile audit for an illustrative contractor. Not client data.
const profileAudit = [
  ["Primary category", "“Contractor”", "Use the most specific category that fits, such as “Kitchen remodeler”."],
  ["Services", "3 of 9 services listed", "Add each service you sell, in the words buyers use."],
  ["Service area", "Not set", "Set the towns you actually serve."],
  ["Reviews", "Last review 7 months ago; 2 of 18 answered", "Ask recent customers for reviews and reply to each one."],
  ["Name, address, phone", "Different phone number on two directories", "Make the details match on your site, profile and main directories."],
  ["Calls and directions", "Not separated by source", "Tag the website link and track profile calls, so Maps inquiries can be counted."],
];

export default function LocalSeoPage() {
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap">
          <Crumbs name="Local SEO" />
          <span className="kicker">Local SEO</span>
          <h1 className="h1">Local SEO for businesses that depend on <em>nearby customers.</em></h1>
          <p className="lead">
            Google Maps, your Business Profile and the calls they bring. I help you compete where nearby buyers search, within
            the limits of where your business is based.
          </p>
          <div className="btn-row">
            <BookButton className="btn">Book a free strategy call</BookButton>
            <Link href="#sample" className="btn btn-line">See a sample profile audit</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>01</b> The short answer</span>
            <h2 className="h2" data-reveal>Why do competitors appear on Google Maps <em>closer to my customers?</em></h2>
            <div className="answer-box" data-reveal>
              <p>Distance matters. Check relevance and prominence before assuming a technical issue.</p>
            </div>
            <p data-reveal>
              Google says local results are based mainly on three things: how well a profile matches the search (relevance),
              how far the business is from the searcher (distance) and how well known it is (prominence). A competitor a few
              streets from your customer starts with an advantage you can’t remove, so the work goes into the other two.
            </p>
          </div>
          <div className="trio-aside" data-reveal>
            <h3 className="h3" style={{ marginBottom: 16 }}>Before you change anything</h3>
            <ul className="takeaways">
              <li>Search from where your customers are, not from your office.</li>
              <li>Compare categories, services and reviews with the businesses above you.</li>
              <li>Check the profile is verified and its details match your website.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Location limits</span>
              <h2 className="h2" data-reveal>What can local SEO change, <em>and what can’t it?</em></h2>
            </div>
            <p className="lead answer" data-reveal>It can improve relevance and prominence. It can’t move your address closer to every searcher.</p>
          </div>
          <div className="can-grid" data-reveal>
            <div className="can yes"><h3>Can improve</h3><ul>{canChange.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div className="can no"><h3>Can’t change</h3><ul>{cannotChange.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </div>
          <p className="muted small" data-reveal style={{ marginTop: 20 }}>
            Towns far from your address are harder to win in Maps. A page for each town you serve helps you appear in the
            regular results there. See the <Link href="/services/seo" className="link-u">SEO page</Link> for how service pages are planned.
          </p>
        </div>
      </section>

      <section className="section sand" id="sample">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> Sample profile audit</span>
              <h2 className="h2" data-reveal>What does a Business Profile <em>audit check?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Category, services, area, reviews and consistency, each with a fix you can act on.</p>
          </div>
          <div data-reveal>
            <SampleLabel>Sample · an illustrative contractor, not client data</SampleLabel>
            <div className="table-scroll" role="region" aria-label="Sample Business Profile audit" tabIndex={0}>
              <table className="cmp audit-tbl">
                <thead><tr><th scope="col">Check</th><th scope="col">Found</th><th scope="col">Fix</th></tr></thead>
                <tbody>{profileAudit.map(([c, f, x]) => <tr key={c}><th scope="row">{c}</th><td>{f}</td><td>{x}</td></tr>)}</tbody>
              </table>
            </div>
            <GuideLink slug="google-business-profile-optimization-checklist" before="To run these checks on your own profile, use the " anchor="Google Business Profile checklist and tracking sheet" />
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>04</b> Illustrative examples</span>
              <h2 className="h2" data-reveal>How might a local business <em>appear in search?</em></h2>
            </div>
            <p className="lead answer" data-reveal>These examples are recreated from the site’s live title and description. They aren’t ranking captures.</p>
          </div>
          <SearchShowcase set="local-seo" label="Local SEO illustrative examples" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>05</b> Measurement</span>
            <h2 className="h2" data-reveal>How do you measure <em>local calls?</em></h2>
            <p className="answer" data-reveal>Profile calls and directions, plus a dated Maps check from set locations.</p>
            <p data-reveal>
              Not every call is from SEO. Profile calls include past customers and referrals, so I report them next to
              website inquiries and the Maps check, not as a single number.
            </p>
            <div className="btn-row" data-reveal><BookButton className="btn">Book a free strategy call</BookButton></div>
          </div>
          <div className="tiles" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {[["Profile calls", "Calls from the Business Profile, month by month."], ["Directions", "Direction requests, by month."], ["Maps check", "Where you appear from set points in each town, on a set date."], ["Website inquiries", "Form fills and bookings from local pages."]].map(([b, t]) => (
              <div key={b} data-reveal><b>{b}</b><span>{t}</span></div>
            ))}
          </div>
        </div>
      </section>

      <RelatedProject
        slug="mazzamuto-construction"
        question={<>Which project covers <em>several towns?</em></>}
        answer="Mazzamuto Construction has service pages for five Contra Costa County towns."
        why="City pages show coverage, not rankings. See the evidence each town needs."
      />

      <Faq title={<>What do owners ask <em>about local SEO?</em></>} faqs={faqs} className="section paper" />

      <FinalCTA title={<>Where should nearby buyers <em>find you first?</em></>} text="Book a free 30-minute call. You’ll leave with three priorities for your Business Profile and local pages." cta="Book a free strategy call" secondary={null} />
      <Schema data={serviceSchema({ slug: "local-seo", name: "Local SEO", serviceType: "Local SEO", description, faqs })} />
    </>
  );
}
