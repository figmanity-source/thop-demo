"use client";

import { ReactLenis } from "lenis/react";
import { useRef, type ReactNode } from "react";
import { EnquiryProvider } from "./EnquiryContext";
import { EnquiryModal } from "./EnquiryModal";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PageLoader } from "./PageLoader";
import type { Variant } from "./types";
import { useScrollReveal } from "./useScrollReveal";
import { VariantSwitcher } from "./VariantSwitcher";
import { WhatsAppButton } from "./WhatsAppButton";

const lenisOptions = {
  autoRaf: true,
  anchors: true,
  lerp: 0.08,
  smoothWheel: true,
  respectReducedMotion: true,
  stopInertiaOnNavigate: true,
};

export function SiteFrame({
  variant,
  children,
  loader = false,
}: {
  variant: Variant;
  children: ReactNode;
  loader?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  return (
    <EnquiryProvider>
      <ReactLenis root options={lenisOptions}>
        <div className={`site variant-${variant}`} data-theme={variant} ref={rootRef}>
          {loader ? <PageLoader /> : null}
          <Header variant={variant} />
          {children}
          <Footer variant={variant} />
          <VariantSwitcher />
          <WhatsAppButton />
          <EnquiryModal />
        </div>
      </ReactLenis>
    </EnquiryProvider>
  );
}
