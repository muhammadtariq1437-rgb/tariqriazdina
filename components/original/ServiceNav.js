"use client";
import { useEffect, useState } from "react";
import { pillars, services } from "@/lib/original/services";

// Sticky in-page navigation for the services hub; highlights the section in view.
export default function ServiceNav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = services.map((s) => document.getElementById(s.slug)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <nav className="svc-nav" aria-label="Services">
      <div className="wrap">
        {pillars.map((p) => (
          <span key={p.id} style={{ display: "contents" }}>
            <span className="grp">{p.label}</span>
            {services.filter((s) => s.pillar === p.id).map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className={active === s.slug ? "on" : ""}>{s.name.replace(" & Google Business Profile", "").replace(/ \((AEO|GEO)\)/, "")}</a>
            ))}
          </span>
        ))}
      </div>
    </nav>
  );
}
