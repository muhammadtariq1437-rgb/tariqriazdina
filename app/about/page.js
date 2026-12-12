import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import SpinBadge from "@/components/SpinBadge";
import { site } from "@/lib/site";
import { story, skills } from "@/lib/content";

export const metadata = {
  title: "About Tariq Riaz Dina",
  description: "From IT and client success to international SEO strategist: why Tariq builds search strategies that show up in revenue, not reports.",
  alternates: { canonical: "/about" },
};

const principles = [
  { t: "Revenue over rankings", b: "Every decision is judged by one question: will this bring more of the right buyers?" },
  { t: "One-sentence clarity", b: "If I can’t explain what we’re doing and why in one sentence, we’re not doing it." },
  { t: "Direct, senior attention", b: "You work with me. No account managers, no juniors learning on your budget." },
  { t: "Built for what’s next", b: "Every strategy is designed for Google and for the AI tools your buyers use now." },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow" data-reveal>About me</span>
            <h1 className="h-1" data-reveal>I’m Tariq. I care about one number: <span className="mark">your customers.</span></h1>
            <p className="lead" data-reveal>
              For {site.stats.years} years I’ve helped businesses across {site.stats.industries} industries and {site.stats.countries} countries
              turn search into their most reliable source of customers. Today that means Google, maps, and the AI assistants
              your buyers trust.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }} data-reveal>
              <BookButton className="btn">Work with me</BookButton>
            </div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="portrait">
              <div className="portrait-inner">
                {(site.photoAbout || site.photo) ? <img src={site.photoAbout || site.photo} alt={site.name} /> : <div className="portrait-ph">TR</div>}
              </div>
              <SpinBadge text="INTERNATIONAL • SEO • CONSULTANT • " />
            </div>
          </div>
        </div>
      </section>

      <section className="panel section">
        <div className="wrap story">
          <div className="story-side">
            <span className="eyebrow">The story</span>
            <h2 className="h-1" style={{ margin: "18px 0 22px" }}>From reports to <span className="serif">revenue.</span></h2>
          </div>
          <div>
            {story.map((s, i) => (
              <div className="story-item" key={i} data-reveal>
                <div className="story-n">{String(i + 1).padStart(2, "0")}<small>{s.label}</small></div>
                <div><h3 className="h-3">{s.title}</h3><p>{s.body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow" data-reveal>How I work</span>
          <h2 className="h-1" data-reveal style={{ margin: "18px 0 50px" }}>Four principles. <span className="serif">No exceptions.</span></h2>
          <div className="cards-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {principles.map((p, i) => (
              <div key={p.t} className={`card ${i === 1 ? "is-dark" : ""}`} data-reveal style={{ "--d": `${i * 0.08}s` }}>
                <span className="num">0{i + 1}</span>
                <h3 className="h-3" style={{ margin: "40px 0 12px" }}>{p.t}</h3>
                <p className="muted" style={{ fontSize: 15 }}>{p.b}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 70 }}>
            <span className="eyebrow">Toolkit</span>
            <div className="chips" data-reveal>{skills.map((c) => <span key={c} className="chip light">{c}</span>)}</div>
          </div>
        </div>
      </section>
      <FinalCTA title={<>Let’s build your <span className="serif">growth engine.</span></>} primary="Hire me as your SEO consultant" />
    </>
  );
}
