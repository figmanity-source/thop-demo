import type { Metadata } from "next";
import { HomePage } from "@/components/thop/HomePage";

export const metadata: Metadata = {
  title: "BIOVITY — THOP Alternating",
  description: "The Human Optimisation Protocol in alternating graphite and off-white sections.",
};

export default function AlternatingPage() {
  return <HomePage variant="alternating" />;
}
