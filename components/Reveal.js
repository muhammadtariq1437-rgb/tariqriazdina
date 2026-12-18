"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades elements with [data-reveal] in as they scroll into view.
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    window.__trdReveal = true;
    const els = document.querySelectorAll("[data-reveal]:not(.in)");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
