import Link from "next/link";
import { notFound } from "next/navigation";
import BookButton from "@/components/BookButton";
import EvidenceGallery from "@/components/EvidenceGallery";
import ListingCard from "@/components/ListingCard";
import { getResult, getVisibleResults, toPublic } from "@/lib/results";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

// Only visible records are built; any other slug returns 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return getVisibleResults().map((r) => ({ slug: r.slug }));
}

const describe = (r) =>
  r.summary ||
  [r.headline?.value && `${r.headline.value} ${r.headline.label}`, r.industry, r.geography].filter(Boolean).join(" · ") ||
  `Case study: ${r.client}`;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const r = getResult(slug);
  if (!r) return {};
  const title = `${r.client} case study`;
  const description = describe(r);
  return {
    title,
    description,
    alternates: { canonical: `/results/${r.slug}` },
    robots: r.status === "approved" ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { type: "article", title: `${title} | ${site.name}`, description, url: `${site.url}/results/${r.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

const appearanceText = (a) => {
  // Precise wording: an AI citation is not a Google ranking.
  if (a.appearance === "ranked") return `Ranked #${a.position} on ${a.platform}`;
  if (a.appearance === "cited") return `Cited as a source in ${a.platform}`;
  if (a.appearance === "recommended") return `Recommended in ${a.platform}`;
  return `Mentioned in ${a.platform}`;
};

export default async function CasePage({ params }) {
  const { slug } = await params;
  const found = getResult(slug);
  if (!found) notFound();
  const r = toPublic(found);
  const pending = r.status !== "approved";
  const svc = (r.services || []).map(getService).filter(Boolean);
  const facts = [
    ["Client", r.client],
    ["Industry", r.industry !== r.client ? r.industry : null],
    ["Market", r.geography],
    ["Timeline", r.dates?.start && r.dates?.end ? `${r.dates.start} – ${r.dates.end}` : r.dates?.months ? `${r.dates.months} months` : null],
    ["My role", r.contribution],
    ["Website", r.url ? <a href={r.url} className="card-link" target="_blank" rel="noopener noreferrer">{r.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}<span className="sr-only"> (opens in a new tab)</span></a> : null],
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
      "@type": "CreativeWork",
      name: `${r.client} case study`,
      description: describe(r),
      url: `${site.url}/results/${r.slug}`,
      author: { "@type": "Person", name: site.name, url: site.url },
      ...(r.dates?.end ? { dateCreated: r.dates.end } : {}),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="page-hero hero-iris">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol><li><Link href="/">Home</Link></li><li><Link href="/results">Results</Link></li><li aria-current="page">{r.client}</li></ol>
          </nav>
          {pending && <span className="badge-pending">Pending verification · preview only</span>}
          <span className="kicker">Case study</span>
          <h1 className="h1">{r.client}</h1>
          {r.headline?.value && <p className="feat-n"><span>{r.headline.value}</span> {r.headline.label}{r.dates?.months ? ` · ${r.dates.months} months` : ""}</p>}
          {r.summary && <p className="lead">{r.summary}</p>}
          {r.disclosure && <p className="disclosure">{r.disclosure}</p>}
          {facts.length > 0 && (
            <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          )}
          {svc.length > 0 && <p className="muted" style={{ marginTop: 16 }}>Services: {svc.map((s, i) => <span key={s.slug}>{i ? ", " : ""}<Link href={s.page || `/services#${s.slug}`} className="card-link">{s.name}</Link></span>)}</p>}
        </div>
      </section>

      <div className="wrap case">
        {pending && r.missing?.length > 0 && (
          <div className="needs" role="note">
            <b>Preview: needed before this case can be published</b>
            <ul>{r.missing.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
        )}

        {r.listing && (
          <section>
            <h2 className="h3">How the site presents itself in search</h2>
            <p>The title and meta description below are copied exactly from the live site. Google can choose to show different text.</p>
            <ListingCard r={r} />
          </section>
        )}

        {!r.metrics?.length && !r.outcomes?.length && (
          <section>
            <h2 className="h3">Results</h2>
            <p>I’m documenting dated rankings, traffic and enquiry figures for this project. They will appear here once they are verified with their sources.</p>
          </section>
        )}

        {r.goal && <section><h2 className="h3">What the business wanted</h2><p>{r.goal}</p></section>}
        {r.challenge && <section><h2 className="h3">The challenge</h2><p>{r.challenge}</p></section>}

        {r.metrics?.some((m) => m.baseline) && (
          <section>
            <h2 className="h3">Baseline</h2>
            <ul className="plain">{r.metrics.filter((m) => m.baseline).map((m) => <li key={m.label}><b>{m.label}:</b> {m.baseline}{m.period ? ` (${m.period})` : ""}</li>)}</ul>
          </section>
        )}

        {r.actions?.length > 0 && (
          <section><h2 className="h3">My strategy and actions</h2><ol className="steps-list">{r.actions.map((a) => <li key={a}>{a}</li>)}</ol></section>
        )}

        {r.outcomes?.length > 0 && (
          <section><h2 className="h3">Outcomes</h2><ul className="plain">{r.outcomes.map((o) => <li key={o.date + o.text}><b>{o.date}:</b> {o.text}</li>)}</ul></section>
        )}

        {r.metrics?.length > 0 && (
          <section>
            <h2 className="h3">The numbers</h2>
            <div className="table-wrap">
              <table className="mtable">
                <thead><tr><th scope="col">Metric</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Periods compared</th><th scope="col">Source</th></tr></thead>
                <tbody>
                  {r.metrics.map((m) => (
                    <tr key={m.label}>
                      <th scope="row">{m.label}{m.definition && <small>{m.definition}</small>}</th>
                      <td>{m.baseline || "—"}</td><td>{m.final || m.value}</td>
                      <td>{[m.period, m.comparison].filter(Boolean).join(" vs ") || "—"}</td><td>{m.source || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {r.appearances?.length > 0 && (
          <section>
            <h2 className="h3">Search and AI appearances</h2>
            <ul className="plain">
              {r.appearances.map((a) => (
                <li key={a.platform + a.query + a.date}>
                  <b>{appearanceText(a)}</b> for “{a.query}” · {[a.mode, a.date, a.location, a.language, a.device].filter(Boolean).join(" · ")}
                  {a.linkedUrl && <> · linked page: <a href={a.linkedUrl} className="card-link" target="_blank" rel="noopener noreferrer">{a.linkedUrl}</a></>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {r.evidence?.length > 0 && (
          <section><h2 className="h3">Evidence</h2><EvidenceGallery items={r.evidence} /></section>
        )}

        {r.quote?.approved && (
          <figure className="quote"><blockquote>“{r.quote.text}”</blockquote><figcaption>{r.quote.by}</figcaption></figure>
        )}

        {r.limitations && <section><h2 className="h3">Limitations</h2><p>{r.limitations}</p></section>}

        <section className="case-cta">
          <h2 className="h2">Want results like this?</h2>
          <p className="lead">Book a 30-minute strategy call and see where you stand on Google and in AI answers.</p>
          <div className="btn-row">
            <BookButton className="btn">{r.cta || "Book a strategy call"}</BookButton>
            <Link href="/results" className="btn btn-line">All results</Link>
          </div>
        </section>
      </div>
    </>
  );
}
