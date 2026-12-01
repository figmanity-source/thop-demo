"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { EnquireButton } from "./EnquireButton";
import { ArrowIcon, CloseIcon, MenuIcon } from "./icons";
import { canonicalPath, hrefFor, MENU } from "./paths";
import type { Variant } from "./types";

export function Header({ variant }: { variant: Variant }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const canonical = canonicalPath(pathname);
  const current = canonical === "/home-v2" ? "/" : canonical === "/members" ? "/member-login" : canonical === "/bioblueprint" ? "/pathways" : canonical;
  const home = hrefFor("/", variant);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const hoveredLink = useRef<HTMLAnchorElement | null>(null);
  const focusedLink = useRef<HTMLAnchorElement | null>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const positionHighlight = useCallback(() => {
    const nav = navRef.current;
    const highlight = highlightRef.current;
    if (!nav || !highlight) return;
    const link = hoveredLink.current ?? focusedLink.current ?? nav.querySelector<HTMLAnchorElement>("a[aria-current]");
    const bounds = link?.getBoundingClientRect();
    if (!bounds?.width) {
      highlight.removeAttribute("data-visible");
      return;
    }
    highlight.style.setProperty("--nav-highlight-x", `${bounds.left - nav.getBoundingClientRect().left}px`);
    highlight.style.setProperty("--nav-highlight-width", `${bounds.width}px`);
    highlight.setAttribute("data-visible", "");
  }, []);

  useLayoutEffect(() => {
    hoveredLink.current = null;
    focusedLink.current = null;
    positionHighlight();
  }, [pathname, positionHighlight]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new ResizeObserver(positionHighlight);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach((link) => observer.observe(link));
    window.addEventListener("resize", positionHighlight, { passive: true });
    document.fonts?.addEventListener("loadingdone", positionHighlight);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", positionHighlight);
      document.fonts?.removeEventListener("loadingdone", positionHighlight);
    };
  }, [positionHighlight]);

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
      <Link
        className="brand"
        href={home}
        onClick={(event) => {
          setOpen(false);
          if (pathname !== home || open || window.location.search || window.location.hash ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "instant" });
          lenisRef.current?.resize();
        }}
      >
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
      <nav id="primaryNav" ref={navRef} className={open ? "is-open" : undefined} aria-label="Main navigation" data-lenis-prevent=""
        onPointerLeave={() => {
          hoveredLink.current = null;
          positionHighlight();
        }}
      >
        {MENU.map((item) => {
          const href = hrefFor(item.path, variant);
          const active = current === item.path;
          const withinPathways = item.path === "/pathways" && current.startsWith("/pathways/");
          return (
            <Link
              key={item.path}
              href={href}
              aria-current={active ? "page" : withinPathways ? "location" : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === "touch") return;
                hoveredLink.current = event.currentTarget;
                positionHighlight();
              }}
              onFocus={(event) => {
                if (!event.currentTarget.matches(":focus-visible")) return;
                focusedLink.current = event.currentTarget;
                positionHighlight();
              }}
              onBlur={() => {
                focusedLink.current = null;
                positionHighlight();
              }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
        <span className="nav-highlight" ref={highlightRef} aria-hidden="true" />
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
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "CLOSE" : "MENU"}
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
