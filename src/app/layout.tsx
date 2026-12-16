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
  metadataBase: new URL("https://shelfseo.com"),
  title: {
    default:
      "ShelfSEO — Autonomous Google & AI Shopping Visibility Engine",
    template: "%s · ShelfSEO",
  },
  description:
    "ShelfSEO finds what blocks Google and AI shopping visibility, then ships code diffs and one-click Shopify/GitHub fixes with Auto-approve OFF.",
  applicationName: "ShelfSEO",
  authors: [{ name: "ShelfSEO", url: "https://shelfseo.com" }],
  openGraph: {
    type: "website",
    url: "https://shelfseo.com",
    siteName: "ShelfSEO",
    title: "ShelfSEO — Autonomous Google & AI Shopping Visibility Engine",
    description:
      "Autonomous Google & AI shopping visibility with reviewable code diffs and Auto-approve OFF.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShelfSEO — Autonomous Google & AI Shopping Visibility Engine",
    description:
      "Autonomous Google & AI shopping visibility with reviewable code diffs and Auto-approve OFF.",
  },
  alternates: {
    canonical: "https://shelfseo.com",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${syne.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#F5EFE2] text-[#1A1A1A] font-sans">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
