import { ApprovedPage, approvedMetadata } from "@/components/thop/pages/ApprovedPage";

export const metadata = approvedMetadata("founder");

export default function Page() {
  return <ApprovedPage path="founder" variant="light" />;
}
