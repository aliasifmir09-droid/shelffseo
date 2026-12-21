import type { Metadata } from "next";
import Link from "next/link";
import { LearnArticle } from "@/components/learn/learn-article";
import { educationByline, googleEducationSources } from "@/lib/content/google-education";
import { absoluteUrl, pageMetadata } from "@/lib/seo/site";

const path = "/learn/google-spam-policies";
const title = "Google spam policies a business website should check before publishing";
const description =
  "Plain-language checks for scaled content, doorway pages, keyword stuffing, scraped rewrites, link spam, and other Google spam policies. No ranking guarantee.";

const policies = [
  {
    name: "Scaled content abuse",
    looks: "Dozens or hundreds of pages created mainly so something ranks, with little a reader can use. The pages may be AI-written, human-written, or both. Swapping a city or a product name across one template is the usual pattern.",
    instead:
      "Publish a page when you can add local facts, a real process, or a decision the reader can make. If the only difference is the keyword, do not publish the variant.",
  },
  {
    name: "Scraping",
    looks: "Another site’s article, feed, or video collection copied onto yours, including a light rewrite that only changes synonyms. Citing nobody, and adding nothing of your own, is the problem Google describes.",
    instead:
      "Use the original as a source. Name it. Add the steps, examples, or limits that come from your work. If you have nothing to add, link to the original and do not republish it.",
  },
  {
    name: "Keyword stuffing",
    looks: "Lists of cities, services, or phrases dropped into titles, headings, or body copy where a person would not talk that way. The same list repeated in the footer of every page.",
    instead:
      "Use the words a customer uses, once, where they belong. A title can include the service and the place. It does not need every nearby neighborhood.",
  },
  {
    name: "Doorway abuse",
    looks: "Pages built to rank for similar queries that funnel people to one destination, without unique help on the doorway page itself. A set of city URLs that all say the same paragraph and then push the same form is the pattern to look for.",
    instead:
      "A location page can be legitimate when it answers something specific about that place: service area, hours, a real constraint, or proof from work there. If you cannot write that, one strong service page is the honest choice.",
  },
  {
    name: "Hidden text and hidden links",
    looks: "White text on a white background, text set to a size people cannot read, links coded so visitors do not see them, or CSS that shows search engines one block and people another.",
    instead:
      "Everything you want Google to use should be visible to the reader. Tabs that a person can open are fine. Text that exists only for a crawler is not.",
  },
  {
    name: "Cloaking and sneaky redirects",
    looks: "The server shows Google a different page than it shows a visitor, or a link sends people somewhere they did not choose. Ordinary device layouts and login walls that you do not pretend are public articles are a different matter.",
    instead:
      "Serve the same main content to people and to Google. If a page should not be indexed, use the normal robots or noindex controls. Do not dress a redirect up as an article.",
  },
  {
    name: "Link spam",
    looks: "Buying links, trading links for the purpose of rankings, or large-scale guest posts and directories whose only job is to pass credit. Google also treats using links to manipulate generative AI responses as abuse.",
    instead:
      "Earn links because the page is useful: a customer, a partner, or a journalist cites it. Internal links should help a person move to the next page they need. Do not buy a package of “SEO backlinks.”",
  },
  {
    name: "Thin affiliation",
    looks: "Pages that exist to send people to another company’s offer, with product text copied from the merchant and no test, comparison, or first-hand detail.",
    instead:
      "If you recommend a tool, say how you used it, what it did not do, and who it is for. If you cannot, do not build a page whose only content is an affiliate link.",
  },
  {
    name: "Site reputation abuse",
    looks: "Publishing someone else’s content on your domain mainly so it borrows rankings your own pages earned. Freelance or white-label articles are not automatically a violation. They become one when the reason they are on your site is your existing ranking strength.",
    instead:
      "Publish first-party explanations of work you do. If a partner must contribute, label them and make sure the page helps your readers. Do not rent sections of the site to unrelated offers.",
  },
  {
    name: "Expired-domain abuse",
    looks: "Buying an old domain for its history and filling it with unrelated content so the old reputation does the ranking.",
    instead:
      "If you buy a domain, use it for the purpose a visitor would expect from that name, or start clean without leaning on the old site’s topics.",
  },
  {
    name: "Misleading functionality and hacked content",
    looks: "A tool that pretends to generate a file, a coupon, or a report and instead dumps the visitor into ads. Or pages you did not write, injected after a compromise.",
    instead:
      "If you offer a checker, it has to run. Check Search Console for manual actions and security issues. Remove content you did not publish.",
  },
];

