import type { ComponentProps } from "react";
import styles from "./RefractiveGlassButton.module.css";

export function RefractiveGlassButton({ children, className, ...props }: ComponentProps<"button">) {
  return (
    <button className={[styles.button, className].filter(Boolean).join(" ")} {...props}>
      <span className={styles.label}>{children}</span>
    </button>
  );
}
