import { HeroMachineMount } from "@/components/marketing/hero-machine-mount";
import { HeroStoryMount } from "@/components/marketing/hero-story-mount";
import { HeroWordMotion } from "@/components/marketing/hero-word-motion";
import { PageSectionMotion } from "@/components/marketing/page-section-motion";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ss-bg)]">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <HeroStoryMount />
      <HeroMachineMount />
      <HeroWordMotion />
      <PageSectionMotion />
      <SiteFooter />
    </div>
  );
}
