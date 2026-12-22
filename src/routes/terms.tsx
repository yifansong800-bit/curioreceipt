import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { termsSections } from "@/lib/legal-content";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions — Curio" },
      { name: "description", content: "Read the terms for using Curio, your content, artwork identification, and museum visit keepsakes." },
      { property: "og:title", content: "Terms and Conditions — Curio" },
      { property: "og:description", content: "Read the terms for using Curio, your content, artwork identification, and museum visit keepsakes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage title="Terms and Conditions" sections={termsSections} />;
}