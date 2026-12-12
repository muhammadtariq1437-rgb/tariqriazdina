import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import { services, engagements } from "@/lib/services";
import { process } from "@/lib/content";

export const metadata = {
  title: "SEO, AEO & GEO Services",
  description: "International SEO, SEO consulting, Answer Engine Optimization, Generative Engine Optimization, Local SEO, audits and fractional SEO strategy.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Services</span>
          <h1 className="h-display" data-reveal>Everything it takes to become <span className="mark">the answer.</span></h1>
          <p className="lead" data-reveal>Seven services, one goal: more of the right buyers finding you on Google, in maps and in AI answers, in every market you sell in.</p>
          <div className="btn-row" style={{ marginTop: 32 }} data-reveal>
            <BookButton className="btn">Book a free SEO consultation</BookButton>
            <Link href="#ways" className="btn btn-ghost">Ways to hire me</Link>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap svc-list">
          {services.map((s, i) => (
            <Link href={`/services/${s.slug}`} key={s.slug} className="svc-row" data-reveal>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="go">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" id="ways">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="eyebrow" data-reveal>Engagements</span>
              <h2 className="h-1" data-reveal>Strategist, consultant <span className="serif">or both.</span></h2>
            </div>
            <p className="lead" data-reveal>Every engagement starts with a free 30-minute consultation, so you know exactly what you’re getting.</p>
          </div>
          <div className="hire-grid">
            {engagements.map((e) => (
              <div key={e.name} className={`hire ${e.featured ? "featured" : ""}`} data-reveal>
                <span className="tag">{e.tag}</span>
                <h3>{e.name}</h3>
                <div className="role">{e.role}</div>
                <p className="desc">{e.desc}</p>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <BookButton className={`btn ${e.featured ? "btn-lime" : ""}`}>{e.cta}</BookButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel dark section">
        <div className="wrap">
          <h2 className="h-2" data-reveal style={{ marginBottom: 50 }}>How we’ll work <span className="serif" style={{ color: "var(--accent)" }}>together</span></h2>
          <div className="steps">
            {process.map((p, i) => (
              <div className="step" key={p.title} data-reveal>
                <div className="dot">{String(i + 1).padStart(2, "0")}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div style={{ height: 10 }} />
      <FinalCTA />
    </>
  );
}
