import { NextResponse } from "next/server";
import { toolCategories, tools } from "@/lib/tools/catalog";

export async function GET() {
  return NextResponse.json({
    source: "sample",
    categories: toolCategories,
    tools: tools.map((t) => ({
      slug: t.slug,
      name: t.name,
      category: t.category,
      semrushEquivalent: t.semrushEquivalent,
      summary: t.summary,
      dataforseo: t.dataforseo,
    })),
  });
}
