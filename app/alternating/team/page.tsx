import type { Metadata } from "next";
import { TeamPage } from "@/components/thop/pages/MenuPages";

export const metadata: Metadata = {
  title: "BIOVITY — Team",
  description: "The people behind care at BIOVITY. Names and registration numbers are still to be confirmed.",
};

export default function Page() {
  return <TeamPage variant="alternating" />;
}
