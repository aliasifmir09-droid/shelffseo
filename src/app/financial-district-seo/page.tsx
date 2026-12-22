import type { Metadata } from "next";
import { NycAreaView } from "@/components/marketing/nyc-area-view";
import { getNycAreaPage } from "@/lib/content/nyc-area-pages";
import { pageMetadata } from "@/lib/seo/site";

const page = getNycAreaPage("/financial-district-seo")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function NycAreaRoute() {
  return <NycAreaView page={page} />;
}
