import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Website Disclaimer",
  description: "Important information about the purpose and limitations of the Bondre Neve & Associates website.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return <LegalDocument type="disclaimer" />;
}
