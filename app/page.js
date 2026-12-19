import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/original/FinalCTA";
import HeroPlate from "@/components/original/HeroPlate";
import Industries from "@/components/Industries";
import SearchShowcase from "@/components/original/SearchShowcase";
import ResultCard from "@/components/original/ResultCard";
import { site, shareImage } from "@/lib/site";
import { pillars, services } from "@/lib/original/services";
import { process, faqs } from "@/lib/original/content";
import { getVisibleResults, toPublic } from "@/lib/results";

// The homepage's original description (site.description was reworded later for
// the rest of the site).
const homeDescription =
  "Tariq Riaz Dina helps clinics, health and wellness brands, law firms, real estate, construction and home-service businesses rank first on Google and get recommended by ChatGPT, Perplexity, Gemini and Google AI Overviews.";

// Preload the portrait only where it is above the fold (901px+); on phones it
// sits below the headline and loads after it.
const heroPhoto = { src: site.photo, width: 786, height: 1085, sizes: "(max-width: 900px) 90vw, 450px" };

export const metadata = {
  title: { absolute: `${site.name} | SEO, AEO & GEO Consultant` },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { type: "website", images: [shareImage], title: `${site.name} | SEO, AEO & GEO Consultant`, description: homeDescription, url: "/" },
  twitter: { card: "summary_large_image", images: [shareImage], title: `${site.name} | SEO, AEO & GEO Consultant`, description: homeDescription },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  const { props: hp } = getImageProps({ ...heroPhoto, alt: "" });
  preload(hp.src, { as: "image", imageSrcSet: hp.srcSet, imageSizes: hp.sizes, fetchPriority: "high", media: "(min-width: 901px)" });
  const homeResults = getVisibleResults().slice(0, 3).map(toPublic);
  const caseSlugs = getVisibleResults().map((r) => r.slug);
  return (
    <>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="kicker">Search & AI visibility strategist</span>
            <h1 className="display">
              Be the business Google ranks first <em>and AI recommends.</em>
            </h1>
            <p className="lead">
              I help businesses of every kind, from clinics and health and wellness brands to law firms, real estate and
              home services, win the searches that bring customers: on Google, in Maps and inside ChatGPT, Gemini,
              Perplexity and AI Overviews.
            </p>
            <div className="btn-row" data-cc-avoid>
              <BookButton className="btn">Book a strategy call</BookButton>
              <Link href="#results" className="btn btn-line">See client results</Link>
            </div>
            <div className="hero-meta" data-cc-avoid>
              <div><b>{site.stats.years}</b><span>years in search</span></div>
              <div><b>{site.stats.industries}</b><span>industries served</span></div>
              <div><b>{site.stats.countries}</b><span>countries</span></div>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <Image {...heroPhoto} alt={`Photo of ${site.name}, SEO, AEO and GEO consultant`} loading="lazy" />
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
              Buyers search on Google and ask AI for a shortlist. Watch ST Revolution, MindWorx Hypnosis and Mazzamuto
              Construction show up across six platforms.
            </p>
          </div>
          <SearchShowcase label="Search showcase: my ranking projects across six platforms" caseStudies={caseSlugs} />
          <p className="console-note console-note-end">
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
              <h2 className="h2" data-reveal>Real businesses, <em>found first.</em></h2>
            </div>
            <p className="lead" data-reveal>Projects I’ve ranked on Google and in AI search, from a digital agency to a hypnotherapist and a California contractor.</p>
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
            <p className="lead" data-reveal>Pick the outcome you need most, or let me lead all three. Every engagement starts with a free strategy call.</p>
          </div>
          <div className="pillars">
            {pillars.map((p, k) => (
              <div key={p.id} className="pillar" data-reveal style={{ "--d": `${k * 100}ms` }}>
                <span className="num">0{k + 1} · {p.label}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
                <ul className="pillar-out">{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                <div className="pillar-cta">
                  {p.ctas?.map((c, i) => (
                    <Link key={c.href} href={c.href} className={`btn ${i ? "btn-line" : ""} btn-sm`}>{c.label} <span className="arr" aria-hidden="true">→</span></Link>
                  ))}
                  {p.book && <BookButton className="btn btn-sm">{p.book}</BookButton>}
                </div>
                {p.book && <p className="book-hint">Opens my calendar to book a free 30-minute call. Your plan follows the call.</p>}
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
      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>06</b> Industries</span>
              <h2 className="h2" data-reveal>Built for businesses where <em>every enquiry counts.</em></h2>
            </div>
            <p className="lead" data-reveal>I work with businesses of every kind. These are the markets I know best.</p>
          </div>
          <Industries />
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
