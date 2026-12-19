import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import HeroPlate from "@/components/HeroPlate";
import EngagementOptions from "@/components/EngagementOptions";
import SearchShowcase from "@/components/SearchShowcase";
import ResultCard from "@/components/ResultCard";
import { site } from "@/lib/site";
import { pillars } from "@/lib/services";
import { process, faqs, testimonials } from "@/lib/content";
import { getVisibleResults, toPublic } from "@/lib/results";
import { caseStudies, projectCard } from "@/lib/caseStudies";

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
  { where: "Google Maps", example: "Your business doesn’t appear when someone nearby searches “kitchen remodel near me”.", link: "Not showing up in Google Maps?", href: "/services/local-seo" },
  { where: "Your website", example: "Searchers land on a blog post about costs, then leave without opening the matching service page.", link: "Visitors not reaching your service pages?", href: "/services/seo" },
  { where: "AI search", example: "ChatGPT names three competitors when a buyer asks for a shortlist in your city, and you aren’t one of them.", link: "Left out of AI recommendations?", href: "/services/geo" },
];

// Role, observable work and evidence status for each project card. Facts come
// from lib/caseStudies.js (public site counts, dated); no unverified actions.
function workDetail(slug) {
  const cs = caseStudies[slug];
  if (!cs) return null;
  const [n, label] = cs.snapshot[0];
  const [n2, label2] = cs.snapshot[1];
  return {
    relation: projectCard[slug]?.relation,
    role: cs.role,
    work: `${n} ${label}; ${n2} ${label2}`,
    evidence: "Site counts observed 17 Dec 2026. No performance data published yet.",
  };
}

// The portrait sits beside the headline from 901px up, and below the fold on
// phones. Preload it (high priority) only where it is on screen at load, so on
// phones it does not compete with the CSS and fonts the headline needs.
const heroPhoto = { src: site.photo, width: 786, height: 1085, sizes: "(max-width: 900px) 90vw, 450px" };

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
              <Image {...heroPhoto} alt={`Photo of ${site.name}, SEO, Local SEO, AEO and GEO consultant`} loading="lazy" />
            </div>
            <figcaption><HeroPlate /></figcaption>
          </figure>
        </div>
      </section>

      {/* ── Selected work ── */}
      <section className="section" id="results">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>01</b> See what I worked on</span>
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
            <BookButton className="btn">Discuss your project</BookButton>
            <Link href="/results" className="btn btn-line">View all selected work <span className="arr" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── Interactive example (illustrative) ── */}
      <section className="section paper console-sec" id="platforms">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Illustrative examples</span>
              <h2 className="h2" data-reveal>How do these projects appear in search <em>and AI answers?</em></h2>
            </div>
            <p className="lead answer" data-reveal>These are recreations built from each site’s live title and description, not ranking captures.</p>
          </div>
          <SearchShowcase label="Illustrative examples: how three projects could appear across six platforms" caseStudies={caseSlugs} />
        </div>
      </section>

      {/* ── Services, with the first 90 days ── */}
      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> What I do</span>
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
          <p className="pillars-intro" data-reveal>Three ways I turn searches into calls:</p>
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
                </div>
              </div>
            ))}
          </div>
          <div className="first-90">
            <h3 className="h3" data-reveal>What happens in the first 90 days?</h3>
            <p className="answer" data-reveal>A free call, an audit, then the highest-impact fixes first, with progress reviewed every month.</p>
            <div className="steps" data-reveal>
              {process.map((s, k) => (
                <div key={s.title} className="step" style={{ "--d": `${400 + k * 500}ms` }}>
                  <span className="when">{s.when}</span>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="console-note-end" data-reveal>
            <Link href="/services" className="text-link">Compare all services <span className="arr" aria-hidden="true">→</span></Link>
          </p>
        </div>
      </section>

      {/* ── About ── */}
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
              <div><dt>Your developer or writers</dt><dd>If you have them, I hand over clear, prioritized tasks. If you don’t, we agree who makes each change before work starts.</dd></div>
            </dl>
            <div className="btn-row" data-reveal>
              <Link href="/about" className="btn btn-line">My story <span className="arr" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Engagement options ── */}
      <section className="section sand">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>05</b> Ways to work together</span>
              <h2 className="h2" data-reveal>Do I need an SEO audit, a project <em>or ongoing support?</em></h2>
            </div>
            <p className="lead answer" data-reveal>An audit for priorities, a project for one defined change, or ongoing support for regular work.</p>
          </div>
          <EngagementOptions />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section">
          <div className="wrap">
            <span className="kicker" data-reveal>Testimonials</span>
            <h2 className="h2" data-reveal>What do clients say <em>about working with me?</em></h2>
            <div className="quotes">{testimonials.map((t) => <blockquote key={t.name}><p>{t.quote}</p><cite>{t.name}, {t.role}</cite></blockquote>)}</div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      <section className="section paper">
        <div className="wrap faq-grid">
          <div>
            <span className="kicker" data-reveal><b>06</b> Questions</span>
            <h2 className="h2" data-reveal>What do business owners ask <em>before we talk?</em></h2>
            <p className="lead answer" data-reveal style={{ marginTop: 20 }}>Fit, timelines, markets and results. Straight answers below.</p>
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
