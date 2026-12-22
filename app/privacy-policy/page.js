import Link from "next/link";
import { Crumbs, Schema } from "@/components/ServiceParts";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { site, shareImage } from "@/lib/site";

const UPDATED = "18 December 2026";
const UPDATED_ISO = "2026-12-18";

export const metadata = {
  title: { absolute: "Privacy Policy | Tariq Riaz Dina" },
  description: "How tariqriazdina.com handles your data: analytics cookies (only with your consent), contact form inquiries, Cal.com bookings and WhatsApp messages.",
  alternates: { canonical: "/privacy-policy" },
  // Legal page: kept out of search results, but links on it are still followed.
  robots: { index: false, follow: true },
  openGraph: { type: "website", images: [shareImage], title: "Privacy Policy | Tariq Riaz Dina", url: `${site.url}/privacy-policy` },
  twitter: { card: "summary_large_image", images: [shareImage], title: "Privacy Policy | Tariq Riaz Dina" },
};

const toc = [
  ["who", "Who I am"],
  ["summary", "The short version"],
  ["collect", "What I collect and why"],
  ["cookies", "Cookies and analytics"],
  ["consent", "Your cookie choices"],
  ["third-parties", "Services I use"],
  ["retention", "How long data is kept"],
  ["rights", "Your choices and rights"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact"],
];

export default function PrivacyPolicy() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy",
    url: `${site.url}/privacy-policy`,
    dateModified: UPDATED_ISO,
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  };
  return (
    <>
      <section className="page-hero legal-hero">
        <div className="wrap">
          <Crumbs name="Privacy Policy" trail={[]} />
          <span className="kicker">Last updated {UPDATED}</span>
          <h1 className="h1">Privacy Policy</h1>
          <p className="lead">This page explains what data this website collects, why, and the choices you have. Analytics only runs if you accept it, and you can use every part of the site without accepting.</p>
        </div>
      </section>

      <section className="legal">
        <div className="wrap">
          <div className="legal-body">
            <nav className="legal-toc" aria-label="On this page">
              <ol>{toc.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
            </nav>

            <h2 id="who">Who I am</h2>
            <p>This website, <a href={site.url}>tariqriazdina.com</a>, is the portfolio of {site.name}, an independent SEO, AEO and GEO consultant. I am responsible for the personal data collected through this website. You can reach me at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

            <h2 id="summary">The short version</h2>
            <ul>
              <li>Analytics (Google Analytics 4) runs only after you click <b>Accept</b>. Until then, no Google Analytics code loads and no analytics cookies are set.</li>
              <li>I don’t use advertising or remarketing cookies, and I don’t sell your data.</li>
              <li>If you send an inquiry, book a call or message me on WhatsApp, I receive the details you choose to share so I can reply.</li>
            </ul>

            <h2 id="collect">What I collect and why</h2>
            <h3>Inquiries through the contact form</h3>
            <p>The form on the <Link href="/contact">contact page</Link> asks for your name and email address, and optionally your phone or WhatsApp number, website, markets, the service you need and a message. When you submit it, the details are sent to my email inbox through <a href="https://formsubmit.co" target="_blank" rel="noopener noreferrer">FormSubmit</a>, a form-to-email service. I use them only to reply to your inquiry and, if we work together, to manage that work.</p>
            <h3>Booking a call</h3>
            <p>Calls are booked through <a href="https://cal.com" target="_blank" rel="noopener noreferrer">Cal.com</a>. The contact page shows Cal.com’s booking calendar, and booking buttons elsewhere open Cal.com in a new tab. The details you enter when booking (such as your name, email and chosen time) are handled by Cal.com and shared with me so I can hold the call.</p>
            <h3>WhatsApp and email</h3>
            <p>WhatsApp links on this site open WhatsApp, a service run by Meta, with a suggested first message. Nothing is sent until you choose to send it. This site does not load any WhatsApp code. If you email or message me, I receive your message and contact details and use them to reply.</p>
            <h3>Analytics (only with your consent)</h3>
            <p>If you accept analytics cookies, Google Analytics 4 measures how the site is used: pages viewed, how far you scroll, clicks on links to other websites, file downloads and interactions with forms (not what you type in them), along with general information such as device type, browser and approximate location. I also count a few actions that show whether the site is useful: clicks on “book a call”, WhatsApp and email links, the first click into the booking calendar, a booking confirmed through the calendar on the contact page, a sent contact form (only the service you picked, never what you typed), and views of service and case study pages. These events never include your name, email address, phone number or message. I use this to see which pages help visitors and to improve the site. Advertising features stay switched off.</p>
            <h3>Hosting</h3>
            <p>The site is hosted on <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">Vercel</a>. Like any web host, Vercel processes technical data such as your IP address and browser details to deliver pages and keep the service secure. Fonts are served from this website’s own domain, not loaded from Google Fonts.</p>

            <h2 id="cookies">Cookies and analytics</h2>
            <p>This website sets no cookies of its own, and no analytics cookies are set until you accept. Your cookie choice itself is saved in your browser’s local storage (not a cookie). The table below lists what can be stored.</p>
            <div className="table-scroll" role="region" aria-label="Cookies and storage" tabIndex={0}>
              <table>
                <thead><tr><th scope="col">Name</th><th scope="col">Set by</th><th scope="col">Purpose</th><th scope="col">Duration</th></tr></thead>
                <tbody>
                  <tr><td><code>trd-consent</code> (local storage)</td><td>This website</td><td>Remembers whether you accepted or rejected analytics</td><td>6 months, then you are asked again</td></tr>
                  <tr><td><code>_ga</code></td><td>Google Analytics (only after you accept)</td><td>Distinguishes visitors</td><td>Up to 2 years</td></tr>
                  <tr><td><code>_ga_MXRL246R4Z</code></td><td>Google Analytics (only after you accept)</td><td>Keeps track of the current visit</td><td>Up to 2 years</td></tr>
                  <tr><td><code>__cf_bm</code></td><td>Cloudflare, for Cal.com (contact page calendar)</td><td>Protects Cal.com against automated traffic</td><td>Short-lived (Cloudflare documents 30 minutes)</td></tr>
                </tbody>
              </table>
            </div>
            <p>Analytics is loaded through Google Tag Manager, which is itself only loaded after you accept. Google’s own cookie and data practices are described in <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites that use its services</a>.</p>
            <p>The booking calendar on the contact page is delivered from Cal.com’s own website (app.cal.com) and loads whether or not you accept analytics, because it is how calls are booked. When I checked it, it set one cookie, <code>__cf_bm</code>, on cal.com. This is a short-lived security cookie from Cloudflare, Cal.com’s network provider, used to filter out automated traffic. See <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">Cal.com’s privacy policy</a>.</p>

            <h2 id="consent">Your cookie choices</h2>
            <p>The first time you visit, a small card asks whether you accept analytics cookies. You can ignore it and keep browsing: everything on the site works either way, and analytics stays off unless you accept.</p>
            <ul>
              <li><b>Accept</b> turns on Google Analytics. Advertising-related consent stays denied.</li>
              <li><b>Reject</b> keeps analytics off. Your choice is remembered for six months.</li>
              <li>You can change your mind at any time with <CookieSettingsButton className="inline-settings" /> (also in the footer of every page). If you withdraw consent, analytics stops and its cookies are removed from your browser where technically possible.</li>
            </ul>
            <p>The site uses Google Consent Mode in its basic form: Google’s tags are not loaded at all unless you accept, so nothing is sent to Google before that.</p>

            <h2 id="third-parties">Services I use</h2>
            <ul>
              <li><b>Google Analytics 4 and Google Tag Manager</b> (Google): website analytics, only with consent. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
              <li><b>Cal.com</b>: booking calls. <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">Cal.com Privacy Policy</a></li>
              <li><b>FormSubmit</b>: delivering contact form inquiries to my email.</li>
              <li><b>WhatsApp</b> (Meta): messages you choose to send me. <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">WhatsApp Privacy Policy</a></li>
              <li><b>Gmail</b> (Google): receiving and replying to email.</li>
              <li><b>Vercel</b>: website hosting. <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Vercel Privacy Notice</a></li>
            </ul>
            <p>These providers may process data in countries other than yours.</p>

            <h2 id="retention">How long data is kept</h2>
            <p>Inquiries and messages are kept for as long as needed to reply and, if we work together, to manage that work. You can ask me to delete them at any time. Analytics data is kept according to the retention setting in Google Analytics. Your cookie choice is kept for six months.</p>

            <h2 id="rights">Your choices and rights</h2>
            <p>Depending on where you live, you may have the right to ask for a copy of the personal data I hold about you, to have it corrected or deleted, or to object to how it is used. To make a request, email <a href={`mailto:${site.email}`}>{site.email}</a>. You can also block or delete cookies in your browser settings at any time.</p>

            <h2 id="changes">Changes to this policy</h2>
            <p>If the way this site collects data changes in a meaningful way, I will update this page and ask for your cookie choice again. The date at the top shows when it was last updated.</p>

            <h2 id="contact">Contact</h2>
            <p>Questions about this policy or your data: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </div>
        </div>
      </section>
      <Schema data={schema} />
    </>
  );
}
