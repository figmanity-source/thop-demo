import type { Variant } from "./types";

export const MENU = [
  { path: "/", label: "THOP" },
  { path: "/bioblueprint", label: "BIOBLUEPRINT" },
  { path: "/science", label: "SCIENCE" },
  { path: "/your-journey", label: "YOUR JOURNEY" },
  { path: "/about", label: "ABOUT" },
  { path: "/members", label: "MEMBER LOGIN" },
] as const;

export function hrefFor(path: string, variant: Variant) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (variant === "dark") return clean;
  if (clean === "/") return "/alternating";
  return `/alternating${clean}`;
}

export function canonicalPath(pathname: string) {
  if (pathname === "/alternating") return "/";
  if (pathname.startsWith("/alternating/")) return pathname.slice("/alternating".length) || "/";
  return pathname || "/";
}
