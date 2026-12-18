import Image from "next/image";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import { Crumbs, Faq, Schema } from "@/components/ServiceParts";
import { getPublishedResults } from "@/lib/results";
import { caseStudies, projectCard } from "@/lib/caseStudies";
import { site, whatsappHref, shareImage } from "@/lib/site";
import { story, principles } from "@/lib/content";

export const metadata = {
  title: { absolute: "About Tariq Riaz Dina | SEO, Local SEO, AEO & GEO Consultant" },
  description: "Tariq Riaz Dina is an SEO, Local SEO, AEO and GEO consultant with 7+ years in search, helping businesses get found on Google and recommended by ChatGPT, Gemini and Perplexity.",
  alternates: { canonical: "/about" },
  openGraph: { images: [shareImage], type: "profile", title: "About Tariq Riaz Dina", url: `${site.url}/about` },
  twitter: { card: "summary_large_image", images: [shareImage.url], title: "About Tariq Riaz Dina" },
};

const toolkit = [
  ["Technical", ["Technical SEO", "Core Web Vitals", "Site architecture", "International SEO & hreflang", "Schema & structured data"]],
  ["Content", ["Search intent research", "Answer-first copy", "Topical authority", "E-E-A-T", "Local landing pages"]],
  ["AI search", ["Google AI Overviews & AI Mode", "ChatGPT & Perplexity visibility", "Entity optimization", "Digital PR & mentions"]],
  ["Measurement", ["Google Search Console", "GA4", "Rank & map tracking", "AI share-of-voice tracking", "Lead attribution"]],
];

const faqs = [
  { q: "Who is Tariq Riaz Dina?", a: "Tariq Riaz Dina is an SEO, AEO and GEO consultant with more than seven years in search. He helps businesses rank on Google, get quoted in Google’s AI answers and get recommended by AI assistants such as ChatGPT, Gemini and Perplexity." },
  { q: "What does an SEO, AEO and GEO consultant do?", a: "An SEO, AEO and GEO consultant plans how a business gets found across every place buyers search: Google’s organic results and Maps (SEO), Google’s AI Overviews and featured snippets (AEO), and AI assistants like ChatGPT and Perplexity (GEO). I set the strategy, prioritise the work and measure the leads it brings in." },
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
            <h2 className="h2">From client success to <em>search strategy.</em></h2>
            <p>One question has shaped my career: where do the customers actually come from? Everything I do now is built to answer it, and to make the answer “search”.</p>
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
              <h2 className="h2">What I bring <em>to the table.</em></h2>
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

      <Faq kicker="Questions" title={<>About <em>working with me.</em></>} faqs={faqs} />

      <FinalCTA kicker="Work with me" title={<>Let’s make you <em>the obvious choice.</em></>} cta="Book a Discovery Call with Tariq" text="A free 30-minute Discovery Call with Tariq. You’ll leave with three priorities for improving how customers find and contact you, even if we never work together." secondary={{ href: "/contact", label: "Other ways to reach me" }} />
      <Schema data={schema} />
    </>
  );
}