const faqs = [
  {
    q: "Is AI content automatically spam?",
    a: "No. Google’s spam policy is about producing many pages to manipulate rankings without helping users. AI, human writers, and a mix of both can all cross that line. A reviewed, useful page that happens to use AI is allowed. A hundred unreviewed pages are not.",
  },
  {
    q: "Are city pages against Google’s rules?",
    a: "Not by themselves. Doorway abuse is the problem: similar pages whose main job is to rank and funnel, without unique help. A city page with real service-area detail can stay. A page that only swaps the city name should be merged or removed.",
  },
  {
    q: "Can I pay for links if they are disclosed?",
    a: "Paying for links in order to manipulate rankings is link spam even when the payment is disclosed. A normal advertisement that does not pretend to be an editorial endorsement is a different thing. Do not buy “SEO link” packages.",
  },
  {
    q: "Will cleaning this up put us at the top?",
    a: "Removing policy problems makes the site eligible to be considered. It does not assign a position. Google can demote or drop sites that violate these policies. Fixing them is how you stop earning that demotion. It is not a promise of first place.",
  },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

export default function GoogleSpamPoliciesGuide() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      datePublished: "2026-12-21",
      dateModified: "2026-12-21",
      mainEntityOfPage: absoluteUrl(path),
      author: { "@type": "Organization", name: "ShelfSEO", url: absoluteUrl("/about") },
      publisher: { "@type": "Organization", name: "ShelfSEO", url: absoluteUrl("/") },
      citation: googleEducationSources.map((source) => source.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <LearnArticle path={path} eyebrow="Guide · Google spam policies" title={title} description={description}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="space-y-3 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-5 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
        <p>
          <span className="font-semibold text-[var(--ss-ink)]">Published by </span>
          <Link href={educationByline.path} className="font-semibold text-[var(--ss-blue)]">
            {educationByline.publisher}
          </Link>{" "}
          ({educationByline.legalName}). Reviewed {educationByline.reviewed}.
        </p>
        <p>{educationByline.how}</p>
        <p>
          This page paraphrases Google’s public spam policies for owners. It is not the policy. The
          official list is in Sources. If the two differ, the official page wins.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Why this check exists</h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Google’s spam policies describe techniques that deceive people or try to manipulate Search,
          including attempts to manipulate generative AI responses. Sites that violate them can rank
          lower or disappear from results. The policies apply however the page was produced. A human
          writer does not make a doorway page acceptable, and an AI draft does not make a useful page
          into spam by itself.
        </p>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Read this before you approve a content plan. Then read{" "}
          <Link href="/learn/google-people-first-content" className="font-semibold text-[var(--ss-blue)]">
            how to publish people-first content
          </Link>
          . The first page tells you what to refuse. The second tells you what is worth writing.
          Neither page can place you first. Search Essentials still require a crawlable, useful site.
          The{" "}
          <a
            className="font-semibold text-[var(--ss-blue)]"
            href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
          >
            SEO Starter Guide
          </a>{" "}
          is the right companion for titles, links, and discovery. Those are allowed. The tactics
          below are not.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight">What to look for on your site</h2>
        {policies.map((policy) => (
          <div key={policy.name} className="ss-card space-y-2 p-5">
            <h3 className="text-lg font-semibold">{policy.name}</h3>
            <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              <span className="font-semibold text-[var(--ss-ink)]">What it looks like. </span>
              {policy.looks}
            </p>
            <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              <span className="font-semibold text-[var(--ss-ink)]">What to do instead. </span>
              {policy.instead}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">A one-afternoon audit</h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          You do not need a crawler to start. Use Search Console if you have it, plus ten URLs you
          pick yourself: the homepage, the money pages, and the pages that were published fastest.
        </p>
        <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            Open Search Console → Security &amp; manual actions. If a manual action is listed, read
            it and fix that sample before you publish anything new.
          </li>
          <li>
            Sort the sitemap or the page list by newest. Read five recent URLs in a row. If you can
            predict the next paragraph by swapping one noun, those pages are a scaled set.
          </li>
          <li>
            Search your site for the same sentence used more than a handful of times. Shared
            navigation is normal. Shared “articles” are not.
          </li>
          <li>
            View source on one article. Search for links and text that are not visible on the page.
          </li>
          <li>
            Look at the last ten domains that link to you, if you track them. Any domain you paid
            for a ranking link should be removed or nofollowed. Do not buy a replacement package.
          </li>
          <li>
            Open each tool you advertise. If a button claims to check, generate, or download, it has
            to do that.
          </li>
          <li>
            For every page you decide to delete, redirect it only when a real replacement exists.
            Sending fifty doorway URLs to the homepage is not a content strategy.
          </li>
        </ol>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          The{" "}
          <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)]">
            free SEO checker
          </Link>{" "}
          can show technical issues on one public URL. It does not replace this editorial check.
          Spam is often a set of pages that each look “fine” and together do not help anyone.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">What you can still do</h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>Write original guides that answer questions your customers already ask.</li>
          <li>Use AI to outline or draft, then have a person check the facts and sign the byline with a real organization or person.</li>
          <li>Use descriptive titles, headings, internal links, and one sitemap.</li>
          <li>Publish location pages that contain information specific to that location.</li>
          <li>Ask customers you actually served for a review on your Google Business Profile. Do not write the review yourself.</li>
          <li>Cite official documentation and your own process, as this page does.</li>
        </ul>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          ShelfSEO will build or repair a site on these terms. We will not sell a batch of
          near-duplicate articles, a link package, or a guaranteed position. If you want a person to
          walk the audit above on your site, use the{" "}
          <Link href="/contact#request-call" className="font-semibold text-[var(--ss-blue)]">
            contact form
          </Link>{" "}
          or the checker first so we can see the live URL.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Questions owners ask</h2>
        {faqs.map((faq) => (
          <div key={faq.q} className="ss-card p-5">
            <h3 className="font-semibold">{faq.q}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{faq.a}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Sources</h2>
        <ul className="space-y-2 text-sm leading-relaxed">
          {googleEducationSources.map((source) => (
            <li key={source.href}>
              <a href={source.href} className="font-semibold text-[var(--ss-blue)]">
                {source.label}
              </a>
              <span className="text-[var(--ss-ink-soft)]"> — Google, reviewed {source.reviewed}</span>
            </li>
          ))}
        </ul>
      </section>
    </LearnArticle>
  );
}
