// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update your details across the whole site.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Tariq Riaz Dina",
  firstName: "Tariq",
  title: "International SEO, AEO & GEO Consultant",
  url: "https://tariqriazdina.com",
  description:
    "Tariq Riaz Dina helps clinics, health and wellness brands, law firms, real estate, construction and home-service businesses rank first on Google and get recommended by ChatGPT, Perplexity, Gemini and Google AI Overviews.",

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

  socials: [
    { label: "LinkedIn", href: "" },
    { label: "YouTube", href: "" },
    { label: "Strevolution", href: "https://strevolution.com" },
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

export const bookingHref = site.bookingUrl || "/contact";
export const isExternalBooking = Boolean(site.bookingUrl);
