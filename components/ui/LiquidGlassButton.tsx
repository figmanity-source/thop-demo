"use client";

import { useEffect } from "react";
import type { ButtonHTMLAttributes } from "react";
import { createLensMap, createPillLensMap, supportsBackdropSvgFilter, SWITCH_LENS_BLUR } from "./lensMap";
import "./liquid-glass-button.css";

/** Elements that get the liquid glass button look. */
export const LIQUID_GLASS_SELECTOR =
  ".liquid-glass-btn, .lg-site-scope :is(.pill, .discover-consultation, #home-content #enquiry, .header-enquire, .enquiry-submit)";

const SVG_NS = "http://www.w3.org/2000/svg";
const HERO_CARD_SELECTOR = ".lg-site-scope .hero-premium-cards .hero-step-cards button";

/**
 * Mount once per page. Builds a size-matched glass refraction filter for every liquid glass button
 * (Chromium only; elsewhere they keep the plain frosted fallback).
 */
export function LiquidGlassEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active: HTMLElement | null = null;
    let frame = 0;
    let previousTime = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const paint = (time: number) => {
      frame = 0;
      if (!active) return;
      const delta = previousTime ? time - previousTime : 16;
      previousTime = time;
      const blend = reducedMotion.matches ? 1 : 1 - Math.exp(-delta / 45);
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;
      const settled = Math.hypot(targetX - x, targetY - y) < .2;
      if (settled) {
        x = targetX;
        y = targetY;
        previousTime = 0;
      }
      active.style.setProperty("--lg-lens-x", `${x.toFixed(2)}px`);
      active.style.setProperty("--lg-lens-y", `${y.toFixed(2)}px`);
      if (!settled) frame = requestAnimationFrame(paint);
    };

    const moveLens = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>(LIQUID_GLASS_SELECTOR);
      if (!button || button.matches(":disabled")) {
        active = null;
        return;
      }
      const bounds = button.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
      if (button !== active) {
        active = button;
        x = targetX;
        y = targetY;
        previousTime = 0;
      }
      if (!frame) frame = requestAnimationFrame(paint);
    };
    document.addEventListener("pointermove", moveLens, { passive: true });
    return () => {
      document.removeEventListener("pointermove", moveLens);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!supportsBackdropSvgFilter()) return;
    document.documentElement.classList.add("lg-refract");

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    document.body.appendChild(svg);
    const made = new Map<string, string>();

    const filterFor = (w: number, h: number, radius?: number) => {
      const key = `${w}x${h}${radius === undefined ? "" : radius === Infinity ? "-nav" : `-r${radius}`}`;
      const existing = made.get(key);
      if (existing) return existing;
      const isSurface = radius !== undefined;
      const map = isSurface ? createPillLensMap(w, h, { band: 12, strength: 13, radius }) : createLensMap(w, h);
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
      image.setAttribute("result", isSurface ? "map" : "raw");
      filter.appendChild(image);
      if (!isSurface) {
        const blur = document.createElementNS(SVG_NS, "feGaussianBlur");
        blur.setAttribute("in", "raw");
        blur.setAttribute("stdDeviation", String(SWITCH_LENS_BLUR));
        blur.setAttribute("result", "map");
        filter.appendChild(blur);
      }
      const disp = document.createElementNS(SVG_NS, "feDisplacementMap");
      disp.setAttribute("in", "SourceGraphic");
      disp.setAttribute("in2", "map");
      disp.setAttribute("scale", String(map.scale));
      disp.setAttribute("xChannelSelector", "R");
      disp.setAttribute("yChannelSelector", "G");
      filter.appendChild(disp);
      svg.appendChild(filter);
      made.set(key, id);
      return id;
    };

    const apply = (el: HTMLElement) => {
      if (!el.offsetWidth || !el.offsetHeight) return;
      const isNavPill = el.matches("#primaryNav .nav-highlight");
      const isHeroCard = el.matches(HERO_CARD_SELECTOR);
      const lens = getComputedStyle(el, isNavPill || isHeroCard ? null : "::after");
      const width = isNavPill
        ? parseFloat(lens.getPropertyValue("--nav-highlight-width")) + 2 * parseFloat(lens.getPropertyValue("--nav-highlight-padding"))
        : parseFloat(lens.width);
      const w = isHeroCard ? el.offsetWidth : Math.round(width);
      const h = isHeroCard ? el.offsetHeight : Math.round(parseFloat(lens.height));
      if (!w || !h) return;
      const radius = isHeroCard ? Math.round(parseFloat(lens.borderTopLeftRadius)) : isNavPill ? Infinity : undefined;
      const id = filterFor(w, h, radius);
      if (id) el.style.setProperty("--lg-filter", `url(#${id})`);
    };

    const observer = new ResizeObserver((entries) => entries.forEach((entry) => apply(entry.target as HTMLElement)));
    const observeAll = () => document.querySelectorAll<HTMLElement>(`${LIQUID_GLASS_SELECTOR}, #primaryNav .nav-highlight, ${HERO_CARD_SELECTOR}`).forEach((el) => observer.observe(el));
    observeAll();
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      svg.remove();
      document.documentElement.classList.remove("lg-refract");
    };
  }, []);

  return null;
}

/** Stand-alone liquid glass button. `tone="light"` is the filled/primary look. */
export function LiquidGlassButton({ tone, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "light" | "dark" }) {
  return <button type="button" {...props} className={["liquid-glass-btn", tone === "light" ? "fill" : "", className].filter(Boolean).join(" ")} />;
}

export default LiquidGlassButton;
