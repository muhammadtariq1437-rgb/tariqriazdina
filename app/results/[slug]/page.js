import Link from "next/link";
import { notFound } from "next/navigation";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import ListingCard from "@/components/ListingCard";
import ResultCard from "@/components/ResultCard";
import EvidenceGallery from "@/components/EvidenceGallery";
import { CaseVisual } from "@/components/CaseVisual";
import { Schema } from "@/components/ServiceParts";
import { getResult, getVisibleResults, toPublic } from "@/lib/results";
import { caseStudies } from "@/lib/caseStudies";
import { site, shareImage } from "@/lib/site";

// Only visible records are built; any other slug returns 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return getVisibleResults().map((r) => ({ slug: r.slug }));
}

const domainOf = (u) => u?.replace(/^https?:\/\//, "").replace(/\/$/, "");

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const r = getResult(slug);
  if (!r) return {};
  const cs = caseStudies[slug];
  const title = `${r.client} Case Study: ${cs?.role || "SEO"} | ${site.name}`;
  const description = cs?.lead || r.summary || `Case study: ${r.client}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/results/${r.slug}` },
    robots: r.status === "approved" ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { images: [shareImage], type: "article", title, description, url: `${site.url}/results/${r.slug}` },
    twitter: { card: "summary_large_image", images: [shareImage.url], title, description },
  };
}

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default async function CasePage({ params }) {
  const { slug } = await params;
  const found = getResult(slug);
  if (!found) notFound();
  const r = toPublic(found);
  const cs = caseStudies[slug];
  const pending = r.status !== "approved";
  const others = getVisibleResults().filter((o) => o.slug !== slug).map(toPublic).slice(0, 2);

  const facts = [
    ["Business", r.client],
    ["Industry", r.industry],
    ["Market", r.geography],
    ["My role", cs?.role || r.contribution],
    ["Website", r.url ? <a href={r.url} className="card-link" {...ext}>{domainOf(r.url)}<span className="sr-only"> (opens in a new tab)</span></a> : null],
  ].filter(([, v]) => v);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Results", item: `${site.url}/results` },
        { "@type": "ListItem", position: 3, name: r.client, item: `${site.url}/results/${r.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${r.client} case study`,
      description: cs?.lead || r.summary,
      url: `${site.url}/results/${r.slug}`,
      author: { "@type": "Person", name: site.name, url: site.url },
      about: { "@type": "Organization", name: r.client, url: r.url },
      dateModified: "2026-12-17",
    },
  ];

  return (
    <>
      <section className={`page-hero case-hero ct-${cs?.theme || "iris"}`}>
        <div className="wrap case-hero-grid">
          <div>
            <nav aria-label="Breadcrumb" className="crumbs">
              <ol><li><Link href="/">Home</Link></li><li><Link href="/results">Results</Link></li><li aria-current="page">{r.client}</li></ol>
            </nav>
            {pending && <span className="badge-pending">Pending verification · preview only</span>}
            <span className="kicker">Case study · {r.industry}</span>
            <h1 className="h1 case-h1">{cs?.h1 || r.client}</h1>
            <p className="lead">{cs?.lead || r.summary}</p>
            <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          {r.listing && (
            <div className="case-serp">
              <span className="case-serp-l">How {r.client} describes itself to Google</span>
              <ListingCard r={r} />
              {cs?.services && (
                <p className="case-svc">Services: {cs.services.map(([l, h], i) => <span key={h}>{i ? " · " : ""}<Link href={h} className="card-link">{l}</Link></span>)}</p>
              )}
            </div>
          )}
        </div>
      </section>

      <div className={`ct-${cs?.theme || "iris"}`}>
      {!cs ? (
        <section className="section-sm"><div className="wrap"><p className="lead">{r.summary}</p></div></section>
      ) : (
        <>
          <section className="case-snap">
            <div className="wrap">
              <ul className="snap">{cs.snapshot.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>
              <p className="snap-note">{cs.snapshotNote}</p>
            </div>
          </section>

          <section className="section">
            <div className="wrap split top">
              <div>
                <span className="kicker">The business</span>
                <h2 className="h2">Who they are and <em>who they serve.</em></h2>
                {cs.business.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
              <div className="challenge">
                <span className="kicker">The challenge</span>
                <h3 className="h3">{cs.challenge.title}</h3>
                {cs.challenge.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
                <ul className="ch-points">{cs.challenge.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </div>
          </section>

          <section className="section paper">
            <div className="wrap">
              <div className="s-head">
                <div>
                  <span className="kicker">The strategy</span>
                  <h2 className="h2">Four moves that <em>do the work.</em></h2>
                </div>
                <p className="lead">Search, answer engines and AI assistants reward the same things: clear relevance, direct answers and visible proof.</p>
              </div>
              <ol className="strat">
                {cs.strategy.map((s, k) => <li key={s.t}><span>0{k + 1}</span><h3>{s.t}</h3><p>{s.b}</p></li>)}
              </ol>
            </div>
          </section>

          <section className="section">
            <div className="wrap split">
              <CaseVisual v={cs.visual} />
              <div>
                <span className="kicker">On the live site</span>
                <h2 className="h2">{cs.questions.title}</h2>
                <ul className="qlinks">
                  {cs.questions.items.map(([q, u]) => (
                    <li key={u}><a href={u} {...ext}>{q}<span className="sr-only"> (opens in a new tab)</span></a></li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="section-sm sand">
            <div className="wrap trust-grid">
              <div>
                <span className="kicker">Trust pages</span>
                <h2 className="h3">Proof buyers and AI can check</h2>
                <ul className="tchips">{cs.trust.map(([l, u]) => <li key={u}><a href={u} {...ext}>{l}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
              </div>
              <div>
                <span className="kicker">What I track</span>
                <h2 className="h3">How progress is measured</h2>
                <ul className="tick-list">{cs.measure.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            </div>
          </section>

          {r.evidence?.length > 0 && (
            <section className="section-sm"><div className="wrap"><h2 className="h3">Evidence</h2><EvidenceGallery items={r.evidence} /></div></section>
          )}

          <section className="section-sm">
            <div className="wrap">
              <div className="takeaway">
                <span className="kicker">Key takeaway</span>
                <p>{cs.takeaway}</p>
                <BookButton className="btn">Plan this for my business</BookButton>
              </div>
            </div>
          </section>
        </>
      )}
      </div>

      {others.length > 0 && (
        <section className="section-sm paper">
          <div className="wrap">
            <h2 className="h3" style={{ marginBottom: 24 }}>More client work</h2>
            <div className="rgrid rgrid-2">{others.map((o) => <ResultCard key={o.slug} r={o} />)}</div>
          </div>
        </section>
      )}

      <FinalCTA kicker="Your business next" title={<>Want a plan like this for <em>your market?</em></>} cta="Book my strategy call" secondary={{ href: "/results", label: "All client work" }} />
      <Schema data={schema} />
    </>
  );
}
