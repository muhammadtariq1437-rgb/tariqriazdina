import Image from "next/image";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import { Crumbs, Faq, Schema } from "@/components/ServiceParts";
import { getPublishedResults } from "@/lib/results";
import { caseStudies, projectCard } from "@/lib/caseStudies";
import { site, whatsappHref, shareImage, profiles, sameAs } from "@/lib/site";
import { story, principles, career } from "@/lib/content";

export const metadata = {
  title: { absolute: "About Tariq Riaz Dina | SEO, Local SEO, AEO & GEO Consultant" },
  description: "Tariq Riaz Dina is an SEO, Local SEO, AEO and GEO consultant with 7+ years in search, helping businesses get found on Google and in AI answers.",
  alternates: { canonical: "/about" },
  openGraph: { images: [shareImage], type: "profile", title: "About Tariq Riaz Dina", url: `${site.url}/about` },
  twitter: { card: "summary_large_image", images: [shareImage], title: "About Tariq Riaz Dina" },
};

const toolkit = [
  ["Technical", ["Technical SEO", "Core Web Vitals", "Site architecture", "International SEO & hreflang", "Schema & structured data"]],
  ["Content", ["Search intent research", "Answer-first copy", "Topical authority", "E-E-A-T", "Local landing pages"]],
  ["AI search", ["Google AI Overviews & AI Mode", "ChatGPT & Perplexity visibility", "Entity optimization", "Digital PR & mentions"]],
  ["Measurement", ["Google Search Console", "GA4", "Rank & map tracking", "AI share-of-voice tracking", "Lead attribution"]],
];

const faqs = [
  { q: "Who is Tariq Riaz Dina?", a: "Tariq Riaz Dina is an SEO, AEO and GEO consultant with more than seven years in search. He helps businesses rank on Google, get quoted in Google’s AI answers and get recommended by AI assistants such as ChatGPT, Gemini and Perplexity." },
  { q: "What does an SEO, AEO and GEO consultant do?", a: "An SEO, AEO and GEO consultant plans how a business gets found across every place buyers search: Google’s organic results and Maps (SEO), Google’s AI Overviews and featured snippets (AEO), and AI assistants like ChatGPT and Perplexity (GEO). I set the strategy, prioritize the work and measure the leads it brings in." },
  { q: "Will I work with you directly?", a: "Yes. You work with me from the first call. I lead the strategy and the priorities, and I can work alongside your developer, writers or agency on delivery." },
  { q: "How do I start working with you?", a: `Book a free 30-minute Discovery Call with Tariq, or email ${site.email}. We look at where you stand today and agree three priorities, and if it’s a fit you get a fixed proposal.` },
];

