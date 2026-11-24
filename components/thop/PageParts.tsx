import Link from "next/link";
import type { ReactNode } from "react";
import { EnquireButton } from "./EnquireButton";
import { ArrowIcon } from "./icons";
import { hrefFor } from "./paths";
import type { Variant } from "./types";

export function HighlightLines({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <span className="motion-line" key={index}>
          {typeof line === "string" ? (
            line.split(" ").filter(Boolean).map((word, wordIndex, words) => (
              <span className="motion-word" key={`${word}-${wordIndex}`}>
                {word}
                {wordIndex < words.length - 1 ? " " : ""}
              </span>
            ))
          ) : (
            <span className="motion-word">{line}</span>
          )}
        </span>
      ))}
    </>
  );
}

export function Lines({ lines }: { lines: string[] }) {
  return <HighlightLines lines={lines} />;
}

export function PageHero({
  eyebrow,
  title,
  lede,
  ctaLabel = "BEGIN YOUR JOURNEY",
}: {
  eyebrow: string;
  title: string[];
  lede: string;
  ctaLabel?: string;
}) {
  return (
    <section className="page-hero" id="top">
      <div className="thop-landing-main">
        <div className="thop-landing-intro">
          {eyebrow ? <div className="stage-eyebrow">{eyebrow}</div> : null}
          <h1>{title.join(" ")}</h1>
        </div>
        <div className="thop-landing-callout page-hero-callout">
          {lede ? <p className="thop-landing-message">{lede}</p> : null}
          <EnquireButton className="pill fill">{ctaLabel} <ArrowIcon /></EnquireButton>
        </div>
      </div>
    </section>
  );
}

export function PageSection({
  id,
  tone = "dark",
  eyebrow,
  title,
  heading,
  children,
}: {
  id?: string;
  tone?: "dark" | "light";
  eyebrow?: string;
  title?: string[];
  heading?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`page-section page-block ${tone === "light" ? "sheet-light" : "sheet-dark"}`}>
      {heading ? (
        <div className="page-section-split">
          <div className="page-section-heading">{heading}</div>
          <div className="page-section-content">{children}</div>
        </div>
      ) : (
        <>
          {eyebrow ? <div className="section-head motion-eyebrow">{eyebrow}</div> : null}
          {title ? (
            <h2 className="display motion-heading">
              <Lines lines={title} />
            </h2>
          ) : null}
          {children}
        </>
      )}
    </section>
  );
}

export function TextLink({
  variant,
  href,
  children,
}: {
  variant: Variant;
  href: string;
  children: ReactNode;
}) {
  const destination = href.startsWith("#") ? `${hrefFor("/", variant)}${href}` : hrefFor(href, variant);
  return (
    <Link className="pill" href={destination}>
      {children}
    </Link>
  );
}
