import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";
import { services } from "@/lib/services";
import BookButton from "./BookButton";
import Logo from "./Logo";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer() {
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <h2 className="h2">Ready to be <em>the answer</em> in your market?</h2>
          <BookButton className="btn btn-light">Book a free 30-minute call</BookButton>
        </div>
        <div className="footer-grid">
          <div>
            <div className="logo"><Logo variant="white" height={28} /></div>
            <p style={{ maxWidth: "34ch" }}>SEO, Local SEO, AEO and GEO consultant helping service businesses win more calls and inquiries from Google Search, Maps and AI search.</p>
            <ul className="foot-contact">
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${site.phoneDisplay} (opens WhatsApp)`}>WhatsApp {site.phoneDisplay}</a></li>
              <li><a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Book a free 30-minute call<span className="sr-only"> (opens in a new tab)</span></a></li>
            </ul>
          </div>
          <div>
            <h4>Get found</h4>
            <ul>{services.filter((s) => s.pillar === "rank").map((s) => <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.name.replace(" & Google Business Profile", "")}</Link></li>)}</ul>
          </div>
          <div>
            <h4>AI search & strategy</h4>
            <ul>{services.filter((s) => s.pillar !== "rank").map((s) => <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/services/seo">SEO services</Link></li>
              <li><Link href="/services/aeo">AEO services</Link></li>
              <li><Link href="/services/geo">GEO services</Link></li>
              <li><Link href="/results">Client results</Link></li>
              <li><Link href="/about">About Tariq</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="foot-legal"><Link href="/privacy-policy">Privacy Policy</Link><CookieSettingsButton /></span>
          <span>{site.title}</span>
        </div>
      </div>
    </footer>
  );
}
