import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getVisiblePosts } from "@/lib/blog";
import Reveal from "@/components/Reveal";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CookieConsent from "@/components/CookieConsent";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import { site } from "@/lib/site";

const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
// Mono is used only for small labels; not preloaded, so it does not compete with
// the CSS and the body font on first load.
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono", display: "swap", preload: false });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", siteName: site.name, title: `${site.name} | ${site.title}`, description: site.description, url: site.url },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.title}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#ffffff" };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.title,
  description: site.description,
  image: `${site.url}${site.photo}`,
  knowsAbout: ["Search Engine Optimization", "International SEO", "Answer Engine Optimization", "Generative Engine Optimization", "Local SEO", "Technical SEO"],
  email: `mailto:${site.email}`,
  telephone: site.phone,
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: site.phone, url: site.bookingUrl },
  sameAs: site.socials.map((s) => s.href).filter(Boolean),
};

export default function RootLayout({ children }) {
  const hasBlog = getVisiblePosts().length > 0;
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        {/* Marks JS as available before first paint: no-JS visitors get fully static, readable content.
            If the page's scripts fail to start, the class is removed after 4s so hidden content shows. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__trdReveal)document.documentElement.classList.remove('js')},4000)" }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <Header showBlog={hasBlog} />
        <main id="main">{children}</main>
        <Footer showBlog={hasBlog} />
        <WhatsAppFloat />
        <Reveal />
        {/* Analytics loads only after consent, only on Vercel production builds and only on the live domain. */}
        <CookieConsent analytics={process.env.VERCEL_ENV === "production"} />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
