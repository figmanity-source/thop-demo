"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEnquiry } from "./EnquiryContext";
import type { Interest } from "./enquiry";

export function EnquireButton({
  interest = "THOP",
  className = "pill",
  style,
  id,
  children,
  onOpen,
}: {
  interest?: Interest;
  className?: string;
  style?: CSSProperties;
  id?: string;
  children: ReactNode;
  onOpen?: () => void;
}) {
  const { openEnquiry } = useEnquiry();
  return (
    <button
      id={id}
      className={className}
      style={style}
      type="button"
      onClick={() => {
        onOpen?.();
        openEnquiry(interest);
      }}
    >
      {children}
    </button>
  );
}
