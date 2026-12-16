// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update your details across the whole site.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Tariq Riaz Dina",
  firstName: "Tariq",
  title: "International SEO, AEO & GEO Consultant",
  url: "https://tariqriazdina.com",
  description:
    "Tariq Riaz Dina helps clinics, law firms, real estate and home-service businesses rank first on Google and get recommended by ChatGPT, Perplexity, Gemini and Google AI Overviews.",

  // Your booking link (Calendly, Cal.com, TidyCal…). Leave empty to send people to /contact.
  bookingUrl: "",
  email: "hello@tariqriazdina.com",

  photo: "/images/tariq-portrait.jpg", // homepage portrait (suit)
  photoAbout: "/images/tariq-about.webp", // About page (vector portrait)

  stats: { years: "7+", industries: "8+", countries: "5+" },

  socials: [
    { label: "LinkedIn", href: "" },
    { label: "YouTube", href: "" },
    { label: "Strevolution", href: "https://strevolution.com" },
  ],

  industries: [
    "Healthcare clinics",
    "Mental health & wellness",
    "Dental practices",
    "Law firms",
    "Real estate",
    "Home improvement",
    "Kitchen & bath remodeling",
    "Landscaping",
  ],
};

export const bookingHref = site.bookingUrl || "/contact";
export const isExternalBooking = Boolean(site.bookingUrl);
