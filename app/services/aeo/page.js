import { shareImage } from "@/lib/site";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import SearchShowcase from "@/components/SearchShowcase";
import { AioAnatomy, QuestionCloud, SchemaCard } from "@/components/Illustrations";
import { Crumbs, Faq, RelatedProject, SampleLabel, Schema, serviceSchema } from "@/components/ServiceParts";
import { GuideLink } from "@/components/BlogParts";

const title = "Answer Engine Optimization for Service Businesses | Tariq Riaz Dina";
const description = "AEO for service businesses: clear, well-structured answers that are easier for Google’s AI Overviews, AI Mode and featured snippets to quote.";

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
  { q: "How do you measure AEO results?", a: "I track a fixed set of priority questions each month and record whether your business is quoted or cited in AI Overviews, AI Mode and snippets, alongside the traffic and inquiries those pages bring." },
  { q: "Is AEO worth it for a local business?", a: "Yes. Local buyers ask Google questions before they call, such as cost, timelines and what to look for. Being the source Google quotes puts your name in front of them at that moment." },
];

const rows = [
  ["Goal", "Rank a page in the results", "Be quoted inside Google’s answer", "Be recommended by AI assistants"],
  ["Where it shows", "Google’s organic results and Maps", "AI Overviews, AI Mode, snippets, voice", "ChatGPT, Gemini, Perplexity"],
  ["What wins", "Relevance, technical health, authority", "Clear, direct, well-structured answers", "A trusted brand mentioned across the web"],
  ["How it’s measured", "Rankings, traffic, inquiries", "Citations for priority questions", "Share of voice across assistants"],
];

const method = [
  { t: "Map the questions", d: "I collect the questions your buyers ask, from Google’s People Also Ask, AI Mode follow-ups, your sales calls and support inbox." },
  { t: "Answer first, then explain", d: "Each priority page opens with a direct, 40 to 60 word answer, then expands with detail, examples and proof." },
  { t: "Structure for machines", d: "Question-led headings, lists and tables where they help, and schema that labels questions, answers, services and your business." },
  { t: "Show real expertise", d: "Named authors, first-hand experience and up-to-date facts, the trust signals Google looks for before quoting a source." },
  { t: "Track and refine", d: "Monthly checks of who Google cites for each question, then updates where a competitor is quoted instead of you." },
];

// Sample before-and-after answer for an illustrative remodeler. Placeholders
// in brackets stand in for the business's own figures. Not client data.
const sampleAnswer = {
  q: "How long does a bathroom remodel take?",
  before: "Every project is unique, so timelines vary. Contact us to discuss your project and we’ll be happy to help.",
  after: [
    ["Answer", "Most of our bathroom remodels take [X–Y] weeks once materials arrive."],
    ["Conditions", "Moving plumbing, changing the layout or custom tile adds time."],
    ["Evidence", "Based on our completed bathroom projects in [area] over the last [period]."],
    ["Exceptions", "Permit reviews can add weeks. We confirm the schedule in your written estimate."],
  ],
};

