import type { Metadata } from "next";
import { AboutPage } from "@/components/thop/pages/MenuPages";

export const metadata: Metadata = {
  title: "BIOVITY — About",
  description: "BIOVITY is a biological longevity centre in Mumbai. We measure what is happening, explain it in plain words, and stay with you.",
};

export default function Page() {
  return <AboutPage variant="alternating" />;
}
