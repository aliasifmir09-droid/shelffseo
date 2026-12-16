import type { Metadata } from "next";
import { AppShell } from "@/components/site/app-shell";
import { ProspectPitchPage } from "@/components/prospect/prospect-pitch-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/prospect-pitch",
  title: "Free prospect pitch — Before vs After",
  description:
    "Shareable Before vs After SEO + Agent Readiness pitch for agencies. ShelfSEO exclusives research suites and GEO trackers miss.",
});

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
