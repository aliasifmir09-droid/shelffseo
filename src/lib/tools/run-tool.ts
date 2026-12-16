import { buildToolPayload } from "@/lib/tools/sample-data";
import type { ToolPayload } from "@/lib/tools/sample-data";

/**
 * Tool runner — sample payloads today.
 * When DATAFORSEO_LOGIN/PASSWORD are bound, Week-4 proxy swaps builders per slug.
 */
export async function runTool(slug: string): Promise<ToolPayload | null> {
  const hasLiveKeys =
    Boolean(process.env.DATAFORSEO_LOGIN) &&
    Boolean(process.env.DATAFORSEO_PASSWORD);
  void hasLiveKeys;
  return buildToolPayload(slug);
}
