import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { privacySections } from "@/lib/legal-content";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Curio" },
      {
        name: "description",
        content:
          "Read how Curio handles your photos, visit data, and privacy when you create museum visit receipts.",
      },
      { property: "og:title", content: "Privacy Policy — Curio" },
      {
        property: "og:description",
        content:
          "Read how Curio handles your photos, visit data, and privacy when you create museum visit receipts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={privacySections} />;
}
