import Link from "next/link";
import type { Variant } from "./types";

export function VariantSwitcher({ current }: { current: Variant }) {
  return (
    <nav className="switcher" aria-label="Design versions">
      <Link href="/" className={current === "dark" ? "active" : undefined} aria-current={current === "dark" ? "page" : undefined}>
        Dark
      </Link>
      <Link
        href="/alternating"
        className={current === "alternating" ? "active" : undefined}
        aria-current={current === "alternating" ? "page" : undefined}
      >
        Alternating
      </Link>
    </nav>
  );
}
