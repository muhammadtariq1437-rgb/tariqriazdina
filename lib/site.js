// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update your details across the whole site.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Tariq Riaz Dina",
  firstName: "Tariq",
  title: "International SEO, AEO & GEO Consultant",
  url: "https://tariqriazdina.com",
  description:
    "Tariq Riaz Dina is an international SEO strategist who makes businesses the answer on Google and in AI search: ChatGPT, Perplexity, Gemini and Google AI Overviews.",

  // Your booking link (Calendly, Cal.com, TidyCal…). Leave empty to send people to /contact.
  bookingUrl: "",
  // Public contact email shown on the site.
  email: "hello@tariqriazdina.com",
  // Photos: put them in /public/images and set the paths, e.g. "/images/tariq-suit.jpg".
  photo: "/images/tariq-hero.jpg",      // homepage hero portrait
  photoAbout: "/images/tariq-about.webp", // About page portrait (falls back to the hero photo)
  photoStory: "/images/tariq-story.jpg", // large photo in the homepage story section

  stats: {
    years: "7+",
    industries: "8+",
    countries: "5+", // update with your real number
  },

  socials: [
    { label: "LinkedIn", href: "" },
    { label: "YouTube", href: "" },
    { label: "Strevolution", href: "https://strevolution.com" },
  ],

  industries: [
    "Healthcare",
    "Mental health & wellness",
    "Law firms",
    "Real estate",
    "Home improvement",
    "Kitchen & bath remodeling",
    "Landscaping",
    "Dental clinics",
  ],
};

export const bookingHref = site.bookingUrl || "/contact";
export const isExternalBooking = Boolean(site.bookingUrl);
