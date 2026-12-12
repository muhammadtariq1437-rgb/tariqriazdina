import BookButton from "@/components/BookButton";
import ContactForm from "@/components/ContactForm";
import { site, isExternalBooking } from "@/lib/site";

export const metadata = {
  title: "Book a Free SEO Consultation",
  description: "Book a free 30-minute SEO consultation with Tariq Riaz Dina. Leave with three clear priorities for Google and AI search.",
  alternates: { canonical: "/contact" },
};

const expect = [
  "A quick look at your site, competitors and markets",
  "Where you’re losing buyers on Google and in AI search",
  "Three clear priorities you can act on, whether we work together or not",
];

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Contact</span>
          <h1 className="h-display" data-reveal>Let’s make you <span className="mark">the answer.</span></h1>
          <p className="lead" data-reveal>Book a free 30-minute consultation, or send a message. I reply personally, usually within one business day.</p>
        </div>
      </section>
      <section className="section-sm" style={{ paddingTop: 0, paddingBottom: 120 }}>
        <div className="wrap two-col">
          <div className="box dark" style={{ background: "var(--forest)", borderColor: "var(--forest)" }} data-reveal>
            <span className="eyebrow">Free consultation · 30 min</span>
            <h2 className="h-2" style={{ margin: "18px 0 24px" }}>Book a call <span className="serif" style={{ color: "var(--lime)" }}>in two clicks.</span></h2>
            <ul className="check-list" style={{ marginBottom: 34 }}>{expect.map((e) => <li key={e} style={{ color: "rgba(244,242,236,.85)" }}>{e}</li>)}</ul>
            {isExternalBooking ? (
              <BookButton className="btn btn-lime">Pick a time</BookButton>
            ) : (
              <a href={`mailto:${site.email}?subject=Free%20SEO%20consultation`} className="btn btn-lime">Request a call time <span className="arr">↗</span></a>
            )}
            <p style={{ marginTop: 26, fontSize: 14, color: "var(--muted-dark)" }}>
              Prefer email? <a className="link-u" style={{ color: "var(--paper)" }} href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div className="box" data-reveal style={{ "--d": ".08s" }}>
            <span className="eyebrow">Send a message</span>
            <h2 className="h-3" style={{ margin: "16px 0 24px" }}>Tell me about your business</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
