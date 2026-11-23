import type { Metadata } from "next";
import { HomePage } from "@/components/thop/HomePage";

export const metadata: Metadata = {
  title: "BIOVITY — THOP Original",
  description: "The original Human Optimisation Protocol homepage.",
};

export default function Page() {
  return <HomePage variant="dark" />;
}
