import Link from "next/link";
import BookButton from "./BookButton";
import { Mark } from "./Logo";

export default function FinalCTA({
  kicker = "Let’s talk",
  title = <>Your next customers are searching <em>right now.</em></>,
  text = "A free 30-minute call. You’ll leave with three priorities for improving how customers find and contact you, even if we never work together.",
  cta = "Book a free strategy call",
  secondary = { href: "/services", label: "Explore services" },
  extra = null,
}) {
  return (
    <section className="cta-band">
      <div className="mark-bg" aria-hidden="true"><Mark variant="white" height={260} lazy /></div>
      <div className="wrap">
        <div className="cta-inner">
          <span className="kicker" data-reveal>{kicker}</span>
          <h2 className="h1" data-reveal>{title}</h2>
          <p className="lead" data-reveal>{text}</p>
          {extra && <div data-reveal>{extra}</div>}
          <div className="btn-row" data-reveal>
            <BookButton className="btn">{cta}</BookButton>
            {secondary && <Link href={secondary.href} className="btn btn-line">{secondary.label}</Link>}
          </div>
          <p className="cta-note" data-reveal>Free · 30 minutes · Straight answers</p>
        </div>
      </div>
    </section>
  );
}
