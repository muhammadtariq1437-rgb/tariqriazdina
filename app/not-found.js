import Link from "next/link";
export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className="h-1">Let’s get you to <span className="serif">the answer.</span></h1>
        <p className="lead">The homepage is the perfect place to start.</p>
        <div style={{ marginTop: 30 }}><Link href="/" className="btn">Back to home</Link></div>
      </div>
    </section>
  );
}
