"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight } from "./Icons";

const links = [
  { href: "/suites", label: "Suites" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [onLight, setOnLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const updateTheme = useCallback(() => {
    const line = 62;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    let current: string | null = null;
    for (const el of sections) {
      const r = el.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) {
        current = el.dataset.nav || "dark";
        break;
      }
    }
    if (!current) {
      const first = sections[0];
      current = first?.dataset.nav || "dark";
      if (!first && pathname === "/") current = "dark";
    }
    setOnLight(current === "light");
    setScrolled(window.scrollY > 24);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateTheme);
    };
    updateTheme();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const t = window.setTimeout(updateTheme, 4600);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(t);
    };
  }, [updateTheme, pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.classList.add("menu-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      setOpen(false);
      if (pathname === "/") {
        document.getElementById(href.slice(2))?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = href;
      }
    }
  };

  return (
    <>
      <header className={`nav${onLight ? " nav--light" : ""}${open ? " nav--open" : ""}${scrolled ? " nav--scrolled" : ""}`}>
        <Link href="/" className="nav__logo" aria-label="Nimboo House — home" onClick={() => setOpen(false)}>
          NIMBOO HOUSE
        </Link>
        <div className="nav__right">
          <nav className="nav__links" aria-label="Primary">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`nav__link${pathname.startsWith(l.href) ? " is-active" : ""}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/book" className="nav__book" data-cursor="hover">
            Book Now <ArrowUpRight width={13} height={13} />
          </Link>
          <button
            type="button"
            className="nav__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mmenu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="mmenu__top">
          <span className="mmenu__eyebrow">Nimboo House · Jaipur</span>
        </div>
        <nav className="mmenu__links" aria-label="Mobile">
          {[...links, { href: "/book", label: "Book Now" }].map((l, i) => (
            <Link key={l.href} href={l.href} className="mmenu__link" style={{ transitionDelay: open ? `${180 + i * 70}ms` : "0ms" }} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mmenu__foot">
          <a href="mailto:hello@nimboohouse.in">hello@nimboohouse.in</a>
          <a href="tel:+919829045120">+91 98290 45120</a>
        </div>
      </div>
    </>
  );
}
