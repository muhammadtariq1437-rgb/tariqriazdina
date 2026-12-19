import Link from "next/link";
import { projectCard } from "@/lib/caseStudies";

// One result card. Missing values are hidden, never filled in.
export default function ResultCard({ r, headingLevel = 3 }) {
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
      {projectCard[r.slug]?.relation && <span className={`rcard-rel ${projectCard[r.slug].relation === "My agency" ? "is-agency" : ""}`}>{projectCard[r.slug].relation}</span>}
      <p className="rcard-meta">{[r.industry !== r.client ? r.industry : null, r.geography, when].filter(Boolean).join(" · ")}</p>
      {r.summary && <p className="rcard-s">{r.summary}</p>}
      <Link href={`/results/${r.slug}`} className="card-link">
        Read the case study<span className="sr-only">: {r.client}</span>
      </Link>
    </article>
  );
}
