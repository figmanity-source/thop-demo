"use client";

import gsap from "gsap";
import { useEffect, useId, useRef, useState } from "react";

export function PageLoader() {
  const [value, setValue] = useState(0);
  const [hidden, setHidden] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const complete = value === 100;
  const angle = (value * 3.6 - 40) * Math.PI / 180;

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let loaded = document.readyState === "complete";
    let fontsReady = !document.fonts || document.fonts.status === "loaded";
    let fr = 0;
    let finishingAt: number | undefined;
    let finishFrom = 0;
    let shown = 0;
    let stopped = false;
    let exit: gsap.core.Timeline | undefined;

    const onLoad = () => { loaded = true; };
    window.addEventListener("load", onLoad, { once: true });
    void document.fonts?.ready.then(() => { fontsReady = true; });

    const revealPage = (finished: boolean) => {
      const hold = finished && !reduced ? .64 : 0;
      const duration = reduced ? .16 : .74;
      exit = gsap.timeline({
        onComplete: () => {
          element.classList.add("is-done");
          setHidden(true);
        },
      });
      if (!reduced) {
        exit.to(element.querySelector(".loader-readout"), { opacity: 0, y: -7, duration: .36, ease: "power2.inOut" }, hold);
        exit.to(element.querySelector(".loader-instrument"), { scale: 1.09, duration, ease: "power2.inOut" }, hold);
        exit.to(element.querySelector(".loader-curves"), { scale: 1.11, duration, ease: "sine.inOut" }, hold);
      }
      exit.to(element, { opacity: 0, duration, ease: "power2.inOut" }, hold);
    };

    const tick = (now: number) => {
      if (stopped) return;
      const elapsed = now - started;
      if (loaded && fontsReady && reduced) {
        setValue(100);
        revealPage(true);
        return;
      }
      if (loaded && fontsReady && elapsed >= 540 && finishingAt === undefined) {
        finishingAt = now;
        finishFrom = shown;
      }
      if (finishingAt !== undefined) {
        const progress = Math.min(1, (now - finishingAt) / 340);
        shown = Math.floor(finishFrom + (100 - finishFrom) * (1 - (1 - progress) ** 2));
        setValue(shown);
        if (progress === 1) {
          revealPage(true);
          return;
        }
      } else if (elapsed >= 6500) {
        // A stalled resource must not keep the page covered or report completion.
        revealPage(false);
        return;
      } else if (!reduced) {
        shown = Math.floor(94 * (1 - Math.exp(-elapsed / 620)));
        setValue(shown);
      }
      fr = window.requestAnimationFrame(tick);
    };

    fr = window.requestAnimationFrame(tick);
    return () => {
      stopped = true;
      window.cancelAnimationFrame(fr);
      window.removeEventListener("load", onLoad);
      exit?.kill();
      gsap.killTweensOf(element);
      element.style.opacity = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div id="pageLoader" ref={root} className={complete ? "is-complete" : undefined}>
      <svg className="loader-curves" aria-hidden="true" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={id + "-upper"} x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#8c9eb1" stopOpacity="0" />
            <stop offset=".55" stopColor="#e6f1ff" />
            <stop offset="1" stopColor="#9fb2c9" stopOpacity=".12" />
          </linearGradient>
          <linearGradient id={id + "-lower"} x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#9fb2c9" stopOpacity=".09" />
            <stop offset=".53" stopColor="#e6f1ff" />
            <stop offset="1" stopColor="#8c9eb1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="loader-curve loader-curve-upper" stroke={`url(#${id}-upper)`}>
          <path className="loader-curve-bloom" d="M-95 702C62 397 281 126 579-33" />
          <path className="loader-curve-line" pathLength="1" d="M-95 702C62 397 281 126 579-33" />
        </g>
        <g className="loader-curve loader-curve-lower" stroke={`url(#${id}-lower)`}>
          <path className="loader-curve-bloom" d="M516 825C922 788 1256 690 1543 373" />
          <path className="loader-curve-line" pathLength="1" d="M516 825C922 788 1256 690 1543 373" />
        </g>
      </svg>

      <div className="loader-instrument">
        <svg className="loader-ring" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id={id + "-ring"} x1="0" y1="1" x2="1" y2="0">
              <stop stopColor="#f3f8ff" />
              <stop offset=".45" stopColor="#758294" />
              <stop offset=".71" stopColor="#546170" />
              <stop offset="1" stopColor="#f5faff" />
            </linearGradient>
          </defs>
          <circle className="loader-ring-track" cx="50" cy="50" r="45" />
          {value > 0 && <>
            <circle className="loader-ring-progress" cx="50" cy="50" r="45" pathLength="100"
              transform="rotate(-40 50 50)" stroke={`url(#${id}-ring)`} strokeDasharray="100" strokeDashoffset={100 - value} />
            <circle className="loader-ring-tip" cx={50 + 45 * Math.cos(angle)} cy={50 + 45 * Math.sin(angle)} r="1.65" />
          </>}
        </svg>

        <div className="loader-readout">
          <svg className="loader-wave-mark" viewBox="0 0 76 42" aria-hidden="true">
            <path d="M2 30c12-10 21-4 31 1 8 4 14 4 21 0-7 9-16 10-26 5C18 31 12 26 2 30Zm11-10c13-10 22-4 32 1 8 4 14 4 22 0-8 9-17 10-27 5-10-5-17-10-27-6ZM28 10C42 0 51 6 60 11c6 3 10 3 15 1-5 6-11 7-18 4-11-5-18-10-29-6Z" />
          </svg>
          <div id="loaderNumber" aria-hidden="true">{value}%</div>
          <div className="loader-status" role="status">
            <span>{complete ? "Loading complete" : "Loading"}</span>
            {!complete && <span className="loader-dots" aria-hidden="true">…</span>}
          </div>
          <svg className="loader-check" viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="19" pathLength="1" />
            <path d="m14 22 5 5 11-12" pathLength="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}
