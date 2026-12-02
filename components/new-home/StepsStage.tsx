"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { STEPS } from "./content";

const REST_ANGLE = 35; // every step ends on a front three-quarter view

/** Sticky five-step story: heading left, body right, one abstract form turning once per step. */
export function StepsStage() {
  const spacer = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const lenis = useLenis();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = spacer.current;
      if (!el) return;
      const distance = el.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(distance, 1)));
      const next = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));
      setIndex((current) => (current === next ? current : next));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const jump = (i: number) => {
    const el = spacer.current;
    if (!el) return;
    const distance = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.35) / STEPS.length) * distance;
    if (lenis) lenis.scrollTo(top, { duration: 1.1 });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="nh-steps" ref={spacer} id="thop-steps">
      <section className="nh-stage" aria-label="The five THOP steps">
        <div className="nh-wrap">
          <div className="nh-col-l">
            {STEPS.map((step, i) => (
              <div key={step.id} className={`nh-stxt${i === index ? " is-on" : ""}`} aria-hidden={i !== index}>
                <div className="nh-num nh-outline">{String(i + 1).padStart(2, "0")}</div>
                <span className="nh-mono">{step.tag}</span>
                <h2 className="nh-h1">{step.left}</h2>
              </div>
            ))}
          </div>
          <div className="nh-visual" aria-hidden="true">
            <span className="nh-cross" style={{ left: 18, top: 18 }} />
            <span className="nh-cross" style={{ right: 18, bottom: 18 }} />
            <span className="nh-angle nh-mono">{String(index + 1).padStart(2, "0")} / 05</span>
            <div className="nh-form">
              <div className="nh-rot" style={{ transform: `rotateX(14deg) rotateY(${REST_ANGLE + index * 360}deg)` }}>
                <span className="nh-ring" />
                <span className="nh-ring" style={{ transform: "rotateY(60deg)" }} />
                <span className="nh-ring" style={{ transform: "rotateY(120deg)" }} />
                <span className="nh-ring" style={{ transform: "rotateX(90deg)", borderStyle: "dashed", opacity: 0.6 }} />
                <span className="nh-ring" style={{ transform: "rotateX(90deg) scale(.62)", opacity: 0.4 }} />
              </div>
              <span className="nh-core" />
            </div>
          </div>
          <div className="nh-col-r">
            {STEPS.map((step, i) => (
              <div key={step.id} className={`nh-stxt${i === index ? " is-on" : ""}`} aria-hidden={i !== index}>
                <h3 className="nh-h3">{step.right}</h3>
                <p className="nh-body">{step.body}</p>
                <ul>{step.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="nh-rail">
          <div className="nh-wrap">
            {STEPS.map((step, i) => (
              <button key={step.id} type="button" data-n={String(i + 1).padStart(2, "0")} className={i <= index ? "is-done" : undefined}
                aria-current={i === index ? "step" : undefined} onClick={() => jump(i)}>
                <i />{String(i + 1).padStart(2, "0")} · {step.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
