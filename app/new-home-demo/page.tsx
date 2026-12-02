import type { Metadata } from "next";
import NewHomeDemo from "@/components/new-home-demo/NewHomeDemo";
import { EnquiryProvider } from "@/components/thop/EnquiryContext";
import { EnquiryModal } from "@/components/thop/EnquiryModal";

export const metadata: Metadata = {
  title: "BIOVITY — THOP · New home demo",
  description: "Your biology is your greatest asset. Understand it. Invest in it.",
};

export default function Page() {
  return (
    <EnquiryProvider>
      <NewHomeDemo />
      <div className="site variant-dark lg-site-scope"><EnquiryModal /></div>
    </EnquiryProvider>
  );
}
