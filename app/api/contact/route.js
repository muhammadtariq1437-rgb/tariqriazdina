import { site } from "@/lib/site";

// Contact form → email notification to site.email.
//
// Delivery, in order of preference:
// 1. Resend (set RESEND_API_KEY, and optionally CONTACT_FROM, in Vercel).
// 2. FormSubmit (no account needed). The very first enquiry triggers a one-time
//    "Activate form" email to site.email; click it once and every later
//    enquiry arrives normally. Set FORMSUBMIT_ID to the random alias FormSubmit
//    gives you after activation to keep the address out of the request.

const MAX = { name: 120, email: 200, website: 300, markets: 200, service: 120, message: 5000, phone: 40 };
const clean = (v, n) => String(v ?? "").replace(/\r/g, "").trim().slice(0, n);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (body.company_url) return Response.json({ ok: true });

  const d = Object.fromEntries(Object.entries(MAX).map(([k, n]) => [k, clean(body[k], n)]));
  if (!d.name || !isEmail(d.email)) {
    return Response.json({ ok: false, error: "Please add your name and a valid email address." }, { status: 400 });
  }

  const subject = `New enquiry from ${d.name}${d.service && d.service !== "Not sure yet" ? ` · ${d.service}` : ""}`;
  const rows = [
    ["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Website", d.website],
    ["Markets", d.markets], ["Needs help with", d.service], ["Message", d.message],
  ].filter(([, v]) => v);

  try {
    if (process.env.RESEND_API_KEY) {
      const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM || "Website enquiries <onboarding@resend.dev>",
          to: [site.email],
          reply_to: d.email,
          subject,
          text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
          html: `<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`,
        }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}`);
    } else {
      const target = process.env.FORMSUBMIT_ID || site.email;
      const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: site.url,
          Referer: `${site.url}/contact`,
        },
        body: JSON.stringify({
          ...Object.fromEntries(rows),
          _subject: subject,
          _replyto: d.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) === "false") throw new Error(`FormSubmit ${r.status} ${j.message || ""}`);
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("contact form delivery failed:", err);
    return Response.json(
      { ok: false, error: `Sorry, your message didn’t send. Please email ${site.email} or book a call instead.` },
      { status: 502 },
    );
  }
}
