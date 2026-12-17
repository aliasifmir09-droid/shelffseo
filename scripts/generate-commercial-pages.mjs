import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Keep in sync with commercialLandingSlugs — read from built list by parsing file.
const source = fs.readFileSync(
  path.join(root, "src/lib/content/commercial-landings.ts"),
  "utf8",
);
const paths = [...source.matchAll(/path:\s*"(\/[^"]+)"/g)].map((m) => m[1]);

const template = (slugPath) => `import type { Metadata } from "next";
import { CommercialLandingView } from "@/components/marketing/commercial-landing-view";
import { getCommercialLanding } from "@/lib/content/commercial-landings";
import { pageMetadata } from "@/lib/seo/site";

const page = getCommercialLanding("${slugPath}")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function CommercialLandingPage() {
  return <CommercialLandingView page={page} />;
}
`;

let created = 0;
for (const p of paths) {
  const dir = path.join(root, "src/app", p.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "page.tsx");
  if (fs.existsSync(file)) {
    // Overwrite generated commercial pages to stay in sync
  }
  fs.writeFileSync(file, template(p));
  created += 1;
}

console.log(`Generated ${created} commercial landing pages`);
