import { buildLlmsTxt } from "@/lib/content/company-facts";

/** Indexable AI-oriented site map for answer engines. */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
