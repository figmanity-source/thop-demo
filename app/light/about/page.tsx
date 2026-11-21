import { ApprovedPage, approvedMetadata } from "@/components/thop/pages/ApprovedPage";

export const metadata = approvedMetadata("about");

export default function Page() {
  return <ApprovedPage path="about" variant="light" />;
}
