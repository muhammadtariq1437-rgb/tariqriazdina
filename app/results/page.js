import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import ResultsGrid from "@/components/ResultsGrid";
import ListingCard from "@/components/ListingCard";
import { Crumbs, Schema } from "@/components/ServiceParts";
import { getPublishedResults, getVisibleResults, previewMode, toPublic } from "@/lib/results";
import { caseStudies, projectCard } from "@/lib/caseStudies";
import { services } from "@/lib/services";
import { site, shareImage } from "@/lib/site";

const published = getPublishedResults();

export const metadata = {
  title: { absolute: "Selected Work: SEO and AI Search Projects | Tariq Riaz Dina" },
  description: "SEO and AI search projects by Tariq Riaz Dina: his own digital agency, an online hypnotherapy practice and a Contra Costa County contractor, with role and evidence for each.",
  alternates: { canonical: "/results" },
  robots: published.length ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { images: [shareImage], title: `Selected Work: SEO and AI search projects | ${site.name}`, url: `${site.url}/results` },
  twitter: { card: "summary_large_image", images: [shareImage.url], title: `Selected Work: SEO and AI search projects | ${site.name}` },
};

const serviceNames = Object.fromEntries(services.map((s) => [s.slug, s.name]));
const domainOf = (u) => u?.replace(/^https?:\/\//, "").replace(/\/$/, "");

const reporting = [
  ["Real numbers only", "Rankings, traffic and leads appear here only with a source, a date range and the client’s permission."],
  ["Dated captures", "Every Google or AI appearance is logged with the exact query, date, location and device."],
  ["Leads over vanity", "Calls, bookings and inquiries matter more than impressions. Reports lead with them."],
  ["Plain English", "Monthly reports a business owner can read in five minutes and act on."],
];

export default function ResultsPage() {
  const approved = published.map(toPublic);
  const pending = previewMode ? getVisibleResults().filter((r) => r.status !== "approved").map(toPublic) : [];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Selected Work: SEO and AI search projects",
    url: `${site.url}/results`,
    hasPart: approved.map((r) => ({ "@type": "Article", headline: caseStudies[r.slug]?.ownership ? "SEO strategy for ST Revolution" : `${r.client} case study`, url: `${site.url}/results/${r.slug}` })),
  };

  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap res-hero">
          <div>
            <Crumbs name="Selected Work" trail={[]} />
            <span className="kicker">Selected Work</span>
            <h1 className="h1">SEO and AI search <em>projects</em></h1>
            <p className="lead">
              My own agency, an online hypnotherapy practice and a family contractor. Each project shows my role, what is
              on the site and what evidence is available.
            </p>
            <BookButton className="btn">Discuss your project</BookButton>
          </div>
          <ol className="res-index" aria-label="Projects on this page">
            {approved.map((r, k) => (
              <li key={r.slug}>
                <a href={`#${r.slug}`}>
                  <span className="ri-n">0{k + 1}</span>
                  <span><b>{r.client}</b><small>{[projectCard[r.slug]?.relation, r.industry].filter(Boolean).join(" · ")}</small></span>
                  <span className="arr" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {approved.length > 0 && (
        <section className="section-sm closest">
          <div className="wrap">
            <div className="s-head">
              <div>
                <span className="kicker">Find the closest match</span>
                <h2 className="h2">How do I know which project is <em>closest to my business?</em></h2>
              </div>
              <p className="lead answer">Compare the buying journey. A local contractor, online practice and agency attract different searches.</p>
            </div>
            <ul className="match-grid">
              {approved.map((r) => {
                const pc = projectCard[r.slug] || {};
                return (
                  <li key={r.slug}>
                    <span className={`rcard-rel ${pc.relation === "My agency" ? "is-agency" : ""}`}>{pc.relation}</span>
                    <h3>{r.client}</h3>
                    <dl>
                      <div><dt>Audience</dt><dd>{pc.audience}</dd></div>
                      <div><dt>Challenge</dt><dd>{pc.challenge}</dd></div>
                    </dl>
                    <Link href={`/results/${r.slug}`} className="card-link">Read the project<span className="sr-only">: {r.client}</span></Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {approved.length === 0 ? (
        <section className="section-sm">
          <div className="wrap">
            <div className="empty empty-lg">
              <h2 className="h3">Projects are on their way</h2>
              <p>I’m preparing detailed project write-ups with approval. I’m happy to walk you through relevant work on a call.</p>
              <BookButton className="btn">Discuss your project</BookButton>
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
                  <span className="kicker">0{k + 1} · {projectCard[r.slug]?.relation} · {r.industry}{r.geography ? ` · ${r.geography}` : ""}</span>
                  <h2 className="h2">{r.client}</h2>
                  <p className="lead">{cs?.lead || r.summary}</p>
                  {cs?.snapshot && (
                    <>
                      <ul className="mini-snap">{cs.snapshot.slice(0, 3).map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>
                      <p className="snap-date">Site counts observed 17 Dec 2026. Not performance data.</p>
                    </>
                  )}
                  <div className="btn-row">
                    <Link href={`/results/${r.slug}`} className="btn">Read the {r.client} project <span className="arr" aria-hidden="true">→</span></Link>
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

      <FinalCTA kicker="Your project next" title={<>Let’s plan <em>your growth.</em></>} cta="Discuss your project" secondary={{ href: "/contact#enquiry", label: "Send an inquiry" }} />
      <Schema data={schema} />
    </>
  );
}
