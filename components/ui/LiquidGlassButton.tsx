"use client";

import { useEffect } from "react";
import type { ButtonHTMLAttributes } from "react";
import { createPillLensMap, supportsBackdropSvgFilter } from "./lensMap";
import "./liquid-glass-button.css";

/** Elements that get the liquid glass button look. */
export const LIQUID_GLASS_SELECTOR =
  ".liquid-glass-btn, .lg-home-scope :is(#home-content .pill, #home-content .discover-consultation, #home-content #enquiry, header .header-enquire)";

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Mount once per page. Builds a size-matched glass refraction filter for every liquid glass button
 * (Chromium only; elsewhere they keep the plain frosted fallback) and optionally scopes the look
 * onto existing buttons inside `scope`.
 */
export function LiquidGlassEffects({ scope }: { scope?: string }) {
  useEffect(() => {
    const scopeEl = scope ? document.querySelector(scope) : null;
    scopeEl?.classList.add("lg-home-scope");
    if (!supportsBackdropSvgFilter()) {
      return () => scopeEl?.classList.remove("lg-home-scope");
    }
    document.documentElement.classList.add("lg-refract");

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    document.body.appendChild(svg);
    const made = new Map<string, string>();

    const filterFor = (w: number, h: number) => {
      const key = `${w}x${h}`;
      const existing = made.get(key);
      if (existing) return existing;
      const map = createPillLensMap(w, h);
      if (!map) return null;
      const id = `lg-btn-${key}`;
      const filter = document.createElementNS(SVG_NS, "filter");
      filter.setAttribute("id", id);
      filter.setAttribute("x", "0");
      filter.setAttribute("y", "0");
      filter.setAttribute("width", String(w));
      filter.setAttribute("height", String(h));
      filter.setAttribute("filterUnits", "userSpaceOnUse");
      filter.setAttribute("color-interpolation-filters", "sRGB");
      const image = document.createElementNS(SVG_NS, "feImage");
      image.setAttribute("href", map.url);
      image.setAttribute("x", "0");
      image.setAttribute("y", "0");
      image.setAttribute("width", String(w));
      image.setAttribute("height", String(h));
      image.setAttribute("preserveAspectRatio", "none");
      image.setAttribute("result", "map");
      const disp = document.createElementNS(SVG_NS, "feDisplacementMap");
      disp.setAttribute("in", "SourceGraphic");
      disp.setAttribute("in2", "map");
      disp.setAttribute("scale", String(map.scale));
      disp.setAttribute("xChannelSelector", "R");
      disp.setAttribute("yChannelSelector", "G");
      filter.append(image, disp);
      svg.appendChild(filter);
      made.set(key, id);
      return id;
    };

    const apply = (el: HTMLElement) => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const id = filterFor(w, h);
      if (id) el.style.setProperty("--lg-filter", `url(#${id})`);
    };

    const observer = new ResizeObserver((entries) => entries.forEach((entry) => apply(entry.target as HTMLElement)));
    const observeAll = () => document.querySelectorAll<HTMLElement>(LIQUID_GLASS_SELECTOR).forEach((el) => observer.observe(el));
    observeAll();
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      svg.remove();
      document.documentElement.classList.remove("lg-refract");
      scopeEl?.classList.remove("lg-home-scope");
    };
  }, [scope]);

  return null;
}

/** Stand-alone liquid glass button. `tone="light"` is the filled/primary look. */
export function LiquidGlassButton({ tone, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "light" | "dark" }) {
  return <button type="button" {...props} className={["liquid-glass-btn", tone === "light" ? "fill" : "", className].filter(Boolean).join(" ")} />;
}

export default LiquidGlassButton;
