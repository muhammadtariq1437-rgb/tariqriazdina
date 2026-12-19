import { shareImage } from "@/lib/site";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import SearchShowcase from "@/components/SearchShowcase";
import { ReportAnatomy } from "@/components/Illustrations";
import { Crumbs, Faq, RelatedProject, SampleLabel, Schema, serviceSchema } from "@/components/ServiceParts";
import { GuideLink } from "@/components/BlogParts";

const title = "GEO: How AI Assistants Describe Your Business | Tariq Riaz Dina";
const description = "Generative engine optimization (GEO): track how ChatGPT, Gemini and Perplexity describe your business, which sources they use and where the facts are wrong.";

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
  { q: "How long until AI assistants mention my business?", a: "Assistants that search the web, such as Perplexity and ChatGPT with search, can reflect changes within weeks. Answers that rely on model training move more slowly, so GEO is a steady, ongoing program." },
  { q: "Do I need GEO if I already rank on Google?", a: "Ranking helps, because many assistants search the web before answering. But recommendations also depend on how consistently and favorably the wider web describes you, which ranking alone does not fix." },
];

const factors = [
  { n: "01", t: "A clear entity", d: "Who you are, what you do and where you work, stated the same way on your site, profiles and listings." },
  { n: "02", t: "Consistent facts", d: "Services, locations, prices and credentials that match everywhere, so AI repeats them with confidence." },
  { n: "03", t: "Trusted mentions", d: "Reviews, press, directories and community discussions that independently confirm you are a good choice." },
  { n: "04", t: "Citable content", d: "Pages that answer buyer questions plainly, with comparisons and specifics an assistant can quote." },
];

const phases = [
  { when: "Weeks 1–2", t: "Benchmark", d: "How each assistant describes you and your competitors for the prompts that matter." },
  { when: "Weeks 3–4", t: "Clarify", d: "One consistent story about your business across your site, profiles and listings." },
  { when: "Months 2–3", t: "Earn", d: "Citable pages, reviews and mentions on the sources assistants trust." },
  { when: "Monthly", t: "Track", d: "Share of voice, accuracy and cited sources, reviewed and improved." },
];

const tiles = [
  ["Share of voice", "How often you appear for priority prompts, by assistant."],
  ["Accuracy", "Whether AI describes your services, prices and locations correctly."],
  ["Cited sources", "Which sites assistants rely on when they mention you or competitors."],
  ["AI referrals", "Visits and inquiries arriving from ChatGPT, Perplexity and Gemini."],
];

// Sample dated prompt comparison. Bracketed values are placeholders; the
// rows show the format of a real check, not results.
const sampleCheck = {
  prompt: "Recommend a kitchen remodeler in [town]",
  rows: [
    ["ChatGPT", "Not mentioned", "Two competitor sites, a directory", "—"],
    ["Gemini", "Mentioned, third of three", "Google Business Profile, your site", "Wrong service area"],
    ["Perplexity", "Mentioned, first of four", "Your service page, a review site", "Correct"],
  ],
};

