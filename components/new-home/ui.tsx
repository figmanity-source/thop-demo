"use client";

import type { ReactNode } from "react";
import { EnquireButton } from "@/components/thop/EnquireButton";
import type { Interest } from "@/components/thop/enquiry";

export function Arrow() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" />
    </svg>
  );
}

/** Heading whose lines rise out of a mask when they enter the viewport. */
export function Lines({ as: Tag = "h2", className = "", lines }: { as?: "h1" | "h2" | "p"; className?: string; lines: readonly string[] }) {
  return (
    <Tag className={`nh-lines ${className}`}>
      {lines.map((line) => (
        <span className="nh-ln" key={line}><span>{line}</span></span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="nh-mono nh-eyebrow nh-rv">{children}</span>;
}

function Label({ children }: { children: ReactNode }) {
  return <><span>{children}</span><span className="nh-ar" aria-hidden="true"><Arrow /></span></>;
}

/** Glass CTA that opens the existing enquiry form (same flow as the live home). */
export function EnquireGlass({ interest = "THOP", large, children }: { interest?: Interest; large?: boolean; children: ReactNode }) {
  return (
    <EnquireButton interest={interest} className={`liquid-glass-btn nh-btn${large ? " nh-lg" : ""}`}>
      <Label>{children}</Label>
    </EnquireButton>
  );
}

export function GlassLink({ href, large, external, children }: { href: string; large?: boolean; external?: boolean; children: ReactNode }) {
  return (
    <a className={`liquid-glass-btn nh-btn${large ? " nh-lg" : ""}`} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <Label>{children}</Label>
    </a>
  );
}

export function Guides() {
  return (
    <div className="nh-guides" aria-hidden="true">
      <div className="nh-wrap"><span /><span /><span /><span /></div>
    </div>
  );
}
