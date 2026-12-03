import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing access to and use of the Bondre Neve & Associates informational website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalDocument type="terms" />;
}
