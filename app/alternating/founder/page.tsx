import type { Metadata } from "next";
import { FounderPage } from "@/components/thop/pages/MenuPages";

export const metadata: Metadata = {
  title: "BIOVITY — Founder",
  description: "Dr Praj Shendge, founder of BIOVITY and THOP.",
};

export default function Page() {
  return <FounderPage variant="alternating" />;
}
