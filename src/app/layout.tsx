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
    default: "ShelfSEO — SEO and AI visibility audits that show what to fix",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO helps businesses get found in Google and AI search. We audit every page, show what needs to be fixed, implement high-impact improvements, and report what changed.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://www.shelfseo.com" }],
  creator: "ShelfSEO",
  publisher: "ShelfSEO",
  category: "business",
  keywords: [
    "SEO agency",
    "AI visibility",
    "website development",
    "national SEO",
    "local SEO",
    "New York SEO",
  ],
  openGraph: {
    type: "website",
    url: "https://www.shelfseo.com",
    siteName: "ShelfSEO",
    locale: "en_US",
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