export default function GeoPage() {
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap split">
          <div>
            <Crumbs name="GEO" />
            <span className="kicker">Generative Engine Optimization</span>
            <h1 className="h1">How AI assistants <em>describe your business.</em></h1>
            <p className="lead">
              Track how ChatGPT, Gemini and Perplexity describe you, which sources they rely on and where the facts are
              wrong. Then strengthen the signals they use. No one can promise a recommendation.
            </p>
            <div className="btn-row">
              <BookButton className="btn">Book a free strategy call</BookButton>
              <Link href="#sample" className="btn btn-line">See a sample comparison</Link>
            </div>
          </div>
          <ReportAnatomy />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>01</b> The short answer</span>
              <h2 className="h2" data-reveal>Why might AI assistants mention competitors but <em>leave out my business?</em></h2>
            </div>
            <div>
              <p className="lead answer" data-reveal>Your services may be harder to verify. Compare the sources behind each answer before concluding.</p>
              <p className="lead" data-reveal style={{ marginTop: 16 }}>
                Generative engine optimization (GEO) works on four signals assistants use. Google’s own AI answers are covered by{" "}
                <Link href="/services/aeo" className="body-link">answer engine optimization</Link>.
              </p>
            </div>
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

      <section className="section sand" id="sample">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>02</b> Dated comparison</span>
              <h2 className="h2" data-reveal>What does an AI visibility <em>check show?</em></h2>
            </div>
            <p className="lead answer" data-reveal>Who is mentioned, which sources each assistant cites and whether the facts are right, on a set date.</p>
          </div>
          <div data-reveal>
            <SampleLabel>Sample format · bracketed values and rows are placeholders, not results</SampleLabel>
            <p className="ba-q">Prompt: “{sampleCheck.prompt}” · Checked: [date] · Market: [city, country] · Signed out, same prompt in each assistant</p>
            <div className="table-scroll" role="region" aria-label="Sample AI assistant comparison" tabIndex={0}>
              <table className="cmp audit-tbl">
                <thead><tr><th scope="col">Assistant</th><th scope="col">Your business</th><th scope="col">Sources cited</th><th scope="col">Accuracy</th></tr></thead>
                <tbody>{sampleCheck.rows.map(([a, m, src, acc]) => <tr key={a}><th scope="row">{a}</th><td>{m}</td><td>{src}</td><td>{acc}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="muted small">Each check is repeated on a later date with the same prompt and market, so changes can be compared.</p>
            <GuideLink slug="generative-engine-optimization" before="To run a check like this yourself, follow the " anchor="three-tool AI citation test and worksheet" />
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>03</b> Illustrative examples</span>
              <h2 className="h2" data-reveal>How might an assistant <em>describe a business?</em></h2>
            </div>
            <p className="lead answer" data-reveal>These examples are recreated from each site’s live title and description. They aren’t captures of real answers.</p>
          </div>
          <SearchShowcase set="geo" label="GEO in action" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="s-head">
            <div>
              <span className="kicker" data-reveal><b>04</b> The program</span>
              <h2 className="h2" data-reveal>What does a GEO engagement <em>involve?</em></h2>
            </div>
            <p className="lead answer" data-reveal>
              A benchmark, clearer facts and trusted mentions, tracked monthly. Run it as a project or{" "}
              <Link href="/services#hire" className="body-link">ongoing</Link>.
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
            <span className="kicker" data-reveal><b>05</b> Reporting</span>
            <h2 className="h2" data-reveal>What do you measure <em>each month?</em></h2>
            <p className="answer" data-reveal>Mentions, accuracy, cited sources and visits from AI assistants.</p>
            <p data-reveal>
              GEO works best on top of solid <Link href="/services/seo" className="body-link">SEO</Link>, because many assistants
              search the web before they answer. Your report shows both, in plain English, with next month’s priorities.
            </p>
            <div className="btn-row" data-reveal><BookButton className="btn">Book a free strategy call</BookButton></div>
          </div>
          <div className="tiles" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {tiles.map(([b, s]) => <div key={b} data-reveal><b>{b}</b><span>{s}</span></div>)}
          </div>
        </div>
      </section>

      <RelatedProject
        slug="st-revolution"
        question={<>Which project shows <em>consistent brand facts?</em></>}
        answer="ST Revolution, my agency, describes its services the same way across its site and profiles."
        why="See how the agency’s services and proof are structured for buyers and AI tools."
      />

      <Faq
        className="section paper"
        title={<>What do owners ask <em>about GEO?</em></>}
        aside={<p>Want a second opinion on how AI describes you? <Link href="/about" className="body-link">Meet Tariq</Link> and book a call.</p>}
        faqs={faqs}
      />

      <FinalCTA title={<>How do assistants describe <em>you today?</em></>} text="Book a free 30-minute call. You’ll leave with three priorities for how AI assistants find and describe your business." cta="Book a free strategy call" secondary={null} />
      <Schema data={serviceSchema({ slug: "geo", name: "Generative Engine Optimization (GEO) services", serviceType: "Generative Engine Optimization", description, faqs })} />
    </>
  );
}
