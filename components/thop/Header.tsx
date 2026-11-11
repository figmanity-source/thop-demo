"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EnquireButton } from "./EnquireButton";
import { ArrowIcon, CloseIcon, DownIcon, MenuIcon } from "./icons";
import { canonicalPath, hrefFor, MENU } from "./paths";
import type { Variant } from "./types";

export function Header({ variant }: { variant: Variant }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = canonicalPath(pathname);
  const home = hrefFor("/", variant);
  const onHome = current === "/";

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
      <Link className="brand" href={onHome ? "#top" : home} onClick={() => setOpen(false)}>
        BIOVITY
        <small>BIOLOGICAL LONGEVITY CENTRE</small>
      </Link>
      <nav id="primaryNav" className={open ? "is-open" : undefined} aria-label="Main navigation">
        {MENU.map((item) => {
          const href = hrefFor(item.path, variant);
          const active = current === item.path;
          return (
            <Link
              key={item.path}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
        <EnquireButton onOpen={() => setOpen(false)}>
          BEGIN YOUR JOURNEY <ArrowIcon />
        </EnquireButton>
      </nav>
      <button
        className="mobile-nav-toggle"
        type="button"
        aria-controls="primaryNav"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "CLOSE" : "MENU"}
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <a href={onHome ? "#journey" : `${home}#journey`} className="menu">
        EXPLORE <DownIcon />
      </a>
    </header>
  );
}
