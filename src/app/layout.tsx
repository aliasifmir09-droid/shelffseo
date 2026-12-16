import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { organizationJsonLd } from "@/lib/seo/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shelfseo.com"),
  title: {
    default: "ShelfSEO — SEO and AI visibility audits that show what to fix",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO helps businesses get found in Google and AI search. We audit every page, show what needs to be fixed, implement high-impact improvements, and report what changed.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://www.shelfseo.com" }],
  openGraph: {
    type: "website",
    url: "https://www.shelfseo.com",
    siteName: "ShelfSEO",
    title: "ShelfSEO — SEO and AI visibility audits that show what to fix",
    description:
      "Audit every important page, track fixes from detected to verified, and get development support when SEO needs a bigger build.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — SEO and AI visibility audits that show what to fix",
    description:
      "Audit every important page, track fixes from detected to verified, and get development support when SEO needs a bigger build.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--ss-bg)] font-sans text-[var(--ss-ink)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()),
          }}
        />
        {children}
      </body>
    </html>
  );
}
