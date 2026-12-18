import Link from "next/link";
import { engagements } from "@/lib/services";

// The three ways to work together, shared by /services and the homepage.
// Each option states its scope, timing, who implements it and what you get.
export default function EngagementOptions({ headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <div className="eng-grid">
      {engagements.map((e, k) => (
        <article key={e.id} className="eng" data-reveal style={{ "--d": `${k * 90}ms` }}>
          <H className="eng-name">{e.name}</H>
          <p className="eng-fit">{e.fit}</p>
          <ul className="eng-list">{e.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
          <dl className="eng-dl">
            <div><dt>Timing</dt><dd>{e.timing}</dd></div>
            <div><dt>Who implements</dt><dd>{e.implements}</dd></div>
            <div><dt>You get</dt><dd>{e.output}</dd></div>
          </dl>
          <Link href={e.next.href} className="text-link eng-next">{e.next.label} <span className="arr" aria-hidden="true">→</span></Link>
        </article>
      ))}
    </div>
  );
}
