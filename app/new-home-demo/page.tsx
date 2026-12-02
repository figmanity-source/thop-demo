import type { Metadata } from "next";
import NewHomeDemo from "@/components/new-home-demo/NewHomeDemo";

export const metadata: Metadata = {
  title: "BIOVITY — THOP · New home demo",
  description: "Your biology is your greatest asset. Understand it. Invest in it.",
};

export default function Page() {
  return <NewHomeDemo />;
}
