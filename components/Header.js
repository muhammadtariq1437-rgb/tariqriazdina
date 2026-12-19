"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BookButton from "./BookButton";
import Logo from "./Logo";

const allLinks = [
  { href: "/services", label: "Services" },
  { href: "/results", label: "Selected Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog", blog: true },
  { href: "/contact", label: "Contact" },
];

// Blog appears only when at least one post is visible (published, or drafts on previews).
export default function Header({ showBlog = false }) {
  const links = allLinks.filter((l) => !l.blog || showBlog);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    // The bar appears once the hero is passed, steps out of the way while the
    // visitor reads downward, and comes back when they scroll up or reach the end.
    let lastY = window.scrollY;
    let goingUp = false;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      if (Math.abs(y - lastY) > 6) { goingUp = y < lastY; lastY = y; }
      const hero = document.querySelector(".hero, .page-hero");
      const limit = hero ? hero.offsetTop + hero.offsetHeight - 80 : 600;
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 40;
      setShowSticky(y > limit && (goingUp || atEnd));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  useEffect(() => setOpen(false), [pathname]);

  // Phones and tablets: the sticky bar and the WhatsApp button share one strip
  // along the bottom edge. Keep whatever has keyboard focus clear of that strip,
  // and step both aside while a form field is being typed in (on-screen keyboard).
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 960px)");
    const root = document.documentElement;
    const isField = (el) => el.matches("input, textarea, select") && !el.matches("[type=checkbox], [type=radio], [type=submit], [type=button], [type=reset]");
    const onIn = (e) => {
      const el = e.target;
      if (!mq.matches || !(el instanceof Element) || el.closest(".sticky-cta, .wa-float, .cc, .mobile-nav, .header")) return;
      root.classList.toggle("field-focus", isField(el));
      requestAnimationFrame(() => {
        const strip = document.querySelector(".sticky-cta");
        let reserve = strip ? parseFloat(getComputedStyle(root).getPropertyValue("--float-strip")) || 0 : 0;
        // Until the visitor answers, the cookie card also sits along the bottom.
        const cc = document.querySelector(".cc.show");
        // The floating buttons sit above it, so both strips are reserved.
        if (cc) reserve += window.innerHeight - cc.getBoundingClientRect().top + 8;
        const r = el.getBoundingClientRect();
        const over = r.bottom - (window.innerHeight - reserve);
        // Lift it clear of the strip; a tall element (a scrollable table) is
        // lifted only as far as keeps its top edge below the header.
        const lift = Math.min(over, r.top - 80);
        if (over > 0 && lift > 0) window.scrollBy(0, lift);
      });
    };
    const onOut = () => root.classList.remove("field-focus");
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => { document.removeEventListener("focusin", onIn); document.removeEventListener("focusout", onOut); };
  }, []);

  return (
    <>
      <header className={`header ${scrolled || open ? "scrolled" : ""}`}>
        <div className="wrap">
          <Link href="/" className="logo">
            <Logo alt="Tariq Riaz Dina, home" />
          </Link>
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={pathname === l.href || pathname.startsWith(l.href + "/") ? "active" : ""} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>
            ))}
          </nav>
          <div className="header-cta">
            <BookButton className="btn btn-sm">Book a free 30-minute call</BookButton>
          </div>
          <button type="button" className="menu-btn" aria-label="Menu" aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </header>
      <nav id="mobile-nav" aria-label="Mobile" className={`mobile-nav ${open ? "open" : ""}`} inert={!open ? true : undefined}>
        <Link href="/" className="item" onClick={() => setOpen(false)}>Home</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="item" onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <BookButton className="btn">Book a free 30-minute call</BookButton>
      </nav>
      <aside aria-label="Quick links" className={`sticky-cta ${showSticky && !open ? "show" : ""}`} inert={!(showSticky && !open) ? true : undefined}>
        <BookButton className="btn">Book a free call</BookButton>
        <Link href="/services" className="btn btn-line">Services</Link>
      </aside>
    </>
  );
}
