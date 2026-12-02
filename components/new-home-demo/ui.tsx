"use client";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/thop/icons";
import { EnquireButton } from "@/components/thop/EnquireButton";

/** Ref: .primary-button — pill, 2.63rem high, label + arrow that slides in on hover. Chrome variant here. */
export function PillButton({ children, href, className = "" }: { children: ReactNode; href?: string; className?: string }) {
  const classes = `nh-pill liquid-glass-btn ${className}`;
  const label = (
    <>
      <span className="nh-pill_label">{children}</span>
      <span className="nh-pill_icon" aria-hidden>
        <Arrow />
      </span>
    </>
  );
  return href ? <a href={href} className={classes}>{label}</a> : <EnquireButton className={classes}>{label}</EnquireButton>;
}

export function JourneyButton({ children, className = "", onOpen }: { children: ReactNode; className?: string; onOpen?: () => void }) {
  return (
    <EnquireButton className={`nh-journey-button liquid-glass-btn ${className}`} onOpen={onOpen}>
      <span>{children}</span>
      <ArrowIcon />
    </EnquireButton>
  );
}

export function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`nh-eyebrow ${className}`} data-reveal="fade">
      <span className="nh-eyebrow_dot" />
      <span className="nh-eyebrow_txt">{children}</span>
    </div>
  );
}

/** Ref: rotated rounded-square "diamond" with inner circle (green-shape.svg) — chrome here. */
export function DiamondIcon({ size = 44, children }: { size?: number; children?: ReactNode }) {
  return (
    <span className="diamond-icon" style={{ width: size, height: size }}>
      <svg viewBox="0 0 44 44" width={size} height={size} aria-hidden>
        <defs>
          <linearGradient id="chromeG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4f5f6" />
            <stop offset=".35" stopColor="#8e949b" />
            <stop offset=".55" stopColor="#e8eaec" />
            <stop offset="1" stopColor="#6f757c" />
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="28" height="28" rx="7" transform="rotate(45 22 22)" fill="url(#chromeG)" />
        <circle cx="22" cy="22" r="11.5" fill="#0d0e10" />
      </svg>
      {children ? <span className="diamond-icon_txt">{children}</span> : null}
    </span>
  );
}

/** Ref: header_dividers — hairline brackets above/below a centred heading. */
export function Brackets({ pos }: { pos: "top" | "bottom" }) {
  return (
    <div className={`brackets brackets--${pos}`} data-bracket>
      <span /><span />
    </div>
  );
}
