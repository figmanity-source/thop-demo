"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const duration = reduced ? 0 : 1700;
    let loaded = document.readyState === "complete";
    let frame = 0;
    let hideTimer = 0;
    let removeTimer = 0;

    const onLoaded = () => {
      loaded = true;
    };
    window.addEventListener("load", onLoaded, { once: true });

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = duration ? Math.min(1, elapsed / duration) : 1;
      const ready = loaded || elapsed > 4500;
      const shown = Math.floor(progress * 100);
      setValue(ready ? shown : Math.min(99, shown));
      if (progress >= 1 && ready) {
        setValue(100);
        hideTimer = window.setTimeout(() => {
          setDone(true);
          removeTimer = window.setTimeout(() => setHidden(true), reduced ? 0 : 700);
        }, reduced ? 0 : 250);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoaded);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div id="pageLoader" className={done ? "is-done" : undefined} role="status" aria-label="Loading website">
      <div id="loaderNumber" aria-hidden="true">
        {value}%
      </div>
    </div>
  );
}
