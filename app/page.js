import Link from "next/link";
import Image from "next/image";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import HeroPlate from "@/components/HeroPlate";
import SearchShowcase from "@/components/SearchShowcase";
import ResultCard from "@/components/ResultCard";
import { site } from "@/lib/site";
import { pillars, services } from "@/lib/services";
import { process, faqs } from "@/lib/content";
import { getVisibleResults, toPublic } from "@/lib/results";

export const metadata = {
  title: { absolute: `${site.name} | SEO, AEO & GEO Consultant` },
  description: site.description,
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  const homeResults = getVisibleResults().slice(0, 3).map(toPublic);
  const caseSlugs = getVisibleResults().map((r) => r.slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Hero ── */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="kicker">Search & AI visibility strategist</span>
            <h1 className="display">
              Found first on Google.<br className="br-d" /> <em>Recommended first</em><br className="br-d" /> by AI.
            </h1>
            <p className="lead">
              I help clinics, law firms, real estate and home-service businesses win the searches that bring customers,
              on Google, in Maps, and inside ChatGPT, Perplexity, Gemini and AI Overviews.
            </p>
            <div className="btn-row">
              <BookButton className="btn">Book a strategy call</BookButton>
              <Link href="#results" className="btn btn-line">See client results</Link>
            </div>
            <div className="hero-meta">
              <div><b>{site.stats.years}</b><span>years in search</span></div>
              <div><b>{site.stats.industries}</b><span>industries served</span></div>
              <div><b>{site.stats.countries}</b><span>countries</span></div>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <Image src={site.photo} alt={`${site.name}, SEO, AEO and GEO consultant`} width={786} height={1085} priority sizes="(max-width: 900px) 90vw, 450px" />
            </div>
            <figcaption><HeroPlate /></figcaption>
          </figure>
        </div>
      </section>

      {/* ── Search showcase ── */}
      <section className="dark console-sec" id="platforms">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>01</b> Every place buyers ask</span>
              <h2 className="h2" data-reveal>Your business, at the top of <em>every answer.</em></h2>
            </div>
            <p className="lead" data-reveal>
              Buyers search on Google and ask AI for a shortlist. Here is how that looks for three of my ranking projects,
              ST Revolution, MindWorx Hypnosis and Mazzamuto Construction, across six platforms.
            </p>
          </div>
          <SearchShowcase label="Search showcase: my ranking projects across six platforms" caseStudies={caseSlugs} />
          <p className="console-note">
            These are illustrations of sample placements, not live results. Each site’s domain, title and description are copied from the live site. No platform endorses this site.
            <Link href="/services" className="text-link">How I make it happen <span className="arr" aria-hidden="true">→</span></Link>
          </p>
        </div>
      </section>

      {/* ── Results ── */}
      <section className="section" id="results">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Client results</span>
              <h2 className="h2" data-reveal>Documented results, <em>case by case.</em></h2>
            </div>
            <p className="lead" data-reveal>Documented outcomes, with the starting point, the work and the source behind every number.</p>
          </div>
          {homeResults.length > 0 ? (
            <div className="rgrid">{homeResults.map((r) => <ResultCard key={r.slug} r={r} />)}</div>
          ) : (
            <div className="empty">
              <p><b>Detailed case studies are being prepared with my clients’ approval.</b> Ask me about relevant work on a call.</p>
            </div>
          )}
          <div className="btn-row" style={{ marginTop: 40 }}>
            <BookButton className="btn">Get results like these</BookButton>
            <Link href="/results" className="btn btn-line">View all results <span className="arr" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section sand">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> What I do</span>
              <h2 className="h2" data-reveal>Three ways I grow <em>your pipeline.</em></h2>
            </div>
            <p className="lead" data-reveal>Seven services in three focused pillars. Start with one, or let me lead all three.</p>
          </div>
          <div className="pillars">
            {pillars.map((p, k) => (
              <div key={p.id} className="pillar" data-reveal style={{ "--d": `${k * 100}ms` }}>
                <span className="num">0{k + 1} · {p.label}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
                <ul>
                  {services.filter((s) => s.pillar === p.id).map((s) => (
                    <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.name}<span className="arr">→</span></Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About teaser ── */}
      <section className="section">
        <div className="wrap intro">
          <div className="intro-img" data-reveal>
            <Image src={site.photoAbout} alt={`Illustrated portrait of ${site.name}`} width={500} height={500} sizes="(max-width: 860px) 90vw, 420px" />
          </div>
          <div>
            <span className="kicker" data-reveal><b>04</b> Who you’ll work with</span>
            <h2 className="h2" data-reveal>Hi, I’m Tariq. <em>Your strategist,</em> start to finish.</h2>
            <p data-reveal>
              For {site.stats.years} years I’ve helped businesses turn search into their most reliable source of customers.
              You work with me directly, from the first call to every monthly review.
            </p>
            <p data-reveal>
              My focus is simple: the searches that bring buyers, the answers AI gives about your business, and the revenue
              that follows.
            </p>
                        <div className="btn-row" data-reveal>
              <BookButton className="btn">Hire me as your strategist</BookButton>
              <Link href="/about" className="btn btn-line">My story <span className="arr">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>05</b> How it works</span>
              <h2 className="h2" data-reveal>Your first <em>90 days,</em> mapped out.</h2>
            </div>
            <p className="lead" data-reveal>A clear plan from day one, with the highest-impact work shipped first and results reviewed every month.</p>
          </div>
          <div className="steps" data-reveal>
            {process.map((s, k) => (
              <div key={s.title} className="step" style={{ "--d": `${400 + k * 500}ms` }}>
                <span className="when">{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 56 }} data-reveal>
            <BookButton className="btn btn-light">Start with a strategy call</BookButton>
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="section-sm">
        <div className="wrap">
          <span className="kicker" data-reveal><b>06</b> Industries</span>
          <p className="ind-list" data-reveal>
            {site.industries.map((n, k) => (
              <span key={n}>{n}{k < site.industries.length - 1 && <i> / </i>}</span>
            ))}
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section paper">
        <div className="wrap faq-grid">
          <div>
            <span className="kicker" data-reveal><b>07</b> Questions</span>
            <h2 className="h2" data-reveal>Good questions, <em>straight answers.</em></h2>
            <p className="lead" data-reveal style={{ marginTop: 20 }}>Anything else? Ask me directly on a call.</p>
            <div data-reveal style={{ marginTop: 28 }}><BookButton className="btn">Ask me on a call</BookButton></div>
          </div>
          <div className="faq" data-reveal>
            {faqs.map((f, k) => (
              <details key={f.q} open={k === 0}>
                <summary>{f.q}<span className="pm" aria-hidden /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
