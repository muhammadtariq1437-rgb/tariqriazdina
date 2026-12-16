import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import ResultsGrid from "@/components/ResultsGrid";
import EvidenceGallery from "@/components/EvidenceGallery";
import ListingCard from "@/components/ListingCard";
import { getPublishedResults, getVisibleResults, previewMode, toPublic } from "@/lib/results";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const published = getPublishedResults();

export const metadata = {
  title: "Client results & case studies",
  description: "Documented SEO, AEO and GEO results: the starting point, the work, and the outcomes, case by case.",
  alternates: { canonical: "/results" },
  // Kept out of search until at least one case study is approved.
  robots: published.length ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { title: `Client results & case studies | ${site.name}`, url: `${site.url}/results` },
};

const serviceNames = Object.fromEntries(services.map((s) => [s.slug, s.name]));

export default function ResultsPage() {
  const visible = getVisibleResults().map(toPublic);
  const featured = visible.find((r) => r.featured) || null;
  const rest = featured ? visible.filter((r) => r.slug !== featured.slug) : visible;
  const pendingCount = visible.filter((r) => r.status !== "approved").length;

  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/">Home</Link></li><li aria-current="page">Results</li></ol></nav>
          <span className="kicker">Results</span>
          <h1 className="h1">Client results & case studies</h1>
          <p className="lead">Projects I’ve ranked on Google and in AI search. Each case shows the starting point, the work and the outcome, and I add metrics only once they’re documented.</p>
          {previewMode && pendingCount > 0 && (
            <p className="preview-note" role="note">
              <b>Preview:</b> {pendingCount} {pendingCount === 1 ? "case is" : "cases are"} pending your approval and evidence.
              Pending cases never appear in a production build.
            </p>
          )}
        </div>
      </section>

      {visible.length === 0 ? (
        <section className="section-sm">
          <div className="wrap">
            <div className="empty empty-lg">
              <h2 className="h3">Case studies are on their way</h2>
              <p>I’m preparing detailed, documented case studies with my clients’ approval. In the meantime, I’m happy to walk you through relevant work on a call.</p>
              <BookButton className="btn">Book a strategy call</BookButton>
            </div>
          </div>
        </section>
      ) : (
        <>
          {featured && (
            <section className="section-sm">
              <div className="wrap feat">
                <div>
                  <span className="kicker">Featured project</span>
                  {featured.status !== "approved" && <span className="badge-pending">Pending verification · preview only</span>}
                  <h2 className="h2">{featured.client}</h2>
                  {featured.headline?.value && <p className="feat-n"><span>{featured.headline.value}</span> {featured.headline.label}</p>}
                  {featured.summary && <p className="lead">{featured.summary}</p>}
                  {featured.challenge && <p>{featured.challenge}</p>}
                  {featured.disclosure && <p className="disclosure">{featured.disclosure}</p>}
                  {featured.status !== "approved" && featured.missing?.length > 0 && (
                    <div className="needs"><b>Needed before this can be published</b><ul>{featured.missing.map((m) => <li key={m}>{m}</li>)}</ul></div>
                  )}
                  <div className="btn-row">
                    <Link href={`/results/${featured.slug}`} className="btn">Read the case study <span className="arr" aria-hidden="true">→</span></Link>
                    {featured.url && <a href={featured.url} className="card-link" target="_blank" rel="noopener noreferrer">{featured.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}<span className="sr-only"> (opens in a new tab)</span></a>}
                  </div>
                </div>
                {featured.evidence?.length > 0 ? <div className="feat-ev"><EvidenceGallery items={featured.evidence.slice(0, 1)} /></div> : <ListingCard r={featured} />}
              </div>
            </section>
          )}

          {rest.length > 0 && (
            <section className="section-sm sand">
              <div className="wrap">
                <h2 className="h2" style={{ marginBottom: 32 }}>All case studies</h2>
                <ResultsGrid items={rest} serviceNames={serviceNames} />
              </div>
            </section>
          )}
        </>
      )}

      <FinalCTA kicker="Your results next" title={<>Let’s plan <em>your growth.</em></>} cta="Book a strategy call" />
    </>
  );
}
