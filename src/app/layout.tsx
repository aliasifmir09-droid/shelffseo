import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteChrome } from "@/components/site/site-chrome";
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
    default: "ShelfSEO — Nationwide U.S. SEO agency | audits, fixes, websites",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO is an SEO company. We audit websites, fix ranking problems, build SEO-ready sites, and prove what improved with Detected → Verified reporting.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://www.shelfseo.com" }],
  creator: "ShelfSEO",
  publisher: "ShelfSEO",
  category: "business",
  keywords: [
    "SEO agency",
    "national SEO",
    "local SEO",
    "SEO audit",
    "website development",
    "New York SEO",
  ],
  openGraph: {
    type: "website",
    url: "https://www.shelfseo.com",
    siteName: "ShelfSEO",
    locale: "en_US",
    title: "ShelfSEO — Nationwide U.S. SEO agency",
    description:
      "Audit every important page, fix ranking problems, and prove what improved — with SEO-first websites when you need a new site.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — Nationwide U.S. SEO agency",
    description:
      "Audit every important page, fix ranking problems, and prove what improved — with SEO-first websites when you need a new site.",
  },
  icons: {
    icon: [{ url: "/brand/logo.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon" }],
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#0B1220",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0B1220" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1220" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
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
        <SiteChrome />
        {children}
      </body>
    </html>
  );
}
