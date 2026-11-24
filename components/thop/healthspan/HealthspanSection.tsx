"use client";

import { useLenis } from "lenis/react";
import { useLayoutEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HealthspanComparison } from "./HealthspanComparison";
import { HealthspanFigure } from "./HealthspanFigure";
import { HealthspanTechnicalGrid } from "./HealthspanTechnicalGrid";

gsap.registerPlugin(ScrollTrigger);

const COPY =
  "Many people live long lives. But too many spend their later years managing illness instead of enjoying life. The gap between the two is what longevity medicine is about. Find out what’s happening inside your body early. Act before small changes become big problems.";

export function HealthspanSection({ pill }: {
  pill?: { canvas: RefObject<HTMLCanvasElement | null>; progress: RefObject<number> };
}) {
  const rootRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const pillProgress = pill?.progress;

  useLayoutEffect(() => {
    if (!lenis) return;
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 980px)");
    let timeline: gsap.core.Timeline | null = null;

    const build = () => {
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
      timeline = null;
      const reduced = reducedQuery.matches;
      if (pillProgress) pillProgress.current = 0;
      const mobile = compactQuery.matches;
      const prepare = (nodes: SVGGeometryElement[]) => {
        nodes.forEach((shape) => {
          const length = shape.getTotalLength();
          gsap.set(shape, { strokeDasharray: length, strokeDashoffset: reduced ? 0 : length });
        });
      };
      const rings = [...root.querySelectorAll<SVGGeometryElement>(".hs-ring")];
      const guides = [...root.querySelectorAll<SVGGeometryElement>(".hs-guide")];
      const rays = [...root.querySelectorAll<SVGGeometryElement>(".hs-ray")];
      const edges = [...root.querySelectorAll<SVGGeometryElement>(".hs-gap-edge")];
      const marks = root.querySelectorAll<SVGGeometryElement>(".hs-mark");
      const solids = root.querySelectorAll<SVGPathElement>(".hs-solid");
      const life = root.querySelector<HTMLElement>(".healthspan-life");
      const health = root.querySelector<HTMLElement>(".healthspan-health");
      const gap = root.querySelector<HTMLElement>(".healthspan-gap");

      prepare(rings);
      prepare(guides);
      prepare(rays);
      prepare(edges);
      gsap.set(marks, { opacity: reduced ? 0.7 : 0 });
      gsap.set(solids, { opacity: reduced ? 1 : 0 });
      gsap.set(life, { scaleX: reduced ? 1 : 0, transformOrigin: "left center" });
      gsap.set(health, { scaleX: reduced ? 1 : 0, transformOrigin: "left center" });
      gsap.set(gap, { opacity: reduced ? 1 : 0 });
      if (reduced) return;

      timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: mobile ? (pillProgress ? "top 90%" : "top 80%") : "top top",
          end: mobile ? (pillProgress ? "top top" : "bottom 70%") : (pillProgress ? "+=165%" : "+=130%"),
          pin: !mobile,
          scrub: pillProgress ? .35 : 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          pinType: "fixed",
        },
      });
      timeline.to(rings, { strokeDashoffset: 0, stagger: pillProgress ? .08 : .12, duration: pillProgress ? .28 : .45 }, 0);
      timeline.to(guides, { strokeDashoffset: 0, stagger: pillProgress ? .065 : .08, duration: pillProgress ? .28 : .4 }, 0.2);
      timeline.to(rays, { strokeDashoffset: 0, stagger: pillProgress ? .018 : .035, duration: pillProgress ? .38 : .55 }, 0.35);
      if (pillProgress) {
        const pillMotion = { progress: 0 };
        timeline.to(pillMotion, {
          progress: 1,
          duration: 1,
          onUpdate: () => { pillProgress.current = pillMotion.progress; },
        }, 0);
      } else {
        timeline.to(edges, { strokeDashoffset: 0, duration: 0.3 }, 0.55);
        timeline.to(solids, { opacity: 1, duration: 0.35 }, 0.5);
      }
      timeline.to(marks, { opacity: 0.8, duration: 0.2 }, 0.72);
      timeline.to(life, { scaleX: 1, duration: pillProgress ? .19 : .28 }, pillProgress ? .60 : .62);
      timeline.to(health, { scaleX: 1, duration: pillProgress ? .16 : .28 }, pillProgress ? .65 : .74);
      timeline.to(gap, { opacity: 1, duration: pillProgress ? .08 : .16 }, pillProgress ? .73 : .88);
    };

    let alive = true;
    build();
    const refresh = () => {
      if (alive) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh).catch(() => undefined);
    reducedQuery.addEventListener("change", build);
    if (pillProgress) compactQuery.addEventListener("change", build);
    window.addEventListener("load", refresh);

    return () => {
      alive = false;
      reducedQuery.removeEventListener("change", build);
      if (pillProgress) compactQuery.removeEventListener("change", build);
      window.removeEventListener("load", refresh);
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
      ScrollTrigger.refresh();
    };
  }, [pillProgress]);

  return (
    <section className={`healthspan-stage${pill ? " healthspan-with-pill" : ""}`} id="healthspan" ref={rootRef}>
      <HealthspanTechnicalGrid />
      {pill ? <canvas className="healthspan-figure healthspan-pill" ref={pill.canvas} aria-hidden="true" /> : <HealthspanFigure />}
      <div className="healthspan-layout">
        <div className="healthspan-copy">
          <p className="healthspan-eyebrow">HEALTHSPAN</p>
          <h2 className="healthspan-title">
            <span className="healthspan-line">
              <span>Lifespan is how long you live.</span>
            </span>
            <span className="healthspan-line">
              <span>Healthspan is how long you live well.</span>
            </span>
          </h2>
          <p className="healthspan-body">{COPY}</p>
        </div>
        <HealthspanComparison />
      </div>
    </section>
  );
}
