"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BookButton from "./BookButton";
import Monogram from "./Monogram";

const links = [
  { href: "/services", label: "Services" },
  { href: "/#results", label: "Results" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const hero = document.querySelector(".hero, .page-hero");
      const limit = hero ? hero.offsetTop + hero.offsetHeight - 80 : 600;
      setShowSticky(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className={`header ${scrolled || open ? "scrolled" : ""}`}>
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Tariq Riaz Dina, home">
            <Monogram /> <span className="logo-text">Tariq Riaz Dina</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>{l.label}</Link>
            ))}
          </nav>
          <div className="header-cta">
            <BookButton className="btn btn-sm">Book a strategy call</BookButton>
          </div>
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </header>
      <div className={`mobile-nav ${open ? "open" : ""}`}>
        <Link href="/" className="item" onClick={() => setOpen(false)}>Home</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="item" onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <BookButton className="btn">Book a strategy call</BookButton>
      </div>
      <div className={`sticky-cta ${showSticky && !open ? "show" : ""}`}>
        <BookButton className="btn">Book a call</BookButton>
        <Link href="/services" className="btn btn-line">Services</Link>
      </div>
    </>
  );
}
