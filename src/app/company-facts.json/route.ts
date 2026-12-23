import { buildCompanyFactsJson } from "@/lib/content/company-facts";

/** Machine-readable ShelfSEO facts for answer engines. */
export function GET() {
  return Response.json(buildCompanyFactsJson(), {
    headers: {
      "Cache-Control": "public, max-age=3600",
    },
  });
}
