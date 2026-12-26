import { companyContact } from "@/lib/content/company-contact";
import { expandedFreeReportFaqs } from "@/lib/content/free-report-cluster";
import { absoluteUrl, breadcrumbJsonLd, SITE_HOST } from "@/lib/seo/site";

export const freeReportFaqs = expandedFreeReportFaqs;

/** Structured data for free SEO report / checker landings. */
export function freeReportJsonLd(input: {
  path: string;
  name: string;
  description: string;
  faqs: { q: string; a: string }[];
}) {
  return [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "SEO", path: "/seo" },
      { name: input.name, path: input.path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: input.name,
      url: absoluteUrl(input.path),
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: input.description,
      provider: {
        "@type": "Organization",
        name: "ShelfSEO",
        url: SITE_HOST,
        telephone: companyContact.phoneHref.replace("tel:", ""),
      },
      featureList: [
        "Free check of one website",
        "Site score out of 100",
        "Site problems from the homepage and a sample of other pages",
        "Estimated Google searches, visits, and links",
        "Top searches for that website",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to get a free SEO report of one website",
      description:
        "Paste a public website URL into ShelfSEO to receive a free report of the site problems and estimated Google figures, then call ShelfSEO for the solution.",
      step: [
        {
          "@type": "HowToStep",
          name: "Paste your website URL",
          text: "Enter any public website URL into the free SEO report form.",
        },
        {
          "@type": "HowToStep",
          name: "Get your free report",
          text: "Review the site score, the site problems, and the estimated Google figures for that website.",
        },
        {
          "@type": "HowToStep",
          name: "Call ShelfSEO for the solution",
          text: `Call ${companyContact.phone} or contact ShelfSEO to fix problems with website development and SEO services.`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: input.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];
}
