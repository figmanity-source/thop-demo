import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Activity, Atom, Bone, BriefcaseBusiness, Infinity, Sprout, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { EnquireButton } from "../EnquireButton";
import { ArrowIcon } from "../icons";
import { PageHero, PageSection } from "../PageParts";
import { hrefFor } from "../paths";
import { SiteFrame } from "../SiteFrame";
import type { Variant } from "../types";
import { whatsAppHref } from "../WhatsAppButton";
import content from "./approved-content.json";

type Block = {
  kind: string;
  text?: string;
  href?: string;
  children?: Block[];
};

type ApprovedContent = {
  eyebrow: string;
  title: string;
  lede: string;
  sections: { id?: string; dark?: boolean; blocks: Block[] }[];
};

const pages: Record<string, ApprovedContent> = content;
const existingRoutes = new Set(["about", "founder", "science", "team", "your-journey"]);
const pathwayIcons: Record<string, LucideIcon> = {
  "/pathways/longevity": Infinity,
  "/pathways/performance": Activity,
  "/pathways/metabolic": Atom,
  "/pathways/fertility": Sprout,
  "/pathways/joints": Bone,
  "/pathways/executive": BriefcaseBusiness,
};

export function approvedRouteParams() {
  return Object.keys(pages)
    .filter((path) => !existingRoutes.has(path))
    .map((path) => ({ slug: path.split("/") }));
}

export function approvedMetadata(path: string): Metadata {
  const page = getApprovedContent(path);
  return page ? { title: page.title, description: page.lede || undefined } : {};
}

export function getApprovedContent(path: string) {
  return Object.hasOwn(pages, path) ? pages[path] : undefined;
}

function renderBlocks(blocks: Block[], variant: Variant, showPathwayIcons = false): ReactNode {
  return blocks.map(({ kind, text, href, children }, index) => {
    const nested = children ? renderBlocks(children, variant) : null;
    switch (kind) {
      case "p":
        return <p className="body" key={index}>{text}</p>;
      case "h2":
        return <h2 className="display" key={index}>{text}</h2>;
      case "h3":
        return <h3 key={index}>{text}</h3>;
      case "strong":
        return <strong key={index}>{text}</strong>;
      case "small":
        return <small key={index}>{text}</small>;
      case "blockquote":
        return <blockquote className="body" key={index}>{text}</blockquote>;
      case "ol":
        return <ol className="step-list" key={index}>{nested}</ol>;
      case "ul":
        return <ul className="check-list" key={index}>{nested}</ul>;
      case "grid":
        return <ul className="card-grid content-card-list" key={index}>{children?.map((item, cardIndex) => (
          <li className="plain-card" key={cardIndex}>{renderBlocks(item.children ?? [], variant, showPathwayIcons)}</li>
        ))}</ul>;
      case "item":
        return <li key={index}>{nested}</li>;
      case "faq":
        return <details className="content-faq" key={index}><summary>{text}</summary>{nested}</details>;
      case "image":
        return href && <Image
          key={index}
          src={href}
          alt={text ?? ""}
          width={href.endsWith("thop_5.webp") ? 1120 : 1254}
          height={href.endsWith("thop_5.webp") ? 820 : 1254}
          className="content-photo"
        />;
      case "enquire":
        return <EnquireButton key={index}>{text} <ArrowIcon /></EnquireButton>;
      case "self-check":
        return <button className="pill" type="button" disabled key={index}>{text}</button>;
      case "link": {
        if (!href) return null;
        const Icon = showPathwayIcons && nested ? pathwayIcons[href] : undefined;
        if (href.startsWith("/")) return <Link
          className={nested ? "content-card-link" : "pill"}
          href={hrefFor(href, variant)}
          key={index}
        >{Icon && <Icon aria-hidden="true" className="pathway-card-icon" size={24} strokeWidth={1.55} />}{nested ?? <>{text} <ArrowIcon /></>}</Link>;
        if (href.startsWith("https://wa.me/")) return <a className="pill" key={index} href={whatsAppHref()} target="_blank" rel="noopener noreferrer">{text} <ArrowIcon /></a>;
        return <a className="pill" href={href} key={index}>{text} <ArrowIcon /></a>;
      }
      default:
        return <span key={index}>{text}</span>;
    }
  });
}

export function ApprovedPage({ path, variant }: { path: string; variant: Variant }) {
  const page = getApprovedContent(path);
  if (!page) return null;

  return (
    <SiteFrame variant={variant}>
      <main className={`approved-page page-${path.replaceAll("/", "-")}`}>
        <PageHero
          eyebrow={page.eyebrow}
          title={[page.title]}
          lede={page.lede}
          ctaLabel={path === "your-journey" ? "BOOK A VIDEO CONSULTATION" : undefined}
        />
        {page.sections.map(({ id, dark, blocks }, index) => {
          const top = blocks[0];
          const hasHeading = top?.kind === "h2" || top?.kind === "h3";
          const headingCount = top?.kind === "h3" && blocks[1]?.kind === "h2" ? 2 : 1;
          const split = hasHeading && blocks.length > headingCount && !blocks.some(({ kind }) => kind === "grid");
          const journal = path === "journal" && blocks[1]?.kind === "h3";

          return (
            <PageSection id={id} tone={dark ? "dark" : "light"} key={index}
              heading={split && !journal ? renderBlocks(blocks.slice(0, headingCount), variant) : undefined}
            >
              {journal ? (
                <>
                  {renderBlocks(blocks.slice(0, 1), variant)}
                  <div className="card-grid journal-topics">
                    {blocks.slice(1).map((block, blockIndex) => block.kind === "h3" ? (
                      <article className="plain-card" key={block.text}>{renderBlocks(blocks.slice(blockIndex + 1, blockIndex + 3), variant)}</article>
                    ) : null)}
                  </div>
                </>
              ) : renderBlocks(split ? blocks.slice(headingCount) : blocks, variant, path === "pathways")}
            </PageSection>
          );
        })}
        {path === "member-login" && (
          <PageSection tone="dark">
            <p className="body">Member sign-in is not available in this preview.</p>
          </PageSection>
        )}
      </main>
    </SiteFrame>
  );
}
