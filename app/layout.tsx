import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "BIOVITY | THOP", description: "The Human Optimisation Protocol" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
