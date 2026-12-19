import Link from "next/link";
import BookButton from "@/components/BookButton";
import { Mark } from "@/components/Logo";

export default function FinalCTA({
  kicker = "Let’s talk",
  title = <>Your next customers are searching <em>right now.</em></>,
  text = "Book a 30-minute strategy call. You’ll leave with a clear view of where you stand on Google and in AI answers, and three priorities to act on first.",
  cta = "Book my strategy call",
  secondary = { href: "/services", label: "Explore services" },
}) {
  return (
    <section className="cta-band">
      <div className="mark-bg" aria-hidden="true"><Mark variant="white" height={260} lazy /></div>
      <div className="wrap">
        <div className="cta-inner">
          <span className="kicker" data-reveal>{kicker}</span>
          <h2 className="h1" data-reveal>{title}</h2>
          <p className="lead" data-reveal>{text}</p>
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
