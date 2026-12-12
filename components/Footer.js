import Link from "next/link";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import Monogram from "./Monogram";

export default function Footer() {
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo"><Monogram color="#f8f5ef" /> <span className="logo-text">{site.name}</span></div>
            <p style={{ fontSize: 14.5, maxWidth: "32ch" }}>
              International SEO, AEO and GEO consultant. Making businesses the answer on Google and in AI search.
            </p>
            {site.email && <p style={{ marginTop: 14 }}><a href={`mailto:${site.email}`} className="link-u" style={{ color: "var(--paper)" }}>{site.email}</a></p>}
          </div>
          <div>
            <h4>Services</h4>
            <ul>{services.slice(0, 4).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>More</h4>
            <ul>{services.slice(4).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/about">About me</Link></li>
              <li><Link href="/case-studies">Case studies</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name} · {site.title}</span>
          <span>Built for humans, Google and AI.</span>
        </div>
      </div>
    </footer>
  );
}
