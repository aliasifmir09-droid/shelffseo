import { buildLlmsFullTxt } from "@/lib/content/company-facts";

/** Extended machine-readable company facts for answer engines. */
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
