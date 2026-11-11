import type { Metadata } from "next";
import { BioblueprintPage } from "@/components/thop/pages/MenuPages";

export const metadata: Metadata = {
  title: "BIOVITY — BIOBLUEPRINT",
  description: "Three tests map your biology: Cell Score, blood markers and NutriDNA. A clinician explains the results.",
};

export default function Page() {
  return <BioblueprintPage variant="alternating" />;
}
