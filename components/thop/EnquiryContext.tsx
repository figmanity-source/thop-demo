"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Interest } from "./enquiry";

type EnquiryContextValue = {
  isOpen: boolean;
  interest: Interest;
  openEnquiry: (interest?: Interest) => void;
  closeEnquiry: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [interest, setInterest] = useState<Interest>("THOP");
  const openEnquiry = useCallback((next: Interest = "THOP") => {
    setInterest(next);
    setOpen(true);
  }, []);
  const closeEnquiry = useCallback(() => setOpen(false), []);
  const value = useMemo<EnquiryContextValue>(
    () => ({ isOpen, interest, openEnquiry, closeEnquiry }),
    [closeEnquiry, interest, isOpen, openEnquiry],
  );
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used within EnquiryProvider");
  return value;
}
