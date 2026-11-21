import { ApprovedPage, approvedMetadata } from "@/components/thop/pages/ApprovedPage";

export const metadata = approvedMetadata("team");

export default function Page() {
  return <ApprovedPage path="team" variant="light" />;
}
