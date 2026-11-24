"use client";

import { useLayoutEffect, type RefObject } from "react";

export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = root.current;
    if (!scope) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = [...scope.querySelectorAll<HTMLElement>(".motion-heading,.motion-eyebrow")]
      .filter((element) => !element.closest(".cinematic-chapters"));
    const reveals = [...scope.querySelectorAll<HTMLElement>(".reveal")]
      .filter((element) => !element.closest(".cinematic-chapters"));
    let raf = 0;

    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const ease = (value: number) => value * value * (3 - 2 * value);

    const render = () => {
      raf = 0;
      const height = window.innerHeight;
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -90 || rect.top > height + 90) {
          const above = rect.top <= height;
          const settled = above ? "1" : "0";
          element.style.setProperty("--reveal", settled);
          if (element.classList.contains("motion-heading")) {
            element.querySelectorAll<HTMLElement>(".motion-word").forEach((word) => word.style.setProperty("--reveal", settled));
          }
          return;
        }
        const start = height * 0.94;
        const end = height * 0.6;
        const progress = reduce.matches ? 1 : ease(clamp((start - rect.top) / Math.max(1, start - end)));
        if (element.classList.contains("motion-heading")) {
          const wipeStart = height * 0.9;
          const wipeEnd = height * 0.42;
          const wipe = reduce.matches ? 1 : ease(clamp((wipeStart - rect.top) / Math.max(1, wipeStart - wipeEnd)));
          const words = [...element.querySelectorAll<HTMLElement>(".motion-word")];
          words.forEach((word, index) => {
            const center = words.length === 1 ? 0 : index / (words.length - 1);
            const local = reduce.matches ? 1 : ease(clamp((wipe * 1.15 - center) / 0.22));
            word.style.setProperty("--reveal", String(local));
          });
        } else {
          element.style.setProperty("--reveal", String(progress));
        }
      });
    };

    const request = () => {
      if (!raf) raf = window.requestAnimationFrame(render);
    };

    const cleanups: Array<() => void> = [];
    if (reduce.matches || !("IntersectionObserver" in window)) {
      reveals.forEach((element) => element.classList.add("visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12 },
      );
      reveals.forEach((element) => observer.observe(element));
      cleanups.push(() => observer.disconnect());
    }
    render();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    reduce.addEventListener?.("change", request);
    cleanups.push(() => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener?.("change", request);
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [root]);
}
