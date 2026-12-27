import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginBackdrop } from "@/components/auth/login-backdrop";
import { CustomerLogin } from "@/components/auth/customer-login";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/login",
  title: "Customer login",
  description:
    "Log in to your ShelfSEO dashboard with Google or an email code. No password.",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="ss-login-shell">
          <LoginBackdrop />
          <div className="ss-login-card">
            <p className="ss-login-copy">Loading login…</p>
          </div>
        </div>
      }
    >
      <CustomerLogin />
    </Suspense>
  );
}
