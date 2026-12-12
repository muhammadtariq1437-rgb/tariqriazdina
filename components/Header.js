"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BookButton from "./BookButton";
import Monogram from "./Monogram";

const links = [
  { href: "/about", label: "About me" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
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
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Tariq Riaz Dina, home">
            <Monogram /> <span className="logo-text">Tariq Riaz Dina</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={pathname.startsWith(l.href) ? "active" : ""}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-cta">
            <BookButton className="btn btn-sm">Book a free consultation</BookButton>
          </div>
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </header>
      <div className={`mobile-nav ${open ? "open" : ""}`}>
        <Link href="/" className="item">Home</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="item">{l.label}</Link>
        ))}
        <BookButton className="btn btn-lime">Book a free consultation</BookButton>
      </div>
      <div className={`sticky-cta ${showSticky ? "show" : ""}`}>
        <BookButton className="btn btn-lime">Book a free SEO call</BookButton>
        <Link href="/services" className="btn btn-ghost">Services</Link>
      </div>
    </>
  );
}
