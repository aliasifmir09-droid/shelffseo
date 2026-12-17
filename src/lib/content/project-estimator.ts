/** Client-side website / app cost estimator — ranges match published packages. */

export type ProjectKind = "website" | "app" | "both";

export type EstimatorAnswers = {
  kind: ProjectKind;
  pages: "5" | "15" | "40" | "unknown";
  needsEcommerce: boolean;
  needsBooking: boolean;
  needsSeoOngoing: boolean;
  appScope: "mvp" | "growth" | "product" | "none";
  platforms: "one" | "both" | "na";
};

export type EstimatorResult = {
  low: number;
  high: number;
  packageHint: string;
  href: string;
  notes: string[];
  timeline: string;
};

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

export function estimateProject(a: EstimatorAnswers): EstimatorResult {
  const notes: string[] = [];
  let low = 0;
  let high = 0;
  let packageHint = "Talk to ShelfSEO";
  let href = "/contact";
  let timeline = "Scoped after discovery";

  if (a.kind === "website" || a.kind === "both") {
    if (a.pages === "5" && !a.needsEcommerce) {
      low += 1000;
      high += a.needsBooking ? 2500 : 1500;
      packageHint = "SEO Starter Website";
      href = "/websites/starter";
      timeline = "7–10 business days after content";
      notes.push("Starter covers up to 5 pages with basic SEO.");
      if (a.needsBooking) {
        notes.push("Booking/payments are add-ons above Starter.");
      }
    } else if (a.pages === "15" || (a.pages === "5" && a.needsEcommerce)) {
      low += a.needsEcommerce ? 3000 : 2500;
      high += a.needsEcommerce ? 8000 : 5000;
      packageHint = a.needsEcommerce ? "Growth / ecommerce scope" : "Growth Website";
      href = "/websites/growth";
      timeline = "14–21 business days typical";
      notes.push("Growth fits 10–15 pages with SEO mapping and conversion paths.");
    } else {
      low += 10000;
      high += 25000;
      packageHint = "Corporate Website";
      href = "/websites/corporate";
      timeline = "6–14 weeks phased after discovery";
      notes.push("Corporate covers design systems, CMS, integrations, and SEO migration.");
    }
    if (a.needsSeoOngoing) {
      notes.push("Optional SEO retainer typically $750–$2,500+/mo after launch.");
    }
  }

  if (a.kind === "app" || a.kind === "both") {
    const scope = a.appScope === "none" ? "mvp" : a.appScope;
    if (scope === "mvp") {
      low += 8000;
      high += a.platforms === "both" ? 18000 : 15000;
      if (a.kind === "app") {
        packageHint = "Mobile MVP";
        href = "/mobile-apps";
        timeline = "8–14 weeks after discovery";
      } else {
        notes.push("App MVP layered on website estimate (from $8,000).");
      }
    } else if (scope === "growth") {
      low += 15000;
      high += 40000;
      if (a.kind === "app") {
        packageHint = "Growth app";
        href = "/mobile-apps";
        timeline = "12–22 weeks";
      } else {
        notes.push("Growth app scope typically $15,000–$40,000.");
      }
    } else {
      low += 40000;
      high += 120000;
      if (a.kind === "app") {
        packageHint = "Product build";
        href = "/mobile-apps";
        timeline = "Phased after discovery";
      } else {
        notes.push("Complex product apps are phased from $40,000+.");
      }
    }
    if (a.platforms === "both" && scope === "mvp") {
      notes.push("Dual-store MVPs trend toward the high end of the MVP band.");
    }
  }

  if (a.kind === "both") {
    packageHint = "Website + app program";
    href = "/start-project";
    timeline = "Phased — website often ships first";
    notes.push("Many clients launch the website first, then the app MVP.");
  }

  notes.push("Final quote is written after scope — ranges are not invoices.");
  notes.push(
    `Estimate band: ${money(low)}–${money(high)}. Call ShelfSEO to lock scope.`,
  );

  return { low, high, packageHint, href, notes, timeline };
}

export function formatEstimateRange(result: EstimatorResult): string {
  if (result.low === result.high) return money(result.low);
  return `${money(result.low)}–${money(result.high)}`;
}
