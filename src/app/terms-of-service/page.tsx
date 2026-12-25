import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { TermsOfUseClient } from "@/components/privacy-terms/TermsOfUseClient";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${siteConfig.name}'s portfolio website.`,
};

export default function TermsOfUsePage() {
  return <TermsOfUseClient />;
}
