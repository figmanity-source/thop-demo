"use client";

import { useEffect, type RefObject } from "react";

/** Adds .is-in to .nh-rv / .nh-lines / [data-reveal] elements once they scroll into view. */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const targets = () => scope.querySelectorAll<HTMLElement>(".nh-rv:not(.is-in), .nh-lines:not(.is-in), [data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      targets().forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    targets().forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root]);
}
