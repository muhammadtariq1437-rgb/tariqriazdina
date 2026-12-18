import Link from "next/link";
import Image from "next/image";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import HeroPlate from "@/components/HeroPlate";
import Industries from "@/components/Industries";
import SearchShowcase from "@/components/SearchShowcase";
import ResultCard from "@/components/ResultCard";
import { site } from "@/lib/site";
import { pillars, services } from "@/lib/services";
import { process, faqs } from "@/lib/content";
import { getVisibleResults, toPublic } from "@/lib/results";
import { caseStudies } from "@/lib/caseStudies";

export const metadata = {
  title: { absolute: `${site.name} | ${site.title}` },
  description: site.description,
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// One example of each problem, linked to the service that solves it.
const startChecks = [
  { where: "Google Maps", example: "Your business doesn’t appear when someone nearby searches “kitchen remodel near me”.", link: "Not showing up in Google Maps?", href: "/services#local-seo" },
  { where: "Your website", example: "Searchers land on a blog post about costs, then leave without opening the matching service page.", link: "Visitors not reaching your service pages?", href: "/services#seo-audit" },
  { where: "AI search", example: "ChatGPT names three competitors when a buyer asks for a shortlist in your city, and you aren’t one of them.", link: "Left out of AI recommendations?", href: "/services#generative-engine-optimization" },
];

// Role, observable work and evidence status for each project card. Facts come
// from lib/caseStudies.js (public site counts, dated); no unverified actions.
function workDetail(slug) {
  const cs = caseStudies[slug];
  if (!cs) return null;
  const [n, label] = cs.snapshot[0];
  const [n2, label2] = cs.snapshot[1];
  return {
    relation: slug === "st-revolution" ? "Agency role" : "Client project",
    role: slug === "st-revolution" ? `I lead ${cs.role}` : cs.role,
    work: `${n} ${label}; ${n2} ${label2}`,
    evidence: "Public site, counted 17 Dec 2026. Performance data not yet published.",
  };
}

export default function Home() {
  const homeResults = getVisibleResults().slice(0, 3).map(toPublic);
  const caseSlugs = getVisibleResults().map((r) => r.slug);
  return (
    <>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="kicker">SEO, Local SEO, AEO & GEO Consultant</span>
            <h1 className="display">
              Be the business Google ranks first <em>and AI recommends.</em>
            </h1>
            <p className="lead">
              I’m Tariq Riaz Dina. I help service businesses attract more calls and inquiries through Google Search, Maps
              and AI search. You work directly with me, from your first audit to your monthly review.
            </p>
            <div className="btn-row">
              <BookButton className="btn">Book a free 30-minute call</BookButton>
              <Link href="#results" className="btn btn-line">Explore selected work</Link>
            </div>
            <p className="hero-promise">Leave with three priorities you can act on, even if we never work together.</p>
            <div className="hero-meta">
              <div><b>{site.stats.years}</b><span>years in search</span></div>
              <div><b>{site.stats.industries}</b><span>industries served</span></div>
              <div><b>{site.stats.countries}</b><span>countries</span></div>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <Image src={site.photo} alt={`${site.name}, SEO, Local SEO, AEO and GEO consultant`} width={786} height={1085} priority sizes="(max-width: 900px) 90vw, 450px" />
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
              <span className="kicker" data-reveal><b>01</b> Where to start</span>
              <h2 className="h2" data-reveal>Should I focus on Google Maps, my website or <em>AI search first?</em></h2>
            </div>
            <p className="lead answer" data-reveal>
              Start where customers lose you. Check local discovery, then service-page visits, then inquiries.
            </p>
          </div>
          <ol className="start-checks" data-reveal>
            {startChecks.map((c, k) => (
              <li key={c.where}>
                <span className="sc-where">0{k + 1} · {c.where}</span>
                <p>{c.example}</p>
                <Link href={c.href} className="text-link">{c.link} <span className="arr" aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ol>
          <p className="console-intro">What being found looks like: ST Revolution, MindWorx Hypnosis and Mazzamuto Construction across six platforms.</p>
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
              <span className="kicker" data-reveal><b>02</b> Selected work</span>
              <h2 className="h2" data-reveal>How can I tell what Tariq actually did <em>on a project?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Each project separates my role, the work and the evidence available.</p>
          </div>
          {homeResults.length > 0 ? (
            <div className="rgrid">{homeResults.map((r) => <ResultCard key={r.slug} r={r} detail={workDetail(r.slug)} />)}</div>
          ) : (
            <div className="empty">
              <p><b>Detailed case studies are being prepared with my clients’ approval.</b> Ask me about relevant work on a call.</p>
            </div>
          )}
          <div className="btn-row" style={{ marginTop: 40 }}>
            <BookButton className="btn">Get results like these</BookButton>
            <Link href="/results" className="btn btn-line">View all selected work <span className="arr" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section sand">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> What I do</span>
              <h2 className="h2" data-reveal>Why am I getting more Google traffic but <em>no more calls?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Your visitors may be finding advice when you need them to find a service.</p>
          </div>
          <div className="traffic-check" data-reveal>
            <h3>How to check before you change any copy</h3>
            <ol>
              <li>In Google Search Console, compare the queries that land on your articles with the queries that reach your service pages.</li>
              <li>In GA4 or your call tracking, count calls, form fills and bookings by landing page, not just visits.</li>
              <li>If articles win the traffic but service pages win the inquiries, link each article to the service that answers the reader’s next question.</li>
            </ol>
          </div>
          <p className="pillars-intro" data-reveal>Three ways I turn that traffic into calls:</p>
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
            <h2 className="h2" data-reveal>Who works on my website <em>after the first call?</em></h2>
            <p className="answer" data-reveal>You work directly with me on priorities and progress. We agree who implements each change.</p>
            <dl className="roles" data-reveal>
              <div><dt>Me</dt><dd>I run the audit, set the priorities, brief each change and review it before it goes live. Every month I report on progress.</dd></div>
              <div><dt>You</dt><dd>You share access, approve the priorities and tell me which customers and services matter most.</dd></div>
              <div><dt>Your developer or writers</dt><dd>If you have them, I hand over clear, prioritised tasks. If you don’t, we agree who makes each change before work starts.</dd></div>
            </dl>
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
              <h2 className="h2" data-reveal>What happens in <em>the first 90 days?</em></h2>
            </div>
            <p className="lead answer" data-reveal>A free call, an audit, then the highest-impact fixes first, with progress reviewed every month.</p>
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
            <BookButton className="btn btn-light">Start with a free 30-minute call</BookButton>
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>06</b> Industries</span>
              <h2 className="h2" data-reveal>Is my type of business <em>a good fit?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Usually, if customers search before they call you. These are the markets I know best.</p>
          </div>
          <Industries />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section paper">
        <div className="wrap faq-grid">
          <div>
            <span className="kicker" data-reveal><b>07</b> Questions</span>
            <h2 className="h2" data-reveal>What do business owners ask <em>before we talk?</em></h2>
            <p className="lead answer" data-reveal style={{ marginTop: 20 }}>Timelines, industries, markets and results. Straight answers below.</p>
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

      <FinalCTA
        kicker="Let’s talk"
        title={<>What will I take away from <em>a free 30-minute call?</em></>}
        text="You’ll leave with three priorities for improving how customers find and contact you."
        cta="Book a free 30-minute call"
        extra={
          <dl className="cta-howto">
            <div><dt>What to bring</dt><dd>Your website, the services and areas that matter most, and Search Console or GA4 access if you have it.</dd></div>
            <div><dt>How to book</dt><dd>Pick a time on my calendar. Slots show in your own time zone, and you get a calendar invite straight away.</dd></div>
          </dl>
        }
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
