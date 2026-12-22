"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";

// Sends each inquiry to site.email through FormSubmit (formsubmit.co).
// The first submission triggers a one-time "Activate form" email to that
// address; once activated, every inquiry arrives as an email.
// FormSubmit answers {"success":"true", ...} (string or boolean) when it has
// accepted the inquiry. Anything else (an error status, an empty or malformed
// body, success "false", or no success field at all) counts as not sent.
export function isConfirmed(ok, j) {
  if (!ok || !j || typeof j !== "object") return false;
  return j.success === true || j.success === "true";
}

// FormSubmit sits behind Cloudflare, which gives up on a slow FormSubmit server
// after 100 s and answers 524. Waiting a little longer than that means the
// visitor gets FormSubmit's own answer (or Cloudflare's 524) instead of our abort.
const TIMEOUT_MS = 110000;
const SLOW_MS = 15000;

export default function ContactForm() {
  const [state, setState] = useState({ status: "idle", error: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (d._honey) return; // spam bots fill hidden fields
    setState({ status: "sending", error: "" });
    const fields = [
      ["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Website", d.website],
      ["Markets", d.markets], ["Needs help with", d.service], ["Message", d.message],
    ].filter(([, v]) => v && String(v).trim());
    const failMsg = `Sorry, your message didn’t send. Your details are still in the form. Please try again, email ${site.email} or book a call instead.`;
    // A timeout or a gateway error (502 to 504, Cloudflare 524) means FormSubmit may
    // still deliver the message, so the visitor is told not to resend straight away.
    const unsureMsg = `Sorry, we couldn’t confirm that your message was sent. It may still arrive, so please wait a few minutes before trying again. Your details are still in the form. You can also email ${site.email} or book a call instead.`;
    // Abort a hung request so the visitor is never left on "Sending…".
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), TIMEOUT_MS) : null;
    const slowTimer = setTimeout(() => setState((s) => (s.status === "sending" ? { ...s, slow: true } : s)), SLOW_MS);
    let confirmed = false;
    let unsure = false;
    try {
      // FormSubmit only accepts submissions sent from the visitor's browser.
      const r = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(fields),
          _subject: `New inquiry from ${d.name}${d.service && d.service !== "Not sure yet" ? ` · ${d.service}` : ""}`,
          _replyto: d.email,
          _template: "table",
          _captcha: "false",
        }),
        signal: ctrl ? ctrl.signal : undefined,
      });
      // Read the body as text first: an empty or malformed body is a failure,
      // never a silent success.
      const text = await r.text();
      let j = null;
      try { j = text ? JSON.parse(text) : null; } catch { j = null; }
      confirmed = isConfirmed(r.ok, j);
      unsure = !confirmed && [502, 503, 504, 524].includes(r.status);
    } catch (err) {
      confirmed = false;
      unsure = err && err.name === "AbortError";
    } finally {
      if (timer) clearTimeout(timer);
      clearTimeout(slowTimer);
    }
    if (!confirmed) {
      // The form stays mounted and is not reset, so everything typed is kept.
      setState({ status: "error", error: unsure ? unsureMsg : failMsg });
      return;
    }
    form.reset();
    setState({ status: "sent", error: "" });
    // Only the chosen service category is sent: nothing the visitor typed.
    track("contact_form_submit", { service_interest: d.service || "Not sure yet" });
  }

  if (state.status === "sent") {
    return (
      <div className="form-done" role="status">
        <b>Thanks, your inquiry is in.</b>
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
        <label>Leave this empty<input name="_honey" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {state.status === "error" && <p className="form-err" role="alert">{state.error}</p>}
      {state.status === "sending" && state.slow && <p className="form-note" role="status">Still sending. The form service can be slow at times, so please keep this page open.</p>}
      <button className="btn" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : <>Send my inquiry <span className="arr" aria-hidden>→</span></>}
      </button>
      <p className="form-note">Goes straight to my inbox. No newsletters, no sharing.</p>
    </form>
  );
}
