"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "./EnquireButton";
import { ArrowIcon, CloseIcon, MenuIcon } from "./icons";
import { canonicalPath, hrefFor, MENU } from "./paths";
import type { Variant } from "./types";

export function Header({ variant }: { variant: Variant }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const canonical = canonicalPath(pathname);
  const current = canonical === "/members" ? "/member-login" : canonical === "/bioblueprint" ? "/pathways" : canonical;
  const home = hrefFor("/", variant);
  const onHome = current === "/" || current === "/home-v2";
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    lenisRef.current?.stop();
    document.documentElement.classList.add("menu-open");
    const body = document.body;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    return () => {
      document.documentElement.classList.remove("menu-open");
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      window.scrollTo(0, scrollY);
      lenisRef.current?.resize();
      lenisRef.current?.start();
      lenisRef.current?.scrollTo(scrollY, { immediate: true, force: true });
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <header>
      <Link className="brand" href={onHome ? "#top" : home} onClick={() => setOpen(false)}>
        BIOVITY
        <small>BIOLOGICAL LONGEVITY CENTRE</small>
      </Link>
      <button
        className={`nav-scrim${open ? " is-open" : ""}`}
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Close menu"
        onClick={() => setOpen(false)}
      />
      <nav id="primaryNav" className={open ? "is-open" : undefined} aria-label="Main navigation" data-lenis-prevent="">
        {MENU.map((item) => {
          const href = hrefFor(item.path, variant);
          const active = current === item.path;
          const withinPathways = item.path === "/pathways" && current.startsWith("/pathways/");
          return (
            <Link
              key={item.path}
              href={href}
              aria-current={active ? "page" : withinPathways ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="header-actions">
        <EnquireButton className="pill header-enquire" onOpen={() => setOpen(false)}>
          Begin Your Journey <ArrowIcon />
        </EnquireButton>
        <button
          ref={toggleRef}
          className="mobile-nav-toggle"
          type="button"
          aria-controls="primaryNav"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "CLOSE" : "MENU"}
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
