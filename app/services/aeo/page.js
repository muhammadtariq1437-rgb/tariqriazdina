import Link from "next/link";
import { shareImage } from "@/lib/site";
import { GuideLink } from "@/components/BlogParts";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/original/FinalCTA";
import SearchShowcase from "@/components/original/SearchShowcase";
import { AioAnatomy, QuestionCloud, SchemaCard } from "@/components/original/Illustrations";
import { Crumbs, Faq, Projects, Schema, serviceSchema } from "@/components/original/ServiceParts";

const title = "Answer Engine Optimization (AEO) Services | Tariq Riaz Dina";
const description = "AEO services that make your content the answer Google quotes in AI Overviews, AI Mode, featured snippets and voice results, with your business cited as the source.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services/aeo" },
  openGraph: { type: "website", images: [shareImage], title, description, url: "/services/aeo" },
  twitter: { card: "summary_large_image", images: [shareImage], title, description },
};

const faqs = [
  { q: "What is the difference between AEO and SEO?", a: "SEO earns your page a position in the search results. AEO earns your content a place inside the answer itself, in AI Overviews, AI Mode, featured snippets and voice results. AEO builds on SEO, so I plan them together." },
  { q: "Which pages should be optimized for AEO first?", a: "The pages that answer high-intent questions: service pages, pricing and process pages, and FAQs. They influence buying decisions most and are the pages Google is most likely to quote." },
  { q: "Does schema markup guarantee an AI Overview citation?", a: "No. Schema helps search engines understand your content, but Google chooses its sources based on how well a page answers the question and how much it trusts the site." },
  { q: "How do you measure AEO results?", a: "I track a fixed set of priority questions each month and record whether your business is quoted or cited in AI Overviews, AI Mode and snippets, alongside the traffic and enquiries those pages bring." },
  { q: "Is AEO worth it for a local business?", a: "Yes. Local buyers ask Google questions before they call, such as cost, timelines and what to look for. Being the source Google quotes puts your name in front of them at that moment." },
];

const rows = [
  ["Goal", "Rank a page in the results", "Be quoted inside Google’s answer", "Be recommended by AI assistants"],
  ["Where it shows", "Google’s organic results and Maps", "AI Overviews, AI Mode, snippets, voice", "ChatGPT, Gemini, Perplexity"],
  ["What wins", "Relevance, technical health, authority", "Clear, direct, well-structured answers", "A trusted brand mentioned across the web"],
  ["How it’s measured", "Rankings, traffic, enquiries", "Citations for priority questions", "Share of voice across assistants"],
];

const method = [
  { t: "Map the questions", d: "I collect the questions your buyers ask, from Google’s People Also Ask, AI Mode follow-ups, your sales calls and support inbox." },
  { t: "Answer first, then explain", d: "Each priority page opens with a direct, 40 to 60 word answer, then expands with detail, examples and proof." },
  { t: "Structure for machines", d: "Question-led headings, lists and tables where they help, and schema that labels questions, answers, services and your business." },
  { t: "Show real expertise", d: "Named authors, first-hand experience and up-to-date facts, the trust signals Google looks for before quoting a source." },
  { t: "Track and refine", d: "Monthly checks of who Google cites for each question, then updates where a competitor is quoted instead of you." },
];

export default function AeoPage() {
  return (
    <>
      <section className="page-hero hero-iris hero-center">
        <div className="wrap">
          <Crumbs name="AEO" />
          <span className="kicker">Answer Engine Optimization</span>
          <h1 className="h1">AEO services: become the answer <em>Google gives.</em></h1>
          <p className="lead">
            More searches now end on the results page. I structure your expertise so Google’s AI Overviews, AI Mode and
            featured snippets quote your answer and name your business as the source.
          </p>
          <div className="btn-row">
            <BookButton className="btn">Get my AEO roadmap</BookButton>
            <Link href="/results" className="btn btn-line">See client results</Link>
          </div>
          <p className="book-hint">Opens my calendar to book a free 30-minute call. Your roadmap follows the call.</p>
          <QuestionCloud />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="kicker" data-reveal><b>01</b> The short answer</span>
            <h2 className="h2" data-reveal>What is answer engine optimization?</h2>
            <div className="answer-box" data-reveal>
              <p>
                Answer engine optimization (AEO) is the practice of structuring your content so search engines can lift it
                as a direct answer, in AI Overviews, AI Mode, featured snippets and voice results, and cite your business as
                the source.
              </p>
            </div>
            <p data-reveal>
              It builds on <Link href="/services/seo" className="body-link">SEO</Link>: Google mostly quotes pages it already
              trusts and ranks. The difference is the target. Instead of a blue link, you win the answer, the source link
              beside it and the follow-up questions underneath.
            </p>
            <GuideLink slug="answer-engine-optimization" before="For a real answer rewritten edit by edit, read the " anchor="guide to answer engine optimization" />
          </div>
          <div data-reveal><AioAnatomy /></div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Side by side</span>
              <h2 className="h2" data-reveal>SEO, AEO and GEO: <em>what’s the difference?</em></h2>
            </div>
            <p className="lead" data-reveal>
              Three disciplines, one strategy. AEO covers Google’s own answers. AI assistants beyond Google are the job of{" "}
              <Link href="/services/geo" className="body-link">generative engine optimization</Link>.
            </p>
          </div>
          <div className="table-scroll" data-reveal>
            <table className="cmp">
              <thead><tr><th scope="col"><span className="sr-only">Aspect</span></th><th scope="col">SEO</th><th scope="col">GEO</th><th scope="col">AEO</th></tr></thead>
              <tbody>
                {rows.map(([k, seo, aeo, geo]) => (
                  <tr key={k}><th scope="row">{k}</th><td>{seo}</td><td>{geo}</td><td>{aeo}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> In Google’s answers</span>
              <h2 className="h2" data-reveal>Questions answered, <em>sources cited.</em></h2>
            </div>
            <p className="lead" data-reveal>The kind of questions buyers ask Google before they get in touch, answered with the businesses I work with.</p>
          </div>
          <SearchShowcase set="aeo" label="AEO in action" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div data-reveal><SchemaCard /></div>
          <div>
            <span className="kicker" data-reveal><b>04</b> My method</span>
            <h2 className="h2" data-reveal>How I make your content <em>quotable.</em></h2>
            <p data-reveal>
              Every engagement starts with an{" "}
              <Link href="/services/seo-audit" className="body-link">audit of your search and AI visibility</Link>, then follows five steps.
            </p>
            <ol className="method">
              {method.map((m) => <li key={m.t} data-reveal><div><h3>{m.t}</h3><p>{m.d}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>

      <Projects className="section sand" kicker="Projects" title={<>Brands Google <em>can quote.</em></>} lead="Businesses I work with across agency, wellness and construction." />

      <Faq
        className="section paper"
        title={<>AEO, <em>answered.</em></>}
        aside={<p>Prefer to talk it through? You work with me directly, from the first call onward. <Link href="/about" className="body-link">Meet Tariq</Link>.</p>}
        faqs={faqs}
      />

      <FinalCTA title={<>Let’s make you <em>the answer.</em></>} cta="Get my AEO roadmap" secondary={null} />
      <Schema data={serviceSchema({ slug: "aeo", name: "Answer Engine Optimization (AEO) services", serviceType: "Answer Engine Optimization", description, faqs })} />
    </>
  );
}
