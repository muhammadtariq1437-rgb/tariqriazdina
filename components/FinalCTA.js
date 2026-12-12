import BookButton from "./BookButton";
import { site } from "@/lib/site";

export default function FinalCTA({
  title = <>Let’s make you <span className="serif">the answer.</span></>,
  text = "Book a free 30-minute SEO consultation. You’ll leave with three clear priorities for Google and AI search that are yours to keep.",
  primary = "Book a free SEO consultation",
  secondary = { label: "Request an SEO audit", href: "/services/seo-audit" },
}) {
  return (
    <section className="final dark">
      <div className="wrap">
        <span className="eyebrow" data-reveal>Limited spots each month</span>
        <h2 style={{ marginTop: 22 }} data-reveal>{title}</h2>
        <p className="lead" data-reveal>{text}</p>
        <div className="btn-row" data-reveal>
          <BookButton className="btn btn-lime">{primary}</BookButton>
          <BookButton className="btn btn-ghost" href={secondary.href} arrow={false}>{secondary.label}</BookButton>
        </div>
        <p className="guarantee" data-reveal>Free, friendly and focused entirely on your goals.</p>
      </div>
      <div className="giant" aria-hidden>{site.name}</div>
    </section>
  );
}
