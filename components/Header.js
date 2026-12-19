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
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const hero = document.querySelector(".hero, .page-hero");
      if (!hero) { setShowSticky(window.scrollY > 600); return; }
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
      <aside aria-label="Quick links" className={`sticky-cta ${showSticky && !open ? "show" : ""}`}>
        <BookButton className="btn">Book a free call</BookButton>
        <Link href="/services" className="btn btn-line">Services</Link>
      </aside>
    </>
  );
}
