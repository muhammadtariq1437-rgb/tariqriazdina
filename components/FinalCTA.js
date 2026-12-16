import Link from "next/link";
import BookButton from "./BookButton";
import Monogram from "./Monogram";

export default function FinalCTA({
  kicker = "Let’s talk",
  title = <>Your next customers are searching <em>right now.</em></>,
  text = "Book a 30-minute strategy call. You’ll leave with a clear view of where you stand on Google and in AI answers, and three priorities to act on first.",
  cta = "Book my strategy call",
}) {
  return (
    <section className="cta-band">
      <div className="mark-bg" aria-hidden><Monogram color="#f7f3ec" height={340} /></div>
      <div className="wrap">
        <div className="cta-inner">
          <span className="kicker" data-reveal>{kicker}</span>
          <h2 className="h1" data-reveal>{title}</h2>
          <p className="lead" data-reveal>{text}</p>
          <div className="btn-row" data-reveal>
            <BookButton className="btn">{cta}</BookButton>
            <Link href="/services" className="btn btn-line">Explore services</Link>
          </div>
          <p className="cta-note" data-reveal>Free · 30 minutes · Straight answers</p>
        </div>
      </div>
    </section>
  );
}
