import type { Metadata } from "next";
import { MembersPage } from "@/components/thop/pages/MenuPages";

export const metadata: Metadata = {
  title: "BIOVITY — Member sign-in",
  description: "Patient, team and admin sign-in is not open in this preview.",
};

export default function Page() {
  return <MembersPage variant="alternating" />;
}