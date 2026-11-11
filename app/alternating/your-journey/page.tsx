import type { Metadata } from "next";
import { YourJourneyPage } from "@/components/thop/pages/MenuPages";

export const metadata: Metadata = {
  title: "BIOVITY — Your Journey",
  description: "What happens from the first conversation to follow-up at the BIOVITY Centre, Mumbai.",
};

export default function Page() {
  return <YourJourneyPage variant="alternating" />;
}
