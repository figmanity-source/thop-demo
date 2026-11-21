import type { Metadata } from "next";
import { HomePage } from "@/components/thop/HomePage";

export const metadata: Metadata = {
  title: "BIOVITY — THOP Light",
  description: "The Human Optimisation Protocol in a light platinum metallic theme.",
};

export default function LightPage() {
  return <HomePage variant="light" interactive />;
}
