"use client";
import { site } from "@/lib/site";

// Opens the visitor's email app with the details filled in.
export default function ContactForm() {
  function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = `Name: ${d.name}\nEmail: ${d.email}\nWebsite: ${d.website}\nHelp with: ${d.service}\nMarkets: ${d.markets}\n\n${d.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`SEO enquiry from ${d.name}`)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="row2">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="row2">
        <label>Website<input name="website" placeholder="https://" /></label>
        <label>Markets you sell in<input name="markets" placeholder="e.g. US, UK, UAE" /></label>
      </div>
      <label>What do you need help with?
        <select name="service" defaultValue="Not sure yet">
          <option>Not sure yet</option>
          <option>Fractional SEO strategist</option>
          <option>SEO consulting & strategy</option>
          <option>Technical SEO & AI visibility audit</option>
          <option>Local SEO & Google Business Profile</option>
          <option>International SEO</option>
          <option>AEO (AI Overviews & snippets)</option>
          <option>GEO (ChatGPT, Perplexity, Gemini)</option>
        </select>
      </label>
      <label>Tell me about your goals<textarea name="message" placeholder="Where are you now, and where do you want search to take you?" /></label>
      <button className="btn" type="submit">Send my enquiry <span className="arr" aria-hidden>→</span></button>
    </form>
  );
}
