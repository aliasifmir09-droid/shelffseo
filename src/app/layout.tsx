import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteChrome } from "@/components/site/site-chrome";
import { localBusinessJsonLd } from "@/lib/seo/geo";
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
    default: "ShelfSEO — Websites, SEO, and apps for U.S. businesses",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO is a U.S. website, SEO, and app development agency. SEO-ready websites, Google and AI search visibility, and mobile apps for growing businesses.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://www.shelfseo.com" }],
  creator: "ShelfSEO",
  publisher: "ShelfSEO",
  category: "business",
  keywords: [
    "SEO company NYC",
    "SEO agency New York",
    "New York SEO company",
    "nationwide SEO company",
    "USA SEO services",
    "website development",
    "SEO agency",
    "local SEO",
    "national SEO",
    "SEO audit",
    "Jackson Heights SEO",
    "Queens SEO agency",
  ],
  openGraph: {
    type: "website",
    url: "https://www.shelfseo.com",
    siteName: "ShelfSEO",
    locale: "en_US",
    title: "ShelfSEO — Websites, SEO, and apps for U.S. businesses",
    description:
      "SEO-ready websites, measurable SEO (including AI search visibility), and custom apps for local businesses, growing brands, and corporate teams.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — Websites, SEO, and apps for U.S. businesses",
    description:
      "SEO-ready websites, measurable SEO (including AI search visibility), and custom apps for local businesses, growing brands, and corporate teams.",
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
            __html: JSON.stringify([organizationJsonLd(), localBusinessJsonLd()]),
          }}
        />
        <SiteChrome />
        {children}
      </body>
    </html>
  );
}
