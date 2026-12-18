import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import ServiceNav from "@/components/ServiceNav";
import ServiceVisual from "@/components/ServiceVisuals";
import EngagementOptions from "@/components/EngagementOptions";
import { site, shareImage } from "@/lib/site";
import { pillars, services, engagements, servicePages } from "@/lib/services";
import { Schema } from "@/components/ServiceParts";

const title = "SEO Services: Audit, Monthly SEO Leadership or Project Consulting | Tariq Riaz Dina";
const description = "Choose how we work together: a one-time SEO and AI visibility audit, monthly SEO leadership or project consulting, with clear deliverables and ownership.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services" },
  openGraph: { images: [shareImage], title, description, url: "https://tariqriazdina.com/services" },
  twitter: { card: "summary_large_image", images: [shareImage.url], title, description },
};

const svcFaqs = [
  { q: "Where should I start?", a: "Most businesses start with a free strategy call. If the priorities aren’t clear yet, a one-time audit shows what to fix first, in order of business impact." },
  { q: "Can I combine services?", a: "Yes. Buyers move between Google, Maps and AI assistants, so ranking work, AEO and GEO are usually planned together. Monthly SEO leadership covers all three." },
  { q: "Do you work alongside my team or agency?", a: "Yes. I set the priorities and brief your developers, writers or agency, then review the changes before they go live." },
  { q: "How do you report progress?", a: "Monthly, in plain English: calls, inquiries and bookings from search, alongside rankings, Maps visibility and how AI assistants describe you." },
];

const schema = [
  ...services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.body,
    url: s.page ? `${site.url}${s.page}` : `${site.url}/services#${s.slug}`,
    provider: { "@type": "Person", name: site.name, url: site.url },
    areaServed: ["US", "GB", "AE", "CA", "AU"],
  })),
  {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Ways to work with Tariq Riaz Dina",
    itemListElement: engagements.map((e) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: e.name, description: `${e.fit} ${e.output}` } })),
  },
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

const pageName = Object.fromEntries(servicePages.map((p) => [p.href, p.name.replace("SEO and AI visibility audit", "audit")]));

export default function ServicesPage() {
  let n = 0;
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker" data-reveal>Services</span>
          <h1 className="h1" data-reveal>Choose how we <em>work together.</em></h1>
          <p className="lead" data-reveal>
            A one-time audit, monthly SEO leadership or project consulting. Each option has its own scope, timing and
            owner, and you work directly with me in all three.
          </p>
          <div className="btn-row" data-reveal>
            <BookButton className="btn">Book a free strategy call</BookButton>
            <Link href="#fit" className="btn btn-line">Which service fits my problem?</Link>
          </div>
        </div>
      </section>

      <section className="section-sm" id="hire">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal>Ways to work together</span>
              <h2 className="h2" data-reveal>Do I need an SEO audit, a project <em>or ongoing support?</em></h2>
            </div>
            <p className="lead answer" data-reveal>An audit for priorities, a project for one defined change, or ongoing support for regular work.</p>
          </div>
          <EngagementOptions />
          <p className="muted small eng-note" data-reveal>Scope and price are agreed in writing after a free strategy call, before any work starts.</p>
        </div>
      </section>

      <section className="section sand" id="fit">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal>Which service fits</span>
              <h2 className="h2" data-reveal>Which service fits <em>my problem?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Start from the problem you can see. Each page below answers one owner’s question.</p>
          </div>
          <ul className="fit-list" data-reveal>
            {servicePages.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>
                  <small>{p.name}</small>
                  <b>{p.q}</b>
                  <span className="arr" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceNav />

      {pillars.map((p, pk) => (
        <section key={p.id} className={pk === 1 ? "paper" : ""}>
          <div className="wrap">
            <div className="pillar-head">
              <span className="kicker" data-reveal><b>0{pk + 1}</b> {p.label}</span>
              <h2 className="h2" data-reveal>{p.q}</h2>
              <p className="lead answer" data-reveal>{p.text}</p>
            </div>
            {services.filter((s) => s.pillar === p.id).map((s) => {
              n += 1;
              return (
                <article key={s.slug} id={s.slug} className={`svc ${n % 2 === 0 ? "flip" : ""}`}>
                  <div className="svc-copy">
                    <span className="svc-n" data-reveal>Service {String(n).padStart(2, "0")}</span>
                    <p className="svc-name" data-reveal>{s.name}</p>
                    <h3 className="h2" data-reveal>{s.headline}</h3>
                    <p data-reveal>{s.body}</p>
                    {s.more && <p className="svc-more" data-reveal>{s.more.pre} <Link href={s.more.href} className="body-link">{s.more.text}</Link>.</p>}
                    <ul className="incl" data-reveal>{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                    <div className="btn-row" data-reveal>
                      {s.page
                        ? <Link href={s.page} className="btn">See the {pageName[s.page]} page</Link>
                        : <BookButton className="btn">Book a free strategy call</BookButton>}
                    </div>
                  </div>
                  <div data-reveal><ServiceVisual slug={s.slug} /></div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section className="section paper">
        <div className="wrap faq-grid">
          <div>
            <span className="kicker" data-reveal>Questions</span>
            <h2 className="h2" data-reveal>What do owners ask <em>before choosing?</em></h2>
            <p className="lead answer" data-reveal style={{ marginTop: 20 }}>Where to start, combining services and reporting.</p>
            <p className="lead" data-reveal style={{ marginTop: 20 }}>See the projects I’ve worked on in <Link href="/results" className="link-u">selected work</Link>.</p>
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

      <FinalCTA title={<>Not sure which option <em>fits?</em></>} text="Book a free 30-minute call. We’ll agree which option fits and the three priorities to start with." cta="Book a free strategy call" secondary={null} />
      <Schema data={schema} />
    </>
  );
}
