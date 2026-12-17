"use client";
import { useState } from "react";
import { site } from "@/lib/site";

// Posts to /api/contact, which emails the enquiry to site.email.
export default function ContactForm() {
  const [state, setState] = useState({ status: "idle", error: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: "sending", error: "" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Something went wrong.");
      form.reset();
      setState({ status: "sent", error: "" });
    } catch (err) {
      setState({ status: "error", error: err.message || `Please email ${site.email} instead.` });
    }
  }

  if (state.status === "sent") {
    return (
      <div className="form-done" role="status">
        <b>Thanks, your enquiry is in.</b>
        <p>I read every message myself and will reply by email. Prefer to talk sooner? <a href={site.bookingUrl} className="link-u" target="_blank" rel="noopener noreferrer">Pick a time for a call</a>.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="row2">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="row2">
        <label>Website<input name="website" placeholder="https://" inputMode="url" /></label>
        <label>Phone or WhatsApp <span className="opt">(optional)</span><input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <div className="row2">
        <label>Markets you sell in<input name="markets" placeholder="e.g. US, UK, UAE" /></label>
        <label>What do you need help with?
          <select name="service" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            <option>SEO</option>
            <option>AEO (AI Overviews & snippets)</option>
            <option>GEO (ChatGPT, Perplexity, Gemini)</option>
            <option>Local SEO & Google Business Profile</option>
            <option>International SEO</option>
            <option>Technical SEO & AI visibility audit</option>
            <option>SEO consulting & strategy</option>
            <option>Fractional SEO strategist</option>
          </select>
        </label>
      </div>
      <label>Tell me about your goals<textarea name="message" placeholder="Where are you now, and where do you want search to take you?" /></label>
      <div className="hp" aria-hidden="true">
        <label>Leave this empty<input name="company_url" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {state.status === "error" && <p className="form-err" role="alert">{state.error}</p>}
      <button className="btn" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : <>Send my enquiry <span className="arr" aria-hidden>→</span></>}
      </button>
      <p className="form-note">Goes straight to my inbox. No newsletters, no sharing.</p>
    </form>
  );
}
