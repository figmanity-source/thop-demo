import { ApprovedPage, approvedMetadata } from "@/components/thop/pages/ApprovedPage";

export const metadata = approvedMetadata("science");

export default function Page() {
  return <ApprovedPage path="science" variant="light" />;
}
