import BookButton from "@/components/BookButton";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact & Book a Strategy Call",
  description: "Book a free 30-minute strategy call with Tariq Riaz Dina, or send an enquiry about SEO, AEO, GEO, local or international SEO.",
  alternates: { canonical: "/contact" },
};

const steps = [
  { t: "You reach out", b: "Book a call or send the form. Every message is read and answered by me personally." },
  { t: "We talk strategy", b: "Thirty minutes on your business, your buyers and where you stand on Google and in AI." },
  { t: "You get a plan", b: "Three clear priorities to act on, and a proposal if we decide to work together." },
];

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker" data-reveal>Contact</span>
          <h1 className="h1" data-reveal>Let’s make you <em>the answer.</em></h1>
          <p className="lead" data-reveal>Tell me where you want to grow. I’ll show you how search and AI can get you there.</p>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <div className="book-card" data-reveal>
            <span className="kicker">Free strategy call</span>
            <h2 className="h3">30 minutes. Three clear priorities.</h2>
            <p>The fastest way to see what’s possible for your business on Google, in Maps and in AI answers.</p>
            <ul>
              <li><span>01</span>Where you rank and get recommended today</li>
              <li><span>02</span>The searches worth winning in your market</li>
              <li><span>03</span>Your three highest-impact next steps</li>
            </ul>
            <BookButton className="btn">Book my strategy call</BookButton>
            {site.email && <p className="mail">Prefer email? <a href={`mailto:${site.email}`} className="link-u">{site.email}</a></p>}
          </div>
          <div className="form-card" data-reveal style={{ "--d": "120ms" }} id="enquiry">
            <h2 className="h3">Send an enquiry</h2>
            <p>A few details help me prepare a more useful first conversation.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap">
          <span className="kicker" data-reveal>What happens next</span>
          <div className="next-steps">
            {steps.map((s, k) => (
              <div key={s.t} data-reveal style={{ "--d": `${k * 100}ms` }}>
                <span>0{k + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
