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
    default: "ShelfSEO — Build better. Rank higher. Grow faster.",
    template: "%s · ShelfSEO",
  },
  description:
    "NYC-based digital growth company for SEO, websites, ecommerce, mobile apps, custom software, and AI solutions — serving New York City, the U.S., and worldwide.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://www.shelfseo.com" }],
  openGraph: {
    type: "website",
    url: "https://www.shelfseo.com",
    siteName: "ShelfSEO",
    title: "ShelfSEO — Build better. Rank higher. Grow faster.",
    description:
      "SEO, websites, mobile apps, custom software, and AI solutions for businesses in NYC, the USA, and worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — Build better. Rank higher. Grow faster.",
    description:
      "SEO, websites, mobile apps, custom software, and AI solutions for businesses in NYC, the USA, and worldwide.",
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
