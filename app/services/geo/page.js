import Link from "next/link";
import { shareImage } from "@/lib/site";
import { GuideLink } from "@/components/BlogParts";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/original/FinalCTA";
import SearchShowcase from "@/components/original/SearchShowcase";
import { ReportAnatomy } from "@/components/original/Illustrations";
import { Crumbs, Faq, Projects, Schema, serviceSchema } from "@/components/original/ServiceParts";

const title = "Generative Engine Optimization (GEO) Services | Tariq Riaz Dina";
const description = "GEO services that help ChatGPT, Gemini and Perplexity understand, mention and recommend your business when buyers ask AI for a shortlist.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services/geo" },
  openGraph: { type: "website", images: [shareImage], title, description, url: "/services/geo" },
  twitter: { card: "summary_large_image", images: [shareImage], title, description },
};

const faqs = [
  { q: "What is generative engine optimization?", a: "Generative engine optimization (GEO) is the work of improving how AI assistants such as ChatGPT, Gemini and Perplexity understand, describe and recommend your business. It combines a clear brand entity, consistent facts across the web, mentions on trusted sources and content written to be cited." },
  { q: "How do ChatGPT and Gemini choose which businesses to recommend?", a: "They draw on what they learned in training and, increasingly, on live web results. Businesses that are described consistently, mentioned by trusted sources and explained clearly on their own site are easier for them to recommend with confidence." },
  { q: "Can you track how often AI recommends my business?", a: "Yes. I run a fixed set of buyer prompts across the main assistants every month and record whether you are mentioned, how you are described, which sources are cited and how that compares with competitors." },
  { q: "How long until AI assistants mention my business?", a: "Assistants that search the web, such as Perplexity and ChatGPT with search, can reflect changes within weeks. Answers that rely on model training move more slowly, so GEO is a steady, compounding programme." },
  { q: "Do I need GEO if I already rank on Google?", a: "Ranking helps, because many assistants search the web before answering. But recommendations also depend on how consistently and favourably the wider web describes you, which ranking alone does not fix." },
];

const factors = [
  { n: "01", t: "A clear entity", d: "Who you are, what you do and where you work, stated the same way on your site, profiles and listings." },
  { n: "02", t: "Consistent facts", d: "Services, locations, prices and credentials that match everywhere, so AI repeats them with confidence." },
  { n: "03", t: "Trusted mentions", d: "Reviews, press, directories and community discussions that independently confirm you are a good choice." },
  { n: "04", t: "Citable content", d: "Pages that answer buyer questions plainly, with comparisons and specifics an assistant can quote." },
];

const phases = [
  { when: "Weeks 1 to 2", t: "Benchmark", d: "How each assistant describes you and your competitors for the prompts that matter." },
  { when: "Weeks 3 to 4", t: "Clarify", d: "One consistent story about your business across your site, profiles and listings." },
  { when: "Months 2 to 3", t: "Earn", d: "Citable pages, reviews and mentions on the sources assistants trust." },
  { when: "Monthly", t: "Track", d: "Share of voice, accuracy and cited sources, reviewed and improved." },
];

const tiles = [
  ["Share of voice", "How often you appear for priority prompts, by assistant."],
  ["Accuracy", "Whether AI describes your services, prices and locations correctly."],
  ["Cited sources", "Which sites assistants rely on when they mention you or competitors."],
  ["AI referrals", "Visits and enquiries arriving from ChatGPT, Perplexity and Gemini."],
];

export default function GeoPage() {
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap split">
          <div>
            <Crumbs name="GEO" />
            <span className="kicker">Generative Engine Optimization</span>
            <h1 className="h1">GEO services: get recommended by <em>ChatGPT, Gemini and Perplexity.</em></h1>
            <p className="lead">
              Buyers now ask AI assistants for a shortlist and act on it. I build the brand signals, trusted mentions and
              citable content those assistants rely on, so your business makes the list.
            </p>
            <div className="btn-row">
              <BookButton className="btn">Check my AI visibility</BookButton>
              <Link href="/results" className="btn btn-line">See client results</Link>
            </div>
            <p className="book-hint">Opens my calendar to book a free 30-minute call, where we look at your AI visibility together.</p>
          </div>
          <ReportAnatomy />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>01</b> The short answer</span>
              <h2 className="h2" data-reveal>How do AI assistants decide <em>who to recommend?</em></h2>
            </div>
            <p className="lead" data-reveal>
              They recommend businesses they can describe with confidence. Generative engine optimization (GEO) gives them that
              confidence through four signals. Google’s own AI answers follow similar rules, covered by{" "}
              <Link href="/services/aeo" className="body-link">answer engine optimization</Link>.
            </p>
          </div>
          <div className="factors">
            {factors.map((f, k) => (
              <div key={f.n} data-reveal style={{ "--d": `${k * 80}ms` }}>
                <span className="big">{f.n}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> In AI assistants</span>
              <h2 className="h2" data-reveal>Asked in AI, <em>answered with you.</em></h2>
            </div>
            <p className="lead" data-reveal>The prompts buyers type into ChatGPT, Gemini and Perplexity, and how the businesses I work with show up.</p>
          </div>
          <SearchShowcase set="geo" label="GEO in action" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> The programme</span>
              <h2 className="h2" data-reveal>A GEO engagement, <em>phase by phase.</em></h2>
            </div>
            <p className="lead" data-reveal>
              Run as a focused project or ongoing as part of a{" "}
              <Link href="/services#fractional-seo-strategist" className="body-link">fractional SEO strategist</Link> engagement.
            </p>
          </div>
          <div className="phases">
            {phases.map((p, k) => (
              <div key={p.t} data-reveal style={{ "--d": `${k * 80}ms` }}>
                <span className="when">{p.when}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap split top">
          <div>
            <span className="kicker" data-reveal><b>04</b> Reporting</span>
            <h2 className="h2" data-reveal>What I measure <em>every month.</em></h2>
            <p data-reveal>
              GEO works best on top of solid <Link href="/services/seo" className="body-link">SEO</Link>, because many assistants
              search the web before they answer. Your report shows both, in plain English, with next month’s priorities.
            </p>
            <div className="btn-row" data-reveal><BookButton className="btn">See where you stand</BookButton></div>
            <p className="book-hint">Opens my calendar to book a free 30-minute call.</p>
            <GuideLink slug="generative-engine-optimization" before="To check a question across ChatGPT, Gemini and Perplexity yourself, follow the " anchor="guide to generative engine optimization" />
          </div>
          <div className="tiles" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {tiles.map(([b, s]) => <div key={b} data-reveal><b>{b}</b><span>{s}</span></div>)}
          </div>
        </div>
      </section>

      <Projects kicker="Projects" title={<>Brands AI can <em>recommend.</em></>} lead="Businesses I work with across agency, wellness and construction." />

      <Faq
        className="section paper"
        title={<>GEO, <em>answered.</em></>}
        aside={<p>Want a second opinion on how AI describes you? <Link href="/about" className="body-link">Meet Tariq</Link> and book a call.</p>}
        faqs={faqs}
      />

      <FinalCTA title={<>Let’s get you <em>on the shortlist.</em></>} cta="Check my AI visibility" secondary={null} />
      <Schema data={serviceSchema({ slug: "geo", name: "Generative Engine Optimization (GEO) services", serviceType: "Generative Engine Optimization", description, faqs })} />
    </>
  );
}
