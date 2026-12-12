import Link from "next/link";
import { notFound } from "next/navigation";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import { services, getService } from "@/lib/services";
import { caseStudies } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} Consultant`,
    description: `${s.headline} ${s.short}`,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);
  const faqSchema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: s.name, description: s.intro, provider: { "@type": "Person", name: site.name, url: site.url }, areaServed: "Worldwide" },
      { "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs" data-reveal><Link href="/services">Services</Link> / {s.name}</div>
          <h1 className="h-1" data-reveal style={{ maxWidth: "18ch" }}>{s.headline} <span className="serif">{s.accent}</span></h1>
          <p className="lead" data-reveal>{s.intro}</p>
          <div className="btn-row" style={{ marginTop: 32 }} data-reveal>
            <BookButton className="btn">{s.cta}</BookButton>
            <BookButton className="btn btn-ghost" arrow={false}>Book a free consultation</BookButton>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap two-col">
          <div className="box" data-reveal>
            <span className="eyebrow">Who it’s for</span>
            <h3 className="h-3" style={{ margin: "16px 0 10px" }}>This is for you if…</h3>
            <ul className="dot-list">{s.forWho.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
          <div className="box" data-reveal style={{ "--d": ".08s" }}>
            <span className="eyebrow">What’s included</span>
            <h3 className="h-3" style={{ margin: "16px 0 20px" }}>Everything you get</h3>
            <ul className="check-list">{s.included.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="panel dark section">
        <div className="wrap">
          <span className="eyebrow" data-reveal>The outcome</span>
          <h2 className="h-2" data-reveal style={{ margin: "18px 0 44px" }}>What changes <span className="serif" style={{ color: "var(--accent)" }}>for your business</span></h2>
          <div className="outcomes">
            {s.outcomes.map((o, i) => (
              <div className="outcome" key={o} data-reveal style={{ "--d": `${i * 0.08}s` }}>
                <span className="n">0{i + 1}</span><p>{o}</p>
              </div>
            ))}
          </div>
          <div className="case-list" style={{ marginTop: 60 }}>
            <span className="eyebrow">Proof it works</span>
            {caseStudies.slice(0, 3).map((c, i) => (
              <div className="case-row" key={i}>
                <span className="n">0{i + 1}</span>
                <h3>{c.industry}</h3>
                <span className="meta">{c.country} · {c.months} months</span>
                <span className="val"><b>{c.metric}</b> {c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <span className="eyebrow" data-reveal>Questions</span>
            <h2 className="h-2" data-reveal style={{ marginTop: 18 }}>Before you <span className="serif">ask.</span></h2>
            <p className="lead" data-reveal style={{ marginTop: 18 }}>Still unsure? Bring your questions to a free call. You’ll get straight answers.</p>
          </div>
          <div className="faq" data-reveal>
            {s.faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="inline-cta" data-reveal>
            <h3>Ready to talk about {s.name.toLowerCase()}?</h3>
            <BookButton className="btn">{s.cta}</BookButton>
          </div>
          <div style={{ marginTop: 60 }}>
            <span className="eyebrow">Related services</span>
            <div className="svc-list" style={{ marginTop: 20 }}>
              {others.map((o) => (
                <Link href={`/services/${o.slug}`} key={o.slug} className="svc-row">
                  <span className="n">→</span><h3>{o.name}</h3><p>{o.short}</p><span className="go">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <FinalCTA primary={s.cta} />
    </>
  );
}
