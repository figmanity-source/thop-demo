"use client";

import Link from "next/link";
import { useState } from "react";
import { MENU } from "@/components/thop/paths";
import { EnquireButton } from "@/components/thop/EnquireButton";
import { Arrow } from "./ui";
import { CTA_LABEL } from "./content";

const LINKS = MENU.filter((item) => item.path !== "/member-login");

export function NewHeader() {
  const [open, setOpen] = useState(false);
  return (
    <div className="nh-nav" role="banner">
      <div className="nh-bar">
        <Link href="/" className="nh-brand" aria-label="BIOVITY home">
          <b>BIOVITY</b>
          <small>BIOLOGICAL LONGEVITY CENTRE</small>
        </Link>
        <nav className="nh-links" aria-label="Primary">
          {LINKS.map((item) => (
            <Link key={item.path} href={item.path} aria-current={item.path === "/" ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
        <div className="nh-right">
          <Link className="nh-mem" href="/member-login">Member sign in</Link>
          <EnquireButton interest="THOP" className="liquid-glass-btn nh-btn">
            <span>{CTA_LABEL}</span>
            <span className="nh-ar" aria-hidden="true"><Arrow /></span>
          </EnquireButton>
          <button type="button" className="nh-menu" aria-label="Menu" aria-expanded={open} aria-controls="nh-drawer" onClick={() => setOpen((v) => !v)}>
            <i />
          </button>
        </div>
      </div>
      <nav id="nh-drawer" className={`nh-drawer nh-glass${open ? " is-open" : ""}`} aria-label="Menu">
        {MENU.map((item) => (
          <Link key={item.path} href={item.path} onClick={() => setOpen(false)}>
            {item.label}<Arrow />
          </Link>
        ))}
      </nav>
    </div>
  );
}
