import type { Metadata } from "next";
import { LiquidSwitchDemo } from "./LiquidSwitchDemo";

export const metadata: Metadata = {
  title: "BIOVITY | Liquid Glass Switch",
  robots: { index: false, follow: false },
};

export default function LiquidSwitchDemoPage() {
  return <LiquidSwitchDemo />;
}
