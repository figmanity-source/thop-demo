import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type ChapterProgress = Record<string, number>;

export function useCinematicChapters(root: RefObject<HTMLElement | null>, progress: RefObject<ChapterProgress>, enabled: boolean) {
  useLayoutEffect(() => {
    const container = root.current?.querySelector(".cinematic-chapters");
    if (!enabled || !container) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const chapters = container.querySelectorAll<HTMLElement>(".cinematic-opening > #why, .cinematic-opening > #journey, :scope > section");
      const timelines = [...chapters].map((chapter) => {
        const state = { progress: 0 };
        const paint = () => {
          progress.current[chapter.id] = state.progress;
          chapter.style.setProperty("--chapter-light", state.progress.toFixed(3));
        };
        return gsap.to(state, {
          progress: 1,
          ease: "none",
          onUpdate: paint,
          scrollTrigger: {
            trigger: chapter,
            start: "top 95%",
            end: chapter.id === "why" ? "bottom 34%" : "center 48%",
            scrub: true,
          },
        });
      });
      return () => {
        timelines.forEach((timeline) => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        });
        chapters.forEach((chapter) => chapter.style.removeProperty("--chapter-light"));
        progress.current = {};
      };
    });
    return () => media.revert();
  }, [enabled, progress, root]);
}
