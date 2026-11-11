"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#journey", label: "THOP" },
  { href: "#blueprint", label: "BIOBLUEPRINT" },
  { href: "#science", label: "SCIENCE" },
  { href: "#centre", label: "YOUR JOURNEY" },
  { href: "#contact", label: "MEMBER LOGIN" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header>
      <a className="brand" href="#top">
        BIOVITY
        <small>BIOLOGICAL LONGEVITY CENTRE</small>
      </a>
      <nav id="primaryNav" className={open ? "is-open" : undefined} aria-label="Main navigation">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="pill" href="#contact" onClick={() => setOpen(false)}>
          BEGIN YOUR JOURNEY ↗
        </a>
      </nav>
      <button
        className="mobile-nav-toggle"
        type="button"
        aria-controls="primaryNav"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "CLOSE ×" : "MENU ☰"}
      </button>
      <a href="#journey" className="menu">
        EXPLORE ↓
      </a>
    </header>
  );
}
