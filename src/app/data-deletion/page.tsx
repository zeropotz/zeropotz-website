import type { Metadata } from "next";
import { buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";
import { PolicyDocument } from "@/components/policy/policy-document";

export function generateMetadata(): Metadata {
  return {
    title: "Data Deletion",
    description:
      "How to disconnect social accounts, request deletion of provider data, close your zeropotz account, or withdraw a public listing.",
    alternates: { canonical: buildCanonicalUrl("/data-deletion") },
    robots: getStaticPageRobots(true),
  };
}

export default async function DataDeletionPage() {
  return <PolicyDocument filename="Zeropotz_Data_Deletion.md" />;
}
