import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import "./metallic.css";
import "./cinematic-home.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BIOVITY | THOP",
    template: "%s",
  },
  description: "The Human Optimisation Protocol",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
