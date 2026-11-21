import { ApprovedPage, approvedMetadata } from "@/components/thop/pages/ApprovedPage";

export const metadata = approvedMetadata("your-journey");

export default function Page() {
  return <ApprovedPage path="your-journey" variant="light" />;
}
