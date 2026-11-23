"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { canonicalPath, hrefFor } from "./paths";

export function VariantSwitcher() {
  const pathname = usePathname();
  const path = canonicalPath(pathname);
  const dark = hrefFor(path, "dark");
  const light = hrefFor(path === "/home-v1" || path === "/home-v2" ? "/" : path, "light");
  const onLight = pathname === "/light" || pathname.startsWith("/light/");

  return (
    <nav className="switcher" aria-label="Theme">
      <Link href={dark} className={onLight ? undefined : "active"} aria-current={onLight ? undefined : "page"}>
        Dark
      </Link>
      <Link href={light} className={onLight ? "active" : undefined} aria-current={onLight ? "page" : undefined}>
        Light
      </Link>
    </nav>
  );
}
