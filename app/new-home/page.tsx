import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { NewHomePage } from "@/components/new-home/NewHomePage";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--nh-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--nh-mono", display: "swap" });

export const metadata: Metadata = {
  title: "BIOVITY — THOP",
  description: "The Human Optimisation Protocol. Five connected stages of biological longevity care.",
};

export default function Page() {
  return <NewHomePage fontClassName={`${hanken.variable} ${plexMono.variable}`} />;
}
