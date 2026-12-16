import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Syne } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shelfseo.com"),
  title: {
    default:
      "ShelfSEO — Fixable Google & AI visibility for ecommerce teams",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO finds what prevents your store from appearing in Google, AI answers, and agentic shopping, then turns findings into reviewable Shopify/GitHub fixes.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://www.shelfseo.com" }],
  openGraph: {
    type: "website",
    url: "https://www.shelfseo.com",
    siteName: "ShelfSEO",
    title: "ShelfSEO — Fixable Google & AI visibility for ecommerce teams",
    description:
      "Find Google and AI shopping gaps, then ship reviewable code diffs with Auto-approve OFF.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — Fixable Google & AI visibility for ecommerce teams",
    description:
      "Find Google and AI shopping gaps, then ship reviewable code diffs with Auto-approve OFF.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${syne.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#F4F7FB] text-[#0B1220] font-sans">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
