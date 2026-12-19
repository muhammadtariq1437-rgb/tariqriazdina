import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/original/FinalCTA";
import ServiceNav from "@/components/original/ServiceNav";
import ServiceVisual from "@/components/original/ServiceVisuals";
import { site } from "@/lib/site";
import { pillars, services, engagements } from "@/lib/original/services";
import { getVisibleResults, toPublic } from "@/lib/results";
import { Schema } from "@/components/original/ServiceParts";

export const metadata = {
  title: "SEO, AEO & GEO Services",
  description: "Local SEO, international SEO, technical audits, Answer Engine Optimization, Generative Engine Optimization, SEO consulting and fractional SEO strategy, all in one place.",
  alternates: { canonical: "/services" },
};

const svcFaqs = [
  { q: "Where should I start?", a: "Most businesses start with a strategy call and an audit. It shows exactly where the biggest opportunities are, so every hour and every budget goes where it counts." },
  { q: "Can I combine services?", a: "Yes. Most clients combine ranking work with AEO and GEO, because buyers move between Google, Maps and AI assistants. A fractional engagement covers all of it." },
  { q: "Do you work alongside my team or agency?", a: "Yes. I often set the strategy and guide in-house teams, writers, developers or agencies, so the work they ship lines up with the plan." },
  { q: "How do you report progress?", a: "Monthly, in plain English: leads, calls and revenue from search, alongside rankings, map visibility and AI share of voice." },
];

const schema = [
  ...services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.body,
    url: `${site.url}/services#${s.slug}`,
    provider: { "@type": "Person", name: site.name, url: site.url },
    areaServed: ["US", "GB", "AE", "CA", "AU"],
  })),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: svcFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
    ],
  },
];

// Proof only from a case that actually included this service.
const proofFor = (slug) => getVisibleResults().map(toPublic).find((r) => (r.services || []).includes(slug) && r.headline?.value);

// Buttons that name a deliverable but open the booking calendar get one line
// saying so. The button wording itself is unchanged.
const bookHints = {
  "Plan my international growth": "Opens my calendar to book a free 30-minute call. Your plan follows the call.",
  "Request my audit": "Opens my calendar to book a free 30-minute call, where we agree the audit scope.",
  "Request an audit": "Opens my calendar to book a free 30-minute call, where we agree the audit scope.",
  "Get my AEO roadmap": "Opens my calendar to book a free 30-minute call. Your roadmap follows the call.",
  "Check my AI visibility": "Opens my calendar to book a free 30-minute call, where we look at your AI visibility together.",
};

export default function ServicesPage() {
  let n = 0;
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker" data-reveal>Services</span>
          <h1 className="h1" data-reveal>Rank on Google. <em>Become the answer</em> in AI.</h1>
          <p className="lead" data-reveal>
            Seven services, three pillars, one goal: more of the right customers finding you on Google, in Maps and in the
            AI assistants they trust.
          </p>
          <div className="btn-row" data-reveal>
            <BookButton className="btn">Book a strategy call</BookButton>
            <Link href="#hire" className="btn btn-line">Ways to hire me</Link>
          </div>
          <nav className="svc-pillars" aria-label="Core services" data-reveal>
            {[["seo", "SEO", "Search Engine Optimization"], ["aeo", "AEO", "Answer Engine Optimization"], ["geo", "GEO", "Generative Engine Optimization"]].map(([slug, n, long]) => (
              <Link key={slug} href={`/services/${slug}`} className="svc-pillar">
                <b>{n}</b><span>{long}</span><i>Explore {n} services</i>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <ServiceNav />

      {pillars.map((p, pk) => (
        <section key={p.id} className={pk === 1 ? "paper" : ""}>
          <div className="wrap">
            <div className="pillar-head">
              <span className="kicker" data-reveal><b>0{pk + 1}</b> {p.label}</span>
              <h2 className="h2" data-reveal>{p.title}</h2>
              <p className="lead" data-reveal>{p.text}</p>
            </div>
            {services.filter((s) => s.pillar === p.id).map((s) => {
              n += 1;
              const r = proofFor(s.slug);
              return (
                <article key={s.slug} id={s.slug} className={`svc ${n % 2 === 0 ? "flip" : ""}`}>
                  <div className="svc-copy">
                    <span className="svc-n" data-reveal>Service {String(n).padStart(2, "0")}</span>
                    <h3 className="svc-name" data-reveal>{s.name}</h3>
                    <h2 className="h2" data-reveal>{s.headline}</h2>
                    <p data-reveal>{s.body}</p>
                    {s.page && <p className="svc-more" data-reveal><Link href={s.page.href} className="body-link">{s.page.text}</Link>.</p>}
                    {s.more && <p className="svc-more" data-reveal>{s.more.pre} <Link href={s.more.href} className="body-link">{s.more.text}</Link>.</p>}
                    <ul className="incl" data-reveal>{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                    {r && r.headline?.value && (
                      <div className="proof" data-reveal>
                        <b>{r.headline.value}</b>
                        <span>{r.headline.label} · {r.client}{r.status !== "approved" ? " · pending verification" : ""} · <Link href={`/results/${r.slug}`} className="card-link">case study</Link></span>
                      </div>
                    )}
                    <div className="btn-row" data-reveal>
                      <BookButton className="btn">{s.cta}</BookButton>
                    </div>
                    {bookHints[s.cta] && <p className="book-hint">{bookHints[s.cta]}</p>}
                  </div>
                  <div data-reveal><ServiceVisual slug={s.slug} /></div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section className="section sand" id="hire">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal>Ways to work together</span>
              <h2 className="h2" data-reveal>Strategist, consultant, <em>or both.</em></h2>
            </div>
            <p className="lead" data-reveal>Every engagement starts with a free strategy call, so you know exactly what you’re getting before you commit.</p>
          </div>
          <div className="hire-grid">
            {engagements.map((e, k) => (
              <div key={e.name} className={`hire ${e.featured ? "featured" : ""}`} data-reveal style={{ "--d": `${k * 100}ms` }}>
                <span className="tag">{e.tag}</span>
                <h3>{e.name}</h3>
                <div className="role">{e.role}</div>
                <p className="desc">{e.desc}</p>
                <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <BookButton className="btn">{e.cta}</BookButton>
                {bookHints[e.cta] && <p className="book-hint">{bookHints[e.cta]}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap faq-grid">
          <div>
            <span className="kicker" data-reveal>Questions</span>
            <h2 className="h2" data-reveal>Choosing the <em>right start.</em></h2>
            <p className="lead" data-reveal style={{ marginTop: 20 }}>See the businesses I’ve ranked on the <Link href="/results" className="link-u">results page</Link>.</p>
          </div>
          <div className="faq" data-reveal>
            {svcFaqs.map((f, k) => (
              <details key={f.q} open={k === 0}>
                <summary>{f.q}<span className="pm" aria-hidden /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA title={<>Let’s find your <em>fastest win.</em></>} cta="Book my free strategy call" secondary={null} />
      <Schema data={schema} />
    </>
  );
}
