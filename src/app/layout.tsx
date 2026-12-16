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
    default: "ShelfSEO — SEO agency for max Google & AI search reach",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO is an SEO company. Maximize Google rankings and AI search visibility — audits, fixes, websites, and Detected → Verified reporting.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://www.shelfseo.com" }],
  creator: "ShelfSEO",
  publisher: "ShelfSEO",
  category: "business",
  keywords: [
    "SEO agency",
    "national SEO",
    "local SEO",
    "AI search visibility",
    "SEO audit",
    "website development",
    "New York SEO",
  ],
  openGraph: {
    type: "website",
    url: "https://www.shelfseo.com",
    siteName: "ShelfSEO",
    locale: "en_US",
    title: "ShelfSEO — Max reach on Google and AI search",
    description:
      "SEO company for Google rankings and AI answer visibility — audits, fixes, SEO-first websites, verified results.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — Max reach on Google and AI search",
    description:
      "SEO company for Google rankings and AI answer visibility — audits, fixes, SEO-first websites, verified results.",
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
