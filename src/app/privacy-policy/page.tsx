import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { PrivacyPolicyClient } from "@/components/privacy-terms/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}'s portfolio website.`,
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
