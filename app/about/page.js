import Image from "next/image";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import { site } from "@/lib/site";
import { story, principles, skills } from "@/lib/content";

export const metadata = {
  title: "About Tariq Riaz Dina",
  description: "Meet Tariq Riaz Dina, the SEO, AEO and GEO strategist helping clinics, law firms, real estate and home-service businesses grow from Google and AI search.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap about-hero">
          <div>
            <span className="kicker" data-reveal>About</span>
            <h1 className="h1" data-reveal>I’m Tariq. I help good businesses <em>get chosen.</em></h1>
            <p className="lead" data-reveal>
              For {site.stats.years} years I’ve helped businesses across {site.stats.industries} industries and {site.stats.countries} countries
              turn search into their most reliable source of customers. Today that means Google, Maps and the AI assistants
              your buyers trust.
            </p>
            <div className="btn-row" data-reveal>
              <BookButton className="btn">Book a strategy call</BookButton>
              <Link href="/services" className="btn btn-line">See services</Link>
            </div>
          </div>
          <div className="intro-img" data-reveal>
            <Image src={site.photoAbout} alt={`Illustrated portrait of ${site.name}`} width={500} height={500} priority sizes="(max-width: 900px) 90vw, 460px" />
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="stats" data-reveal>
            <div><b>{site.stats.years}</b><span>years in search</span></div>
            <div><b>{site.stats.industries}</b><span>industries served</span></div>
            <div><b>{site.stats.countries}</b><span>countries</span></div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal>My story</span>
              <h2 className="h2" data-reveal>From client success to <em>search strategy.</em></h2>
            </div>
            <p className="lead" data-reveal>Three chapters, one thread: helping business owners see exactly where their customers come from.</p>
          </div>
          <div className="chapters">
            {story.map((c, k) => (
              <div key={c.title} className="chapter" data-reveal style={{ "--d": `${k * 80}ms` }}>
                <span className="when">{c.year}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal>How I work</span>
              <h2 className="h2" data-reveal>Four promises to <em>every client.</em></h2>
            </div>
          </div>
          <div className="princ">
            {principles.map((p, k) => (
              <div key={p.t} data-reveal style={{ "--d": `${k * 90}ms` }}><b>{p.t}</b><p>{p.b}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm paper">
        <div className="wrap faq-grid">
          <div>
            <span className="kicker" data-reveal>Toolkit</span>
            <h2 className="h2" data-reveal>What I bring <em>to the table.</em></h2>
          </div>
          <div>
            <div className="tools" data-reveal>{skills.map((s) => <span key={s}>{s}</span>)}</div>
            <p className="muted" data-reveal style={{ marginTop: 28 }}>
              Industries: {site.industries.join(", ")}.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA kicker="Work with me" title={<>Let’s make you <em>the obvious choice.</em></>} cta="Hire me as your consultant" />
    </>
  );
}
