// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update your details across the whole site.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Tariq Riaz Dina",
  firstName: "Tariq",
  title: "SEO, Local SEO, AEO & GEO Consultant",
  url: "https://tariqriazdina.com",
  description:
    "Tariq Riaz Dina is an SEO, Local SEO, AEO & GEO consultant helping service businesses win more calls and inquiries from Google Search, Maps and AI search.",

  // Booking link (Cal.com). Every "Book" button on the site uses it.
  bookingUrl: "https://cal.com/tariqriazdina/30min",
  calLink: "tariqriazdina/30min", // used by the calendar embed on /contact
  email: "tariqriazdina@gmail.com",
  phone: "+923142478285", // used in structured data
  phoneDisplay: "+92 314 2478285",
  // Every visible phone number opens a WhatsApp chat with this greeting.
  whatsappText: "Hi Tariq, I found your website and I'd like to talk about growing my business on Google and AI search.",

  photo: "/images/tariq-portrait.jpg", // homepage portrait (suit)
  photoAbout: "/images/tariq-about.webp", // About page (vector portrait)

  stats: { years: "7+", industries: "8+", countries: "5+" },

  // Footer links. `profile: true` marks Tariq's own profiles: they are listed as
  // "Find me on" links and as sameAs in the structured data. Empty hrefs are hidden.
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tariqriazdina/", profile: true },
    { label: "Facebook", href: "https://www.facebook.com/tariqriazdina/", profile: true },
    { label: "Instagram", href: "https://www.instagram.com/tariqriazdina/", profile: true },
    // A Google share link (redirects to a Google Search page), so it is shown but not used as sameAs.
    { label: "Google", href: "https://share.google/IMLMQdzSBYnco3NmL", profile: true, sameAs: false },
    { label: "YouTube", href: "" },
    { label: "ST Revolution", href: "https://strevolution.com" },
  ],

  industries: [
    "Healthcare clinics",
    "Health & wellness",
    "Mental health",
    "Dental practices",
    "Law firms",
    "Real estate",
    "Home improvement",
    "Kitchen & bath remodeling",
    "Landscaping",
    "Construction",
    "Agencies & B2B services",
  ],
};

// Homepage industry cards.
export const industryCards = [
  { name: "Healthcare clinics", icon: "clinic", line: "Patients searching for care, specialists and appointments nearby." },
  { name: "Health & wellness", icon: "wellness", line: "Therapy, coaching, hypnotherapy and wellbeing brands, online and local." },
  { name: "Dental practices", icon: "dental", line: "New-patient searches for treatments in your area." },
  { name: "Law firms", icon: "law", line: "High-value cases in competitive, high-trust markets." },
  { name: "Real estate", icon: "home", line: "Buyers, sellers and investors searching by area." },
  { name: "Construction & remodeling", icon: "build", line: "Homeowners planning kitchens, additions and custom builds." },
  { name: "Home services & trades", icon: "trades", line: "Local jobs where the first call usually wins the work." },
];

export const whatsappHref = `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(site.whatsappText)}`;

// Tariq's own profiles, for "Find me on" links and structured data.
export const profiles = site.socials.filter((s) => s.profile && s.href);
export const sameAs = profiles.filter((s) => s.sameAs !== false).map((s) => s.href);

export const bookingHref = site.bookingUrl || "/contact";
export const isExternalBooking = Boolean(site.bookingUrl);

// Social share image (app/opengraph-image.jpg). Pages that set their own
// openGraph/twitter metadata must list it, or their link previews lose it.
export const shareImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Tariq Riaz Dina, SEO, Local SEO, AEO & GEO Consultant" };
