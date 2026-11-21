import type { Variant } from "./types";

export const MENU = [
  { path: "/", label: "THOP" },
  { path: "/home-v2", label: "Home V2" },
  { path: "/pathways", label: "Pathways" },
  { path: "/science", label: "Science" },
  { path: "/your-journey", label: "Your Journey" },
  { path: "/about", label: "About" },
  { path: "/journal", label: "Journal" },
  { path: "/member-login", label: "Member sign in" },
] as const;

export function hrefFor(path: string, variant: Variant) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (variant === "dark" || clean === "/home-v2") return clean;
  if (clean === "/" || clean.startsWith("/#")) return `/light${clean.slice(1)}`;
  return `/light${clean}`;
}

export function canonicalPath(pathname: string) {
  if (pathname === "/light" || pathname === "/alternating") return "/";
  if (pathname.startsWith("/light/")) return pathname.slice("/light".length) || "/";
  if (pathname.startsWith("/alternating/")) return pathname.slice("/alternating".length) || "/";
  return pathname || "/";
}
