import type { Metadata } from "next";
import { AppShell } from "@/components/site/app-shell";
import { ProspectPitchPage } from "@/components/prospect/prospect-pitch-page";

export const metadata: Metadata = {
  title: "Free Prospect Pitch — Before vs After",
  description:
    "Shareable Before vs After SEO + Agent Readiness pitch for agencies. ShelfSEO exclusives Semrush and GEO trackers miss.",
};

export default function Page() {
  return (
    <AppShell
      eyebrow="Agency toolkit"
      title="Prospect pitch"
      hideTitle
    >
      <ProspectPitchPage />
    </AppShell>
  );
}
