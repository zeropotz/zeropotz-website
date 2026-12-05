import type { Metadata } from "next";
import { buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";
import { PolicyDocument } from "@/components/policy/policy-document";

export function generateMetadata(): Metadata {
  return {
    title: "Privacy Policy",
    description: "Privacy Policy for zeropotz.com and app.zeropotz.com.",
    alternates: { canonical: buildCanonicalUrl("/privacy") },
    robots: getStaticPageRobots(true),
  };
}

export default async function PrivacyPage() {
  return <PolicyDocument filename="Zeropotz_Privacy_Policy.md" />;
}
