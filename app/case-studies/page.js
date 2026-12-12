import BookButton from "@/components/BookButton";
import FinalCTA from "@/components/FinalCTA";
import { caseStudies } from "@/lib/content";

export const metadata = {
  title: "SEO Case Studies & Client Results",
  description: "Real SEO results for clinics, law firms, real estate and home-service businesses in the US, UK, UAE, Canada and Australia.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudies() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Case studies</span>
          <h1 className="h-display" data-reveal>Results you can <span className="mark">take to the bank.</span></h1>
          <p className="lead" data-reveal>Leads, consultations, calls and quote requests. Not impressions. Here’s what the method has done across industries and continents.</p>
        </div>
      </section>

      <section className="panel dark section">
        <div className="wrap">
          <div className="results-grid">
            {caseStudies.map((c, i) => (
              <article key={i} className={`result ${i === 0 || i === 4 ? "hl" : ""}`} data-reveal style={{ "--d": `${(i % 3) * 0.08}s` }}>
                <div className="result-top"><span>{c.country} · {c.months} months</span></div>
                <div>
                  <div className="result-metric">{c.metric}</div>
                  <div className="result-label">{c.label}</div>
                  <div className="result-ind">{c.industry}<br /><span style={{ opacity: 0.7 }}>{c.service}</span></div>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 70 }}>
            {caseStudies.map((c, i) => (
              <div className="case-row" key={i} data-reveal>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.industry}</h3>
                <span className="meta">{c.country} · {c.months} months · {c.service}</span>
                <span className="val"><b>{c.metric}</b> {c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="inline-cta" data-reveal>
            <h3>Want results like these in your market?</h3>
            <BookButton className="btn">Hire me as your SEO strategist</BookButton>
          </div>
        </div>
      </section>
      <FinalCTA title={<>Your business could be <span className="serif">the next one.</span></>} />
    </>
  );
}
