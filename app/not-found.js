import Link from "next/link";
export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <span className="kicker">404</span>
        <h1 className="h1">Let’s get you to <em>the answer.</em></h1>
        <p className="lead">This page has moved. The homepage is the perfect place to start.</p>
        <div className="btn-row"><Link href="/" className="btn">Back to home <span className="arr">→</span></Link><Link href="/services" className="btn btn-line">Services</Link></div>
      </div>
    </section>
  );
}
