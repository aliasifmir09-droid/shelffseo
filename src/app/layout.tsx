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
    default: "ShelfSEO — Nationwide SEO company from NYC",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO is a nationwide SEO company based in New York City. Free SEO report, Fix Sprints, NYC and U.S. metro SEO — websites and apps when you need them.",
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
    title: "ShelfSEO — SEO company for NYC, New York & nationwide",
    description:
      "SEO company in NYC helping businesses rank in New York City, across New York, and nationwide — websites, Google SEO, and AI search visibility.",
    images: [
      {
        url: "/brand/icon-512.png",
        width: 512,
        height: 512,
        alt: "ShelfSEO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — SEO company for NYC, New York & nationwide",
    description:
      "SEO company in NYC helping businesses rank in New York City, across New York, and nationwide — websites, Google SEO, and AI search visibility.",
    images: ["/brand/icon-512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-icon" },
    ],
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
  viewportFit: "cover",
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
