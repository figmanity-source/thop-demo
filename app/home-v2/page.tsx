import type { Metadata } from "next";
import { HomePage } from "@/components/thop/HomePage";

export const metadata: Metadata = {
  title: "BIOVITY — THOP",
  description: "The Human Optimisation Protocol. Five connected stages of biological longevity care.",
};

export default function Page() {
  return <HomePage variant="dark" interactive naturalStepNavigation />;
}
