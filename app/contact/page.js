import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import CalEmbed from "@/components/CalEmbed";
import { Crumbs, Schema } from "@/components/ServiceParts";
import { site, whatsappHref, shareImage, profiles, sameAs } from "@/lib/site";

export const metadata = {
  title: { absolute: "Contact Tariq Riaz Dina | Book a Free SEO Strategy Call" },
  description: "Book a free 30-minute SEO, AEO and GEO strategy call with Tariq Riaz Dina, or email, message on WhatsApp or send an inquiry. Choose a time on the calendar.",
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", images: [shareImage], title: "Book a free SEO strategy call with Tariq Riaz Dina", url: `${site.url}/contact` },
  twitter: { card: "summary_large_image", images: [shareImage], title: "Book a free SEO strategy call with Tariq Riaz Dina" },
};

const channels = [
  { k: "Book a call", v: "30 minutes, free", href: site.bookingUrl, ext: true, icon: "cal" },
  { k: "Email", v: site.email, href: `mailto:${site.email}`, icon: "mail" },
  { k: "WhatsApp", v: site.phoneDisplay, href: whatsappHref, ext: true, icon: "whatsapp" },
];

const Icon = ({ name }) => {
  const p = {
    cal: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
    whatsapp: <><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9A5 5 0 0 1 11 11l.9-1-1-2z" /></>,
  }[name];
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>;
};

const agenda = [
  ["Where you stand", "How Google, Maps and AI assistants show your business today, next to the competitors you lose work to."],
  ["Searches worth winning", "The questions and keywords your buyers use before they pick a provider in your market."],
  ["Your first three moves", "The highest-impact fixes and pages, in order. Yours to keep, whether we work together or not."],
];

const next = [
  ["You book or write", "Choose a time on the calendar, or send the form. Either way it comes straight to me."],
  ["I do my homework", "Before we talk I look at your site, your rankings and how AI assistants describe you."],
  ["We talk for 30 minutes", "Straight answers on what’s working, what isn’t and what to do first."],
  ["You get a clear proposal", "Only if it’s a fit: a fixed scope, timeline and price, in writing."],
];

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Tariq Riaz Dina",
  url: `${site.url}/contact`,
  mainEntity: {
    "@type": "Person",
    name: site.name,
    email: site.email,
    telephone: site.phone,
    url: site.url,
    sameAs,
  },
};

export default function Contact() {
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap contact-hero">
          <div>
            <Crumbs name="Contact" trail={[]} />
            <span className="kicker">Contact</span>
            <h1 className="h1">Book your free <em>SEO strategy call.</em></h1>
            <p className="lead">
              Thirty minutes on your business, your buyers and where you stand on Google and in AI answers. You leave with three
              clear priorities, even if we never work together.
            </p>
            <div className="btn-row">
              <a href="#book" className="btn">Choose a time</a>
            </div>
          </div>
          <ul className="channels" aria-label="Ways to reach me">
            {channels.map((c) => (
              <li key={c.k}>
                <a href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="ch-ic"><Icon name={c.icon} /></span>
                  <span><small>{c.k}</small><b>{c.v}</b></span>
                  <span className="arr" aria-hidden="true">→</span>
                  {c.ext && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-sm" id="book">
        <div className="wrap book-grid">
          <div className="book-side">
            <span className="kicker">Free 30-minute call</span>
            <h2 className="h2">What will I take away from <em>a free 30-minute call?</em></h2>
            <p className="answer">Three priorities for improving how customers find and contact you.</p>
            <ol className="agenda">
              {agenda.map(([t, b], k) => <li key={t}><span>0{k + 1}</span><div><b>{t}</b><p>{b}</p></div></li>)}
            </ol>
            <p className="bring"><b>What to bring:</b> your website, the services and areas that matter most, and Search Console or GA4 access if you have it.</p>
            <p className="muted">Times show in your own time zone, and you get a calendar invite straight away. Need a different slot? Email <a href={`mailto:${site.email}`} className="link-u">{site.email}</a>.</p>
          </div>
          <div className="cal-col">
            <h2 className="h3 cal-head" id="choose-time">Choose a time</h2>
            <CalEmbed />
            <p className="cal-alt">
              Prefer to write? <a href={`mailto:${site.email}`} className="link-u">Email me</a> or{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="link-u">message me on WhatsApp<span className="sr-only"> (opens WhatsApp)</span></a>.
              {profiles.length > 0 && <> You can also find me on {profiles.map((s, i) => <span key={s.label}>{i === 0 ? "" : i === profiles.length - 1 ? " and " : ", "}<a href={s.href} target="_blank" rel="noopener noreferrer" className="link-u">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></span>)}.</>}
              {" "}Calendar not loading? <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="link-u">Open it on Cal.com<span className="sr-only"> (opens in a new tab)</span></a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section sand" id="enquiry">
        <div className="wrap enquiry-grid">
          <div className="form-card">
            <h2 className="h3">Rather write first?</h2>
            <p>Share a few details and I’ll reply by email. The more you tell me, the more useful my answer.</p>
            <ContactForm />
          </div>
          <div>
            <span className="kicker">What happens next</span>
            <ol className="next-vtl">
              {next.map(([t, b]) => <li key={t}><b>{t}</b><p>{b}</p></li>)}
            </ol>
            <p className="muted">Want to see the kind of businesses I work with first? <Link href="/results" className="link-u">Browse my selected work</Link>.</p>
          </div>
        </div>
      </section>
      <Schema data={schema} />
    </>
  );
}
