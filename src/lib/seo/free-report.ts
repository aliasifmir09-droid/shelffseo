import { companyContact } from "@/lib/content/company-contact";
import { toolCount } from "@/lib/tools/catalog";
import { absoluteUrl, breadcrumbJsonLd, SITE_HOST } from "@/lib/seo/site";

/** Structured data for free SEO report / checker landings. */
export function freeReportJsonLd(input: {
  path: string;
  name: string;
  description: string;
  faqs: { q: string; a: string }[];
}) {
  const count = toolCount();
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
        "Free full website SEO report",
        "SEO score out of 100",
        "Errors, warnings, and notices",
        "On-page and technical SEO checks",
        "AI search readiness signals",
        `${count}-tool SEO toolkit`,
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to get a free full SEO report of your website problems",
      description:
        "Paste your website URL into ShelfSEO to receive a free full SEO report, then call ShelfSEO for the solution.",
      step: [
        {
          "@type": "HowToStep",
          name: "Paste your website URL",
          text: "Enter any public website URL into the free SEO report form.",
        },
        {
          "@type": "HowToStep",
          name: "Get your free full report",
          text: "Review your SEO score plus errors, warnings, and notices that explain website problems.",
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

export const freeReportFaqs = [
  {
    q: "Is the SEO report really free and full?",
    a: "Yes. Paste your URL and get a free full report of website problems — SEO score, errors, warnings, and notices. No signup is required to see the problems.",
  },
  {
    q: "How do I get the solution after the free report?",
    a: `Call ShelfSEO at ${companyContact.phone}, email ${companyContact.email}, or use the contact form. We fix problems with website development and SEO services for NYC, New York, and nationwide businesses.`,
  },
  {
    q: "What does the free website SEO report check?",
    a: `On-page SEO, technical signals, schema gaps, mobile and performance cues, and AI search readiness — backed by ShelfSEO’s ${toolCount()}-tool toolkit and live SEO API when connected.`,
  },
  {
    q: "Is this a free SEO checker for any website?",
    a: "Yes. You can paste any public website URL. Ownership verification is not required to run the free full problem report.",
  },
  {
    q: "Who should use ShelfSEO’s free SEO report?",
    a: "Local businesses, professional services, ecommerce brands, and growing companies that want a clear list of website problems — then a partner to fix them with websites and SEO.",
  },
  {
    q: "Where is ShelfSEO based?",
    a: `ShelfSEO is based at ${companyContact.addressLine}. Phone: ${companyContact.phone}. We serve New York City, New York State, and nationwide.`,
  },
];
