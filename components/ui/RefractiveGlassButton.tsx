"use client";

import { useRef, type ComponentProps } from "react";
import styles from "./RefractiveGlassButton.module.css";

export function RefractiveGlassButton({ children, className, onPointerEnter, ...props }: ComponentProps<"button">) {
  const reflection = useRef<HTMLSpanElement>(null);
  const sweep = useRef<Animation | null>(null);

  return (
    <button
      className={[styles.button, className].filter(Boolean).join(" ")}
      {...props}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (event.pointerType !== "mouse" || event.currentTarget.matches(":disabled") ||
          !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

        sweep.current?.cancel();
        sweep.current = reflection.current?.animate(
          [
            { transform: "translateX(-85%)", opacity: 0 },
            { opacity: .48, offset: .38 },
            { transform: "translateX(85%)", opacity: 0 },
          ],
          { duration: 850, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        ) ?? null;
      }}
    >
      <span className={styles.sweepClip} aria-hidden="true"><span ref={reflection} className={styles.reflection} /></span>
      <span className={styles.label}>{children}</span>
    </button>
  );
}
