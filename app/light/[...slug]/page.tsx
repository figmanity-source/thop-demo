import { notFound } from "next/navigation";
import { ApprovedPage, approvedMetadata, approvedRouteParams, getApprovedContent } from "@/components/thop/pages/ApprovedPage";

type RouteProps = { params: Promise<{ slug: string[] }> };

export const generateStaticParams = approvedRouteParams;

export async function generateMetadata({ params }: RouteProps) {
  return approvedMetadata((await params).slug.join("/"));
}

export default async function Page({ params }: RouteProps) {
  const path = (await params).slug.join("/");
  if (!getApprovedContent(path)) notFound();
  return <ApprovedPage path={path} variant="light" />;
}
