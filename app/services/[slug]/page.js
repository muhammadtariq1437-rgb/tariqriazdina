import Link from "next/link";
import { notFound } from "next/navigation";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import ServiceVisual from "@/components/ServiceVisuals";
import { services, getService } from "@/lib/services";
import { serviceExtras } from "@/lib/serviceExtras";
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
    description: `${s.headline} ${s.intro.split(". ")[0].replace(/\.$/, "")}. Book a free consultation.`,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const x = serviceExtras[slug];
  const proof = x.proof.map((i) => caseStudies[i]);
  const pairs = x.pairs.map((p) => ({ ...p, service: getService(p.slug) }));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: s.name, description: s.intro, provider: { "@type": "Person", name: site.name, url: site.url }, areaServed: "Worldwide", url: `${site.url}/services/${s.slug}` },
      { "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/services/${s.slug}` },
      ] },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* HERO with animation */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="crumbs" data-reveal><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.name}</div>
            <h1 className="h-1" data-reveal style={{ margin: "26px 0 24px", maxWidth: "17ch" }}>{s.headline} <span className="serif">{s.accent}</span></h1>
            <p className="lead" data-reveal>{s.intro}</p>
            <div className="btn-row" style={{ marginTop: 32 }} data-reveal>
              <BookButton className="btn">{s.cta}</BookButton>
              <Link href="#how" className="btn btn-ghost">How it works</Link>
            </div>
            <p className="trust-line" data-reveal>{x.trust}</p>
          </div>
          <div className="hero-visual" data-reveal style={{ "--d": ".15s" }}>
            <ServiceVisual slug={slug} />
          </div>
        </div>
      </section>

      {/* FIT + INCLUDED */}
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap two-col">
          <div className="box" data-reveal>
            <span className="eyebrow">Who it’s for</span>
            <h2 className="h-3" style={{ margin: "16px 0 10px" }}>This is for you if…</h2>
            <ul className="dot-list">{s.forWho.map((w) => <li key={w}>{w}</li>)}</ul>
            <p className="muted" style={{ fontSize: 15, marginTop: 18 }}>
              Not sure it’s the right fit? <BookButton className="link-u" arrow={false}>Ask me on a free call</BookButton>.
            </p>
          </div>
          <div className="box" data-reveal style={{ "--d": ".08s" }}>
            <span className="eyebrow">What’s included</span>
            <h2 className="h-3" style={{ margin: "16px 0 20px" }}>Everything you get</h2>
            <ul className="check-list">{s.included.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* MID CTA */}
      <section className="section-sm" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="inline-cta" data-reveal>
            <h3>{x.mid.title}</h3>
            <BookButton className="btn">{x.mid.cta}</BookButton>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <div className="wrap">
          <span className="eyebrow" data-reveal>How it works</span>
          <h2 className="h-2" data-reveal style={{ margin: "18px 0 50px" }}>Four steps to <span className="serif">{s.outcomes[0].toLowerCase()}</span></h2>
          <div className="steps">
            {x.steps.map((p, i) => (
              <div className="step" key={p.t} data-reveal style={{ "--d": `${i * 0.08}s` }}>
                <div className="dot">{String(i + 1).padStart(2, "0")}</div>
                <h3>{p.t}</h3>
                <p>{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOMES + PROOF */}
      <section className="panel dark section">
        <div className="wrap">
          <span className="eyebrow" data-reveal>The outcome</span>
          <h2 className="h-2" data-reveal style={{ margin: "18px 0 44px" }}>What changes <span className="serif">for your business</span></h2>
          <div className="outcomes">
            {s.outcomes.map((o, i) => (
              <div className="outcome" key={o} data-reveal style={{ "--d": `${i * 0.08}s` }}>
                <span className="n">0{i + 1}</span><p>{o}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 60 }}>
            <div className="s-head" style={{ marginBottom: 10 }}>
              <span className="eyebrow">Proof it works</span>
              <Link href="/case-studies" className="btn btn-light btn-sm">All case studies</Link>
            </div>
            {proof.map((c, i) => (
              <div className="case-row" key={c.industry}>
                <span className="n">0{i + 1}</span>
                <h3>{c.industry}</h3>
                <span className="meta">{c.country} · {c.months} months</span>
                <span className="val"><b>{c.metric}</b> {c.label}</span>
              </div>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 44 }}>
            <BookButton className="btn btn-lime">{s.cta}</BookButton>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap two-col">
          <div>
            <span className="eyebrow" data-reveal>Questions</span>
            <h2 className="h-2" data-reveal style={{ marginTop: 18 }}>Before you <span className="serif">ask.</span></h2>
            <p className="lead" data-reveal style={{ marginTop: 18 }}>Have another question? Bring it to a free call and get a straight answer.</p>
            <div style={{ marginTop: 28 }} data-reveal><BookButton className="btn btn-ghost" arrow={false}>Book a free consultation</BookButton></div>
          </div>
          <div className="faq" data-reveal>
            {s.faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* PAIRS WELL WITH (internal links) */}
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">Pairs well with</span>
          <h2 className="h-3" style={{ margin: "14px 0 24px" }}>Get even more results</h2>
          <div className="pairs">
            {pairs.map((p) => (
              <Link key={p.slug} href={`/services/${p.slug}`} className="pair" data-reveal>
                <span className="pair-name">{p.service.name}</span>
                <span className="pair-why">{p.why.charAt(0).toUpperCase() + p.why.slice(1)}.</span>
                <span className="pair-go">Explore →</span>
              </Link>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 26, fontSize: 15 }}>
            Prefer to see everything first? <Link href="/services" className="link-u">Browse all services</Link> or read <Link href="/about" className="link-u">how I work</Link>.
          </p>
        </div>
      </section>

      <FinalCTA primary={s.cta} />
    </>
  );
}
