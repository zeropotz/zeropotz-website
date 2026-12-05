import type { Metadata } from "next";
import { buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";
import { PolicyDocument } from "@/components/policy/policy-document";

export function generateMetadata(): Metadata {
  return {
    title: "Directory Standards",
    description:
      "How zeropotz publishes, reviews, verifies, corrects, and withdraws public creator and brand listings.",
    alternates: { canonical: buildCanonicalUrl("/directory-standards") },
    robots: getStaticPageRobots(true),
  };
}

export default async function DirectoryStandardsPage() {
  return <PolicyDocument filename="Zeropotz_Directory_Standards.md" />;
}
