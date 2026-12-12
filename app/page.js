import Link from "next/link";
import BookButton from "@/components/BookButton";
import SpinBadge from "@/components/SpinBadge";
import FinalCTA from "@/components/FinalCTA";
import { site } from "@/lib/site";
import { services, engagements } from "@/lib/services";
import { caseStudies, problems, story, skills, process, engines, testimonials, comparison, homeFaqs } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="pill" data-reveal><span className="dot" /> {site.title} · Taking new clients</span>
            <h1 className="h-display" data-reveal style={{ "--d": ".08s" }}>
              I make businesses <span className="mark">the answer.</span>{" "}
              <span className="serif">On Google, in AI, in every market.</span>
            </h1>
            <p className="lead" data-reveal style={{ "--d": ".16s" }}>
              I’m {site.firstName}, an SEO strategist with {site.stats.years} years of turning search into a business’s most
              reliable source of customers. Now I make sure ChatGPT, Perplexity and Google’s AI recommend you too.
            </p>
            <div className="btn-row" data-reveal style={{ "--d": ".24s" }}>
              <BookButton className="btn">Book a free SEO consultation</BookButton>
              <Link href="/case-studies" className="btn btn-ghost">See client results</Link>
            </div>
            <div className="hero-proof" data-reveal style={{ "--d": ".32s" }}>
              <div className="stack"><span>US</span><span>UK</span><span>AE</span></div>
              Trusted by clinics, law firms and service businesses across {site.stats.countries} countries
            </div>
          </div>

          <div className="hero-visual" data-reveal style={{ "--d": ".2s" }}>
            <div className="portrait">
              <div className="portrait-inner">
                {site.photo ? <img src={site.photo} alt={`${site.name}, SEO strategist`} /> : <div className="portrait-ph">TR</div>}
              </div>
              <SpinBadge />
              <div className="float-card float-years"><b>{site.stats.years}</b><small>years as an SEO strategist</small></div>
              <div className="float-card float-ai"><span className="ic">✦</span> Cited by AI search</div>
              <div className="stat-bar">
                <div><b>{site.stats.industries}</b><small>industries ranked</small></div>
                <div><b>{site.stats.countries}</b><small>countries served</small></div>
                <div><b>AI</b><small>search ready</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES MARQUEE */}
      <div className="marquee" aria-label="Industries ranked">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k === 1}>
              {site.industries.map((i) => (<span key={i}>{i} <i>✦</i></span>))}
            </span>
          ))}
        </div>
      </div>

      {/* PROBLEMS */}
      <section className="section">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="eyebrow" data-reveal>Sound familiar?</span>
              <h2 className="h-1" data-reveal>Most clients find me after <span className="serif">one of these</span> moments.</h2>
            </div>
            <BookButton className="btn btn-ghost" arrow={false}>Talk to an SEO strategist ↗</BookButton>
          </div>
          <div className="cards-3">
            {problems.map((p, i) => (
              <article key={i} className={`card problem ${[1, 3, 5].includes(i) ? "is-dark" : ""}`} data-reveal style={{ "--d": `${(i % 3) * 0.08}s` }}>
                <span className="quote-mark">“</span>
                <span className="num">Problem {String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="panel section">
        <div className="wrap story">
          <div className="story-side">
            <span className="eyebrow" data-reveal>The story</span>
            <h2 className="h-1" data-reveal>Why I stopped trusting <span className="serif">SEO reports.</span></h2>
            <p className="lead" data-reveal>And started building search strategies that show up in the bank account.</p>
            <div style={{ marginTop: 30 }} data-reveal>
              <Link href="/about" className="btn btn-ghost">More about me</Link>
            </div>
          </div>
          <div>
            {story.map((s, i) => (
              <div className="story-item" key={i} data-reveal>
                <div className="story-n">{String(i + 1).padStart(2, "0")}<small>{s.label}</small></div>
                <div>
                  <h3 className="h-3">{s.title}</h3>
                  <p>{s.body}</p>
                  {s.chips && <div className="chips">{skills.map((c) => <span key={c} className="chip">{c}</span>)}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="section statement">
        <div className="wrap">
          <h2 data-reveal>
            Rankings are a vanity metric.<br />
            <span className="mark">Being the answer</span> <span className="muted">is the business.</span>
          </h2>
        </div>
      </section>

      {/* RESULTS */}
      <section className="panel dark section" id="results">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="eyebrow" data-reveal>Selected client results</span>
              <h2 className="h-1" data-reveal>Different industries. <span className="serif" style={{ color: "var(--accent)" }}>Same method.</span></h2>
            </div>
            <Link href="/case-studies" className="btn btn-light btn-sm">All case studies ↗</Link>
          </div>
          <div className="results-grid">
            {caseStudies.map((c, i) => (
              <Link href="/case-studies" key={i} className={`result ${i === 0 || i === 4 ? "hl" : ""}`} data-reveal style={{ "--d": `${(i % 3) * 0.08}s` }}>
                <div className="result-top"><span>{c.country} · {c.months} months</span><span className="result-circle">↗</span></div>
                <div>
                  <div className="result-metric">{c.metric}</div>
                  <div className="result-label">{c.label}</div>
                  <div className="result-ind">{c.industry}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="eyebrow" data-reveal>Services</span>
              <h2 className="h-1" data-reveal>One strategist for every place <span className="serif">your buyers search.</span></h2>
            </div>
            <BookButton className="btn">Get your SEO strategy</BookButton>
          </div>
          <div className="svc-list">
            {services.map((s, i) => (
              <Link href={`/services/${s.slug}`} key={s.slug} className="svc-row" data-reveal>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="go">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI SEARCH */}
      <section className="panel dark section">
        <div className="wrap engines">
          <div>
            <span className="eyebrow" data-reveal>Search has changed</span>
            <h2 className="h-1" data-reveal style={{ marginTop: 18 }}>Your buyers don’t just Google anymore. <span className="serif" style={{ color: "var(--accent)" }}>They ask.</span></h2>
            <p className="lead" data-reveal style={{ marginTop: 22 }}>
              They ask ChatGPT, Perplexity and Google’s AI who to trust, and act on the shortlist. I make sure your name is on it,
              everywhere they search.
            </p>
            <div className="btn-row" style={{ marginTop: 30 }} data-reveal>
              <BookButton className="btn btn-lime" href="/services/generative-engine-optimization">Check my AI visibility</BookButton>
            </div>
          </div>
          <div data-reveal>
            <div className="engine-cloud">{engines.map((e) => <span key={e} className="engine">{e}</span>)}</div>
            <div className="answer-box">
              <div className="q">&gt; “Who’s the best personal injury lawyer near me?”</div>
              <div className="a">Based on reviews, expertise and local reputation, <b>your firm</b> is one of the most recommended options…</div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="section">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="eyebrow" data-reveal>Why clients switch</span>
              <h2 className="h-1" data-reveal>Agencies sell activity. <span className="serif">I sell outcomes.</span></h2>
            </div>
            <p className="lead" data-reveal>If your last SEO partner left you with reports instead of revenue, here’s what changes.</p>
          </div>
          <div className="compare" data-reveal>
            <div className="compare-head"><span>The typical agency</span><span>Working with {site.firstName}</span></div>
            {comparison.map((c) => (
              <div className="compare-row" key={c.me}>
                <div className="them">{c.them}</div>
                <div className="me">{c.me}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIRE ME */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="eyebrow" data-reveal>Ways to work together</span>
              <h2 className="h-1" data-reveal>Hire me the way <span className="serif">your business needs.</span></h2>
            </div>
            <p className="lead" data-reveal>Start with an audit, bring me in as a consultant, or make me your fractional SEO lead.</p>
          </div>
          <div className="hire-grid">
            {engagements.map((e, i) => (
              <div key={e.name} className={`hire ${e.featured ? "featured" : ""}`} data-reveal style={{ "--d": `${i * 0.08}s` }}>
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

      {/* PROCESS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h-2" data-reveal style={{ marginBottom: 50, textAlign: "center" }}>From a 30-minute call <span className="serif">to compounding growth</span></h2>
          <div className="steps">
            {process.map((p, i) => (
              <div className="step" key={p.title} data-reveal style={{ "--d": `${i * 0.08}s` }}>
                <div className="dot">{String(i + 1).padStart(2, "0")}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL (only shows when real quotes are added in lib/content.js) */}
      {testimonials.length > 0 && (
        <section className="section-sm">
          <div className="wrap">
            {testimonials.slice(0, 1).map((t) => (
              <figure className="testi" key={t.name} data-reveal>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><b>{t.name}</b><div className="muted" style={{ fontSize: 14 }}>{t.role} · {t.country}</div></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
        <div className="wrap two-col">
          <div>
            <span className="eyebrow" data-reveal>FAQ</span>
            <h2 className="h-1" data-reveal style={{ marginTop: 18 }}>Straight answers, <span className="serif">no jargon.</span></h2>
            <p className="lead" data-reveal style={{ marginTop: 18 }}>The questions business owners ask me most. Have a different one? Ask it on a free call.</p>
            <div style={{ marginTop: 28 }} data-reveal><BookButton className="btn btn-ghost" arrow={false}>Ask me directly ↗</BookButton></div>
          </div>
          <div className="faq" data-reveal>
            {homeFaqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
