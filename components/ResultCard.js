import Link from "next/link";

// One result card. Missing values are hidden, never filled in.
export default function ResultCard({ r, headingLevel = 3, detail = null }) {
  const H = `h${headingLevel}`;
  const pending = r.status !== "approved";
  const when = r.dates?.months ? `${r.dates.months} months` : null;
  return (
    <article className={`rcard ${pending ? "is-pending" : ""}`}>
      {pending && <span className="badge-pending">Pending verification · preview only</span>}
      {r.headline?.value && (
        <p className="rcard-n">
          <span className="rcard-v">{r.headline.value}</span>
          <span className="rcard-l">{r.headline.label}</span>
        </p>
      )}
      <H className="rcard-h">{r.client}</H>
      {r.url && <p className="rcard-d">{r.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</p>}
      <p className="rcard-meta">{[r.industry !== r.client ? r.industry : null, r.geography, when].filter(Boolean).join(" · ")}</p>
      {detail?.relation && <span className={`rcard-rel ${detail.relation === "My agency" ? "is-agency" : ""}`}>{detail.relation}</span>}
      {r.summary && <p className="rcard-s">{r.summary}</p>}
      {detail?.role && (
        <dl className="rcard-dl">
          <div><dt>My role</dt><dd>{detail.role}</dd></div>
          <div><dt>On the live site</dt><dd>{detail.work}</dd></div>
          <div><dt>Evidence</dt><dd>{detail.evidence}</dd></div>
        </dl>
      )}
      <Link href={`/results/${r.slug}`} className="card-link">
        Read the project<span className="sr-only">: {r.client}</span>
      </Link>
    </article>
  );
}
