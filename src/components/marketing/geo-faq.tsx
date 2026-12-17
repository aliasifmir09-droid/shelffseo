import { companyContact } from "@/lib/content/company-contact";

const FAQS = [
  {
    q: "Is ShelfSEO an SEO company in NYC?",
    a: `Yes. ShelfSEO is an SEO company headquartered at ${companyContact.addressLine}. We serve New York City businesses with local SEO, websites, and AI search visibility, and we also deliver nationwide SEO programs.`,
  },
  {
    q: "Does ShelfSEO serve all of New York State?",
    a: "Yes. From our New York City headquarters we support New York businesses across the metro and statewide with SEO, website development, and measurable reporting.",
  },
  {
    q: "Does ShelfSEO offer nationwide SEO?",
    a: "Yes. ShelfSEO is a nationwide SEO company based in NYC. We run national SEO, multi-location SEO, and AI search visibility programs for brands competing across the United States.",
  },
  {
    q: "How do I contact ShelfSEO in New York?",
    a: `Call ${companyContact.phone}, email ${companyContact.email}, or use the contact form on shelfseo.com. HQ: ${companyContact.addressLine}.`,
  },
];

export function GeoFaq() {
  return (
    <section className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
      <div className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">SEO company FAQ</h2>
        <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          Clear answers for customers searching for an SEO company in NYC, New York, or nationwide.
        </p>
        <div className="mt-8 space-y-4">
          {FAQS.map((faq) => (
            <div key={faq.q} className="ss-card p-5">
              <h3 className="font-semibold text-[var(--ss-ink)]">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { FAQS as GEO_FAQS };