export default function About() {
  const work = getPublishedResults();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${site.url}/about`,
      mainEntity: {
        "@type": "Person",
        name: site.name,
        jobTitle: site.title,
        url: site.url,
        email: site.email,
        telephone: site.phone,
        image: `${site.url}${site.photo}`,
        knowsAbout: ["Search Engine Optimization", "Answer Engine Optimization", "Generative Engine Optimization", "Local SEO", "International SEO", "Technical SEO"],
        sameAs,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <section className="page-hero about-hero2">
        <div className="wrap about-grid">
          <div>
            <Crumbs name="About" trail={[]} />
            <span className="kicker">About</span>
            <h1 className="h1">I’m Tariq. I help good businesses <em>get chosen.</em></h1>
            <p className="lead">
              For {site.stats.years} years I’ve helped businesses turn search into their most reliable source of customers. Today
              that means ranking on Google, showing up in Maps and being the name AI assistants recommend.
            </p>
            <ul className="about-contact">
              <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><span>WhatsApp</span><a href={whatsappHref} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}<span className="sr-only"> (opens WhatsApp)</span></a></li>
              {profiles.length > 0 && (
                <li><span>Find me on</span><span className="about-profiles">{profiles.map((s, i) => <span key={s.label}>{i > 0 && " · "}<a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></span>)}</span></li>
              )}
            </ul>
            <div className="btn-row">
              <BookButton className="btn">Book a Discovery Call with Tariq</BookButton>
            </div>
          </div>
          <figure className="about-photo">
            <Image src={site.photoAbout} alt={`Illustrated portrait of ${site.name}`} width={500} height={500} priority sizes="(max-width: 900px) 80vw, 440px" />
            <figcaption>
              <b>{site.name}</b>
              <span>{site.title}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="about-stats">
        <div className="wrap">
          <ul>
            <li><b>{site.stats.years}</b><span>years in search</span></li>
            <li><b>{site.stats.industries}</b><span>industries served</span></li>
            <li><b>{site.stats.countries}</b><span>countries</span></li>
            <li><b>3</b><span>channels in one plan: Google, AI answers, AI assistants</span></li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div className="sticky-head">
            <span className="kicker">My story</span>
            <h2 className="h2">How did I move from client success into <em>search strategy?</em></h2>
            <p>One question shaped my career: where do the customers actually come from? Everything I do now is built to answer it.</p>
          </div>
          <ol className="about-tl">
            {story.map((c) => (
              <li key={c.title}>
                <span className="when">{c.year}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {career.length > 0 && (
        <section className="section paper">
          <div className="wrap">
            <span className="kicker">Career</span>
            <h2 className="h2">Which roles have I held, <em>and what did I decide?</em></h2>
            <ol className="career">
              {career.map((c) => (
                <li key={`${c.role}-${c.org}`}>
                  <span className="when">{c.dates}</span>
                  <h3>{c.role}, {c.org}</h3>
                  {c.markets && <p className="muted">Client markets: {c.markets}</p>}
                  {c.decision && <p>{c.decision}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="kicker">Implementation</span>
            <h2 className="h2">Who handles <em>implementation?</em></h2>
            <p className="answer">I set priorities and review each change. Your team or agency makes the changes.</p>
          </div>
          <dl className="roles">
            <div><dt>Me</dt><dd>The audit, the priorities, a brief for each change and a review before it goes live. A monthly report on progress.</dd></div>
            <div><dt>You</dt><dd>Access to your tools, approval of the priorities and the services and customers that matter most.</dd></div>
            <div><dt>Your developer, writers or agency</dt><dd>The changes themselves, from clear, prioritized briefs. If you don’t have them, we agree who makes each change before work starts.</dd></div>
          </dl>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <span className="kicker">What I believe</span>
          <ol className="beliefs">
            {principles.map((p, k) => (
              <li key={p.t}><span>0{k + 1}</span><div><h3>{p.t}</h3><p>{p.b}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      {work.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="s-head">
              <div>
                <span className="kicker">Selected Work</span>
                <h2 className="h2">Which projects do I <em>work on?</em></h2>
              </div>
              <p className="lead answer">My own agency, an online wellness practice and a Contra Costa County contractor.</p>
            </div>
            <ul className="work-list">
              {work.map((r) => (
                <li key={r.slug}>
                  <Link href={`/results/${r.slug}`}>
                    <span className="wl-name"><b>{r.client}</b><small>{r.url?.replace(/^https?:\/\//, "").replace(/\/$/, "")}</small></span>
                    <span className="wl-ind">{projectCard[r.slug]?.relation ? `${projectCard[r.slug].relation} · ` : ""}{r.industry}</span>
                    <span className="wl-role">{caseStudies[r.slug]?.role}</span>
                    <span className="arr" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker">Toolkit</span>
              <h2 className="h2">What skills do I bring <em>to a project?</em></h2>
            </div>
            <p className="lead">The skills behind every plan, and how they connect to the <Link href="/services" className="body-link">services I offer</Link>.</p>
          </div>
          <div className="tool-groups">
            {toolkit.map(([g, items]) => (
              <div key={g}><h3>{g}</h3><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul></div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 28 }}>Industries: {site.industries.join(", ")}.</p>
        </div>
      </section>

      <Faq kicker="Questions" title={<>What do owners ask <em>about working with me?</em></>} faqs={faqs} />

      <FinalCTA kicker="Work with me" title={<>Let’s make you <em>the obvious choice.</em></>} cta="Book a Discovery Call with Tariq" text="A free 30-minute Discovery Call with Tariq. You’ll leave with three priorities for improving how customers find and contact you, even if we never work together." secondary={{ href: "/contact", label: "Other ways to reach me" }} />
      <Schema data={schema} />
    </>
  );
}
