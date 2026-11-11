import type { Metadata } from "next";
import { SciencePage } from "@/components/thop/pages/MenuPages";

export const metadata: Metadata = {
  title: "BIOVITY — Science",
  description: "Plain-language science behind biological age, the twelve hallmarks of ageing, and how BIOVITY measures them.",
};

export default function Page() {
  return <SciencePage variant="alternating" />;
}
