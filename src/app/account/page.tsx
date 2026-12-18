import type { Metadata } from "next";
import { CustomerAccount } from "@/components/auth/customer-account";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/account",
  title: "Your dashboard",
  description: "Your ShelfSEO project status — Detected through Verified.",
  noIndex: true,
});

export default function AccountPage() {
  return <CustomerAccount />;
}
