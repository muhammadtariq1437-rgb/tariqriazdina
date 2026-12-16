import Link from "next/link";
import { notFound } from "next/navigation";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import ResultCard from "@/components/ResultCard";
import SearchShowcase from "@/components/SearchShowcase";
import { getPublishedResults, toPublic } from "@/lib/results";
import { getServicePage, servicePages } from "@/lib/servicePages";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) return {};
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: `/services/${p.slug}` },
    openGraph: { title: p.title, description: p.description, url: `${site.url}/services/${p.slug}` },
    twitter: { card: "summary_large_image", title: p.title, description: p.description },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) notFound();

  const projects = getPublishedResults().slice(0, 3).map(toPublic);
  const caseSlugs = getPublishedResults().map((r) => r.slug);
  const related = p.related.map(getService).filter(Boolean);
  const others = servicePages.filter((o) => o.slug !== p.slug);
  const url = `${site.url}/services/${p.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${p.long} (${p.name})`,
      serviceType: p.long,
      description: p.description,
      url,
      provider: { "@type": "Person", name: site.name, url: site.url },
      areaServed: "Worldwide",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: p.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="page-hero hero-iris">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol><li><Link href="/">Home</Link></li><li><Link href="/services">Services</Link></li><li aria-current="page">{p.name}</li></ol>
          </nav>
          <span className="kicker">{p.kicker}</span>
          <h1 className="h1">{p.h1}</h1>
          <p className="lead">{p.lead}</p>
          <div className="btn-row">
            <BookButton className="btn">{p.cta}</BookButton>
            <Link href="/results" className="btn btn-line">See client results</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap svc-intro">
          <div>
            <span className="kicker" data-reveal><b>01</b> The basics</span>
            <h2 className="h2" data-reveal>{p.whatTitle}</h2>
            <p className="lead" data-reveal>{p.what}</p>
            <h3 className="h3" data-reveal style={{ marginTop: 32 }}>{p.whyTitle}</h3>
            <p data-reveal>{p.why}</p>
          </div>
          <div data-reveal>
            <h3 className="h3">What’s included</h3>
            <ul className="incl">{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="dark console-sec">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> In practice</span>
              <h2 className="h2" data-reveal>{p.showcaseTitle}</h2>
            </div>
            <p className="lead" data-reveal>Examples built with my ranking projects. Each site’s domain, title and description are copied from the live site.</p>
          </div>
          <SearchShowcase ids={p.scenes} label={`${p.name} example: my ranking projects`} caseStudies={caseSlugs} />
          <p className="console-note">These are illustrations of sample placements, not live results. No platform endorses this site.</p>
        </div>
      </section>

      <section className="section dark" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> How it works</span>
              <h2 className="h2" data-reveal>Your first <em>90 days.</em></h2>
            </div>
          </div>
          <div className="steps" data-reveal>
            {p.steps.map((s, k) => (
              <div key={s.title} className="step" style={{ "--d": `${400 + k * 500}ms` }}>
                <span className="when">{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="s-head">
              <div>
                <span className="kicker" data-reveal><b>04</b> Projects</span>
                <h2 className="h2" data-reveal>Projects I’ve <em>ranked.</em></h2>
              </div>
              <p className="lead" data-reveal>Real businesses, with their live websites. Metrics are added to each case study once they are documented.</p>
            </div>
            <div className="rgrid">{projects.map((r) => <ResultCard key={r.slug} r={r} />)}</div>
          </div>
        </section>
      )}

      <section className="section sand">
        <div className="wrap faq-grid">
          <div>
            <span className="kicker" data-reveal>Questions</span>
            <h2 className="h2" data-reveal>{p.name}, <em>answered.</em></h2>
            <div className="svc-links" data-reveal>
              <p className="muted">Related services</p>
              <ul>
                {others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="card-link">{o.long} ({o.name})</Link></li>)}
                {related.map((s) => <li key={s.slug}><Link href={`/services#${s.slug}`} className="card-link">{s.name}</Link></li>)}
              </ul>
            </div>
          </div>
          <div className="faq" data-reveal>
            {p.faqs.map((f, k) => (
              <details key={f.q} open={k === 0}>
                <summary>{f.q}<span className="pm" aria-hidden /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA title={<>Let’s plan your <em>{p.name} growth.</em></>} cta={p.cta} />
    </>
  );
}