export default function AeoPage() {
  return (
    <>
      <section className="page-hero hero-iris hero-center">
        <div className="wrap">
          <Crumbs name="AEO" />
          <span className="kicker">Answer Engine Optimization</span>
          <h1 className="h1">Answer engine optimization <em>for service businesses.</em></h1>
          <p className="lead">
            Make your expertise easier to quote. I structure your answers so Google’s AI Overviews, AI Mode and featured
            snippets can understand them. Google decides what it shows, so no one can promise placement.
          </p>
          <div className="btn-row">
            <BookButton className="btn">Book a free strategy call</BookButton>
            <Link href="#sample" className="btn btn-line">See a before-and-after answer</Link>
          </div>
          <QuestionCloud />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="kicker" data-reveal><b>01</b> The short answer</span>
            <h2 className="h2" data-reveal>How can I make a complex service easier to <em>explain in search results?</em></h2>
            <div className="answer-box" data-reveal>
              <p>Answer one customer question clearly, then show the conditions, evidence and exceptions.</p>
            </div>
            <p data-reveal>
              Answer engine optimization (AEO) structures your content so search engines can lift it as a direct answer, in
              AI Overviews, AI Mode, featured snippets and voice results. It builds on{" "}
              <Link href="/services/seo" className="body-link">SEO</Link>: Google mostly quotes pages it already trusts and ranks.
            </p>
          </div>
          <div data-reveal><AioAnatomy /></div>
        </div>
      </section>

      <section className="section sand" id="sample">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Before and after</span>
              <h2 className="h2" data-reveal>What does a quotable answer <em>look like?</em></h2>
            </div>
            <p className="lead answer" data-reveal>It answers first, then gives the conditions, evidence and exceptions a buyer needs.</p>
          </div>
          <div className="before-after" data-reveal>
            <SampleLabel>Sample · an illustrative remodeler; bracketed figures are placeholders</SampleLabel>
            <p className="ba-q">“{sampleAnswer.q}”</p>
            <div className="ba-grid">
              <div className="ba before"><span>Before</span><p>{sampleAnswer.before}</p></div>
              <div className="ba after">
                <span>After</span>
                <dl>{sampleAnswer.after.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            </div>
            <GuideLink slug="answer-engine-optimization" before="For a rewrite of a real published passage, with every edit annotated, see " anchor="the AEO guide with worked examples" />
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> Side by side</span>
              <h2 className="h2" data-reveal>SEO, AEO and GEO: <em>what’s the difference?</em></h2>
            </div>
            <p className="lead" data-reveal>
              AEO covers Google’s own answers. AI assistants beyond Google are the job of{" "}
              <Link href="/services/geo" className="body-link">generative engine optimization</Link>.
            </p>
          </div>
          <div className="table-scroll" role="region" aria-label="SEO, GEO and AEO compared" tabIndex={0} data-reveal>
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
              <span className="kicker" data-reveal><b>04</b> Illustrative examples</span>
              <h2 className="h2" data-reveal>How might an answer <em>appear in Google?</em></h2>
            </div>
            <p className="lead answer" data-reveal>These examples are recreated from each site’s live title and description. They aren’t captures of real answers.</p>
          </div>
          <SearchShowcase set="aeo" label="AEO in action" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div data-reveal><SchemaCard /></div>
          <div>
            <span className="kicker" data-reveal><b>05</b> My method</span>
            <h2 className="h2" data-reveal>How do you make content <em>easier to quote?</em></h2>
            <p className="answer" data-reveal>Five steps, starting with the questions your buyers actually ask.</p>
            <p data-reveal>
              Every engagement starts with an{" "}
              <Link href="/services/seo-audit" className="body-link">audit of your search and AI visibility</Link>.
            </p>
            <ol className="method">
              {method.map((m) => <li key={m.t} data-reveal><div><h3>{m.t}</h3><p>{m.d}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>

      <RelatedProject
        slug="mazzamuto-construction"
        question={<>Which project uses <em>question-led pages?</em></>}
        answer="Mazzamuto Construction answers cost, timeline, permit and hiring questions, one question per page."
        why="See how the pages are structured, and what would show they work."
      />

      <Faq
        className="section paper"
        title={<>What do owners ask <em>about AEO?</em></>}
        aside={<p>Prefer to talk it through? You work with me directly, from the first call onward. <Link href="/about" className="body-link">Meet Tariq</Link>.</p>}
        faqs={faqs}
      />

      <FinalCTA title={<>Which questions should your pages <em>answer first?</em></>} text="Book a free 30-minute call. You’ll leave with three priorities, including the buyer questions to answer first." cta="Book a free strategy call" secondary={null} />
      <Schema data={serviceSchema({ slug: "aeo", name: "Answer Engine Optimization (AEO) services", serviceType: "Answer Engine Optimization", description, faqs })} />
    </>
  );
}
