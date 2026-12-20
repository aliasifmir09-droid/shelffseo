import type { PagePreview } from "@/lib/url-test/page-preview";
import type { UrlTestIssue } from "@/lib/url-test/analyze";

export type GrowthFixStatus = "found" | "applied" | "verified" | "returned";

export type GrowthIssue = {
  id: string;
  severity: string;
  title: string;
  detail: string;
};

export function fixTextForIssue(
  issue: UrlTestIssue | GrowthIssue,
  preview: PagePreview | undefined,
  hostname: string,
): string {
  const title = preview?.title?.trim() || "";
  const description = preview?.description?.trim() || "";

  switch (issue.id) {
    case "http-status":
      return `Make ${hostname} return a normal page for this URL. A 4xx or 5xx response stops search from using the page. Re-scan after the page loads.`;
    case "no-title":
      return `Add a title tag for ${hostname}. Use the business name and what this page offers, between 30 and 65 characters.`;
    case "title-length":
      return title
        ? `Rewrite the title so it is 30 to 65 characters. The live title is “${title}” (${title.length} characters). Keep the business name and the main offer.`
        : "Rewrite the title so it is 30 to 65 characters, with the business name and the main offer.";
    case "no-description":
      return `Add a meta description of 70 to 165 characters that says what ${hostname} offers and why someone should open the page.`;
    case "description-length":
      return description
        ? `Rewrite the meta description so it is 70 to 165 characters. The live description is ${description.length} characters.`
        : "Rewrite the meta description so it is 70 to 165 characters.";
    case "no-h1":
      return "Add one H1 that names the page. Use the same offer as the title, in plain words.";
    case "dup-h1":
      return "Keep one H1. Change the extra H1 headings to H2 so the page has a single main heading.";
    case "noindex":
      return "Remove the noindex robots tag if this page should appear in search. Leave noindex only on pages that must stay private.";
    case "no-canonical":
      return `Add a canonical link to the preferred URL for this page, for example https://${hostname}/.`;
    case "no-schema":
      return "Add JSON-LD that matches the page: Organization or LocalBusiness for a company page, with the real name, URL, and phone. Do not add reviews or prices that are not on the page.";
    case "thin-content":
      return "Add the missing facts a visitor needs: what you sell, where you serve, and how to contact you. Use real details from the business.";
    case "cwv-lcp":
      return "Speed up the largest image or text block on mobile. Compress the hero image, and avoid loading it late.";
    case "cwv-inp":
      return "Reduce work that blocks taps on mobile. Defer non-essential scripts until after the page is usable.";
    case "cwv-cls":
      return "Reserve space for images, ads, and banners so the page does not jump while it loads.";
    case "crawl-failed":
      return "Make the website public over HTTPS and allow the page to be fetched. Then scan again.";
    default:
      return `Fix this on the live page: ${issue.title}. Then scan again so ShelfSEO can confirm the change stayed.`;
  }
}
