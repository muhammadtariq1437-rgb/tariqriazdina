import Link from "next/link";
import { site, whatsappHref, profiles } from "@/lib/site";
import { services } from "@/lib/services";
import Logo from "./Logo";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer({ showBlog = false }) {
  const socials = site.socials.filter((s) => s.href && !s.profile);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo"><Logo variant="white" height={28} lazy /></div>
            <p style={{ maxWidth: "34ch" }}>SEO, Local SEO, AEO and GEO consultant helping service businesses win more calls and inquiries from Google Search, Maps and AI search.</p>
            <ul className="foot-contact">
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${site.phoneDisplay} (opens WhatsApp)`}>WhatsApp {site.phoneDisplay}</a></li>
              <li><a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Book a free 30-minute call<span className="sr-only"> (opens in a new tab)</span></a></li>
            </ul>
            {profiles.length > 0 && (
              <ul className="foot-social" aria-label="Find me on">
                {profiles.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></li>)}
              </ul>
            )}
          </div>
          <div>
            <h2 className="foot-h">Get found</h2>
            <ul>{services.filter((s) => s.pillar === "rank").map((s) => <li key={s.slug}><Link href={s.page || `/services#${s.slug}`}>{s.name.replace(" & Google Business Profile", "")}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="foot-h">AI search & strategy</h2>
            <ul>{services.filter((s) => s.pillar !== "rank").map((s) => <li key={s.slug}><Link href={s.page || `/services#${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="foot-h">Explore</h2>
            <ul>
              <li><Link href="/services">Ways to work together</Link></li>
              <li><Link href="/services/seo">SEO services</Link></li>
              <li><Link href="/results">Selected Work</Link></li>
              <li><Link href="/about">About Tariq</Link></li>
              {showBlog && <li><Link href="/blog">Blog</Link></li>}
              <li><Link href="/contact">Contact</Link></li>
              {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="foot-legal"><Link href="/privacy-policy">Privacy Policy</Link><a href="/robots.txt">robots.txt</a><a href="/llms.txt">llms.txt</a><CookieSettingsButton /></span>
          <span>{site.title}</span>
        </div>
      </div>
    </footer>
  );
}
