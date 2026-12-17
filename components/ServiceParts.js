import Link from "next/link";
import ResultCard from "@/components/ResultCard";
import { getPublishedResults, toPublic } from "@/lib/results";
import { site } from "@/lib/site";

// Structured data. Render it LAST on a page: a hidden <script> as the first
// element stops Next.js from scrolling a new page to the top on navigation.
export function Schema({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Crumbs({ name, trail = [["/services", "Services"]] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol><li><Link href="/">Home</Link></li>{trail.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}<li aria-current="page">{name}</li></ol>
    </nav>
  );
}

export function serviceSchema({ slug, name, serviceType, description, faqs }) {
  const url = `${site.url}/services/${slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      serviceType,
      description,
      url,
      areaServed: "Worldwide",
      provider: { "@type": "Person", name: site.name, url: site.url, jobTitle: site.title },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: serviceType, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

export function Projects({ kicker, title, lead, className = "section" }) {
  const projects = getPublishedResults().slice(0, 3).map(toPublic);
  if (!projects.length) return null;
  return (
    <section className={className}>
      <div className="wrap">
        <div className="s-head">
          <div>
            <span className="kicker" data-reveal>{kicker}</span>
            <h2 className="h2" data-reveal>{title}</h2>
          </div>
          {lead && <p className="lead" data-reveal>{lead}</p>}
        </div>
        <div className="rgrid">{projects.map((r) => <ResultCard key={r.slug} r={r} />)}</div>
      </div>
    </section>
  );
}

export function Faq({ kicker = "Questions", title, aside, faqs, className = "section sand" }) {
  return (
    <section className={className}>
      <div className="wrap faq-grid">
        <div>
          <span className="kicker" data-reveal>{kicker}</span>
          <h2 className="h2" data-reveal>{title}</h2>
          {aside && <div className="lead" data-reveal style={{ marginTop: 20 }}>{aside}</div>}
        </div>
        <div className="faq" data-reveal>
          {faqs.map((f, k) => (
            <details key={f.q} open={k === 0}>
              <summary>{f.q}<span className="pm" aria-hidden /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
