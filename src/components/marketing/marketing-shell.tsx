import { HeroMachineMount } from "@/components/marketing/hero-machine-mount";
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
      <HeroMachineMount />
      <HeroWordMotion />
      <PageSectionMotion />
      <SiteFooter />
    </div>
  );
}
