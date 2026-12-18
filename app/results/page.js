import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import ResultsGrid from "@/components/ResultsGrid";
import ListingCard from "@/components/ListingCard";
import { Crumbs, Schema } from "@/components/ServiceParts";
import { getPublishedResults, getVisibleResults, previewMode, toPublic } from "@/lib/results";
import { caseStudies } from "@/lib/caseStudies";
import { services } from "@/lib/services";
import { site, shareImage } from "@/lib/site";

const published = getPublishedResults();

export const metadata = {
  title: { absolute: "SEO, AEO & GEO Case Studies | Tariq Riaz Dina" },
  description: "Case studies from a construction company, an online hypnotherapy practice and a digital agency: how each is set up to win on Google and in AI search.",
  alternates: { canonical: "/results" },
  robots: published.length ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { images: [shareImage], title: `SEO, AEO & GEO case studies | ${site.name}`, url: `${site.url}/results` },
  twitter: { card: "summary_large_image", images: [shareImage.url], title: `SEO, AEO & GEO case studies | ${site.name}` },
};

const serviceNames = Object.fromEntries(services.map((s) => [s.slug, s.name]));
const domainOf = (u) => u?.replace(/^https?:\/\//, "").replace(/\/$/, "");

const reporting = [
  ["Real numbers only", "Rankings, traffic and leads appear here only with a source, a date range and the client’s permission."],
  ["Dated captures", "Every Google or AI appearance is logged with the exact query, date, location and device."],
  ["Leads over vanity", "Calls, bookings and enquiries matter more than impressions. Reports lead with them."],
  ["Plain English", "Monthly reports a business owner can read in five minutes and act on."],
];

export default function ResultsPage() {
  const approved = published.map(toPublic);
  const pending = previewMode ? getVisibleResults().filter((r) => r.status !== "approved").map(toPublic) : [];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Client case studies",
    url: `${site.url}/results`,
    hasPart: approved.map((r) => ({ "@type": "Article", headline: `${r.client} case study`, url: `${site.url}/results/${r.slug}` })),
  };

  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap res-hero">
          <div>
            <Crumbs name="Results" trail={[]} />
            <span className="kicker">Client work</span>
            <h1 className="h1">Three very different businesses. <em>One search strategy.</em></h1>
            <p className="lead">
              A family contractor, an online hypnotherapy practice and a digital agency. Different buyers, different
              markets, the same goal: be the business Google ranks and AI recommends.
            </p>
            <BookButton className="btn">Get a plan for my business</BookButton>
          </div>
          <ol className="res-index" aria-label="Case studies on this page">
            {approved.map((r, k) => (
              <li key={r.slug}>
                <a href={`#${r.slug}`}>
                  <span className="ri-n">0{k + 1}</span>
                  <span><b>{r.client}</b><small>{[r.industry, r.geography].filter(Boolean).join(" · ")}</small></span>
                  <span className="arr" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {approved.length === 0 ? (
        <section className="section-sm">
          <div className="wrap">
            <div className="empty empty-lg">
              <h2 className="h3">Case studies are on their way</h2>
              <p>I’m preparing detailed case studies with my clients’ approval. I’m happy to walk you through relevant work on a call.</p>
              <BookButton className="btn">Book a strategy call</BookButton>
            </div>
          </div>
        </section>
      ) : (
        approved.map((r, k) => {
          const cs = caseStudies[r.slug];
          return (
            <section key={r.slug} id={r.slug} className={`section res-row ${k % 2 ? "res-flip paper" : ""}`}>
              <div className="wrap res-row-grid">
                <div>
                  <span className="kicker">0{k + 1} · {r.industry}{r.geography ? ` · ${r.geography}` : ""}</span>
                  <h2 className="h2">{r.client}</h2>
                  <p className="lead">{cs?.lead || r.summary}</p>
                  {cs?.snapshot && (
                    <ul className="mini-snap">{cs.snapshot.slice(0, 3).map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>
                  )}
                  <div className="btn-row">
                    <Link href={`/results/${r.slug}`} className="btn">Read the {r.client} case study <span className="arr" aria-hidden="true">→</span></Link>
                    {r.url && <a href={r.url} className="card-link" target="_blank" rel="noopener noreferrer">Visit {domainOf(r.url)}<span className="sr-only"> (opens in a new tab)</span></a>}
                  </div>
                </div>
                <div className="res-shot">
                  <div className="res-browser">
                    <div className="rb-bar"><i /><i /><i /><span>google.com/search</span></div>
                    <ListingCard r={r} />
                    {cs?.role && <p className="rb-role">My role: <b>{cs.role}</b></p>}
                  </div>
                </div>
              </div>
            </section>
          );
        })
      )}

      {pending.length > 0 && (
        <section className="section-sm sand">
          <div className="wrap">
            <p className="preview-note" role="note"><b>Preview only:</b> {pending.length} pending cases. They never appear in production.</p>
            <ResultsGrid items={pending} serviceNames={serviceNames} />
          </div>
        </section>
      )}

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker">How I report results</span>
              <h2 className="h2">Numbers you can <em>check.</em></h2>
            </div>
            <p className="lead">
              Search is full of screenshots without context. Every result I publish carries its source, its dates and the
              client’s permission, and every client gets the same standard in their reports.
            </p>
          </div>
          <div className="report-grid">
            {reporting.map(([t, b], k) => <div key={t}><span>0{k + 1}</span><h3>{t}</h3><p>{b}</p></div>)}
          </div>
        </div>
      </section>

      <FinalCTA kicker="Your results next" title={<>Let’s plan <em>your growth.</em></>} cta="Book my strategy call" secondary={{ href: "/contact#enquiry", label: "Send an enquiry" }} />
      <Schema data={schema} />
    </>
  );
}
