"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { canonicalPath, hrefFor } from "./paths";

export function VariantSwitcher() {
  const pathname = usePathname();
  const path = canonicalPath(pathname);
  const dark = hrefFor(path, "dark");
  const alternating = hrefFor(path, "alternating");
  const onAlternating = pathname === "/alternating" || pathname.startsWith("/alternating/");

  return (
    <nav className="switcher" aria-label="Design versions">
      <Link href={dark} className={onAlternating ? undefined : "active"} aria-current={onAlternating ? undefined : "page"}>
        Dark
      </Link>
      <Link href={alternating} className={onAlternating ? "active" : undefined} aria-current={onAlternating ? "page" : undefined}>
        Alternating
      </Link>
    </nav>
  );
}
