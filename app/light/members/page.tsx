import { ApprovedPage, approvedMetadata } from "@/components/thop/pages/ApprovedPage";

export const metadata = approvedMetadata("member-login");

export default function Page() {
  return <ApprovedPage path="member-login" variant="light" />;
}
