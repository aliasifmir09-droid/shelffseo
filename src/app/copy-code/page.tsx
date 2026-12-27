import type { Metadata } from "next";
import { CopyLoginCode } from "@/components/auth/copy-login-code";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/copy-code",
  title: "Copy login code",
  description: "Copy the ShelfSEO login code, then paste it on the login page.",
  noIndex: true,
});

export default function CopyCodePage() {
  return <CopyLoginCode />;
}
