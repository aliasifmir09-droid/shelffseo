import type { Metadata } from "next";
import { Suspense } from "react";
import { CustomerLogin } from "@/components/auth/customer-login";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/login",
  title: "Customer login",
  description:
    "Log in to your ShelfSEO dashboard with Gmail or create an account, then run your free SEO report.",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="ss-login-shell">
          <p className="ss-login-copy">Loading login…</p>
        </div>
      }
    >
      <CustomerLogin />
    </Suspense>
  );
}
