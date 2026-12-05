import type { Metadata } from "next";
import { buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";
import { PolicyDocument } from "@/components/policy/policy-document";

export function generateMetadata(): Metadata {
  return {
    title: "Terms of Service",
    description: "Terms of Service for using the zeropotz directory, workspaces, and managed campaigns.",
    alternates: { canonical: buildCanonicalUrl("/terms") },
    robots: getStaticPageRobots(true),
  };
}

export default async function TermsPage() {
  return <PolicyDocument filename="Zeropotz_Terms_of_Service.md" />;
}
