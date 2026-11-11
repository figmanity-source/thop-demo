"use client";

import { ArrowDown, ArrowUpRight, Menu, X, type LucideProps } from "lucide-react";

function Glyph({ icon: Icon, size = 14, ...props }: { icon: typeof ArrowUpRight } & LucideProps) {
  return <Icon aria-hidden className="lucide" size={size} strokeWidth={1.75} {...props} />;
}

export function ArrowIcon(props: LucideProps) {
  return <Glyph icon={ArrowUpRight} {...props} />;
}

export function DownIcon(props: LucideProps) {
  return <Glyph icon={ArrowDown} size={12} {...props} />;
}

export function MenuIcon(props: LucideProps) {
  return <Glyph icon={Menu} size={16} {...props} />;
}

export function CloseIcon(props: LucideProps) {
  return <Glyph icon={X} size={18} {...props} />;
}
