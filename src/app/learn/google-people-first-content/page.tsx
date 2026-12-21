import type { Metadata } from "next";
import Link from "next/link";
import { LearnArticle } from "@/components/learn/learn-article";
import { educationByline, googleEducationSources } from "@/lib/content/google-education";
import { absoluteUrl, pageMetadata } from "@/lib/seo/site";

const path = "/learn/google-people-first-content";
const title = "How to publish people-first content Google’s systems are built to reward";
const description =
  "A practical guide to Google’s helpful-content standard: who should write, how to show your work, and which shortcuts count as spam. No ranking guarantee.";

const faqs = [
  {
    q: "Does a longer page rank higher on Google?",
    a: "No. Google says it does not have a preferred word count. Length helps only when the extra words answer the reader’s question. Padding a short answer to hit a number is a warning sign in Google’s own people-first checklist.",
  },
  {
    q: "Can a business use AI to write website content?",
    a: "Yes, if the page is accurate, useful, and reviewed. Google’s generative-AI guidance says using AI to produce many pages without added value can violate the scaled-content-abuse spam policy. Say how the page was made when a reader would reasonably ask.",
  },
  {
    q: "Is E-E-A-T a ranking score I can optimize?",
    a: "Google says E-E-A-T is not a single ranking factor. Experience, expertise, authoritativeness, and trust are ideas its systems try to recognize. Trust matters most. Inventing an author, a credential, or a review damages trust.",
  },
  {
    q: "Will this guide put ShelfSEO or my site at the top of Google?",
    a: "No. Nobody can promise a position. This page explains the public rules so you can publish something a customer can finish reading and use. Rankings depend on the query, competition, and many systems Google does not publish as a checklist.",
  },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

export default function PeopleFirstContentGuide() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      datePublished: "2026-12-21",
      dateModified: "2026-12-21",
      mainEntityOfPage: absoluteUrl(path),
      author: {
        "@type": "Organization",
        name: "ShelfSEO",
        url: absoluteUrl("/about"),
      },
      publisher: {
        "@type": "Organization",
        name: "ShelfSEO",
        url: absoluteUrl("/"),
      },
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
    <LearnArticle path={path} eyebrow="Guide · Google helpful content" title={title} description={description}>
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
        <p>{educationByline.why}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">What you can do after this page</h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          You will be able to look at one page on your site and decide whether it is worth keeping,
          rewriting, or not publishing. The test comes from Google’s own helpful-content questions,
          rewritten here as a working checklist for owners of service businesses, local companies,
          and national brands. It is not a ranking formula, and it does not replace the official
          pages linked at the end.
        </p>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Google’s ranking systems are built to prefer helpful, reliable information made for people.
          Content made mainly to manipulate rankings is what those systems are built to demote. SEO
          still belongs on a people-first page: clear titles, a crawlable URL, internal links, and a
          sitemap help Google understand a page that already deserves to exist.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">What Google says “helpful” means</h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          On the helpful-content page, Google asks creators to judge their own work before they
          publish. A page is on solid ground when it gives original information or analysis, covers
          the topic completely enough that the reader can act, and adds something beyond a rewrite of
          the first three results. The title should describe the page. It should not exaggerate.
        </p>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Google also asks a harder question: is this a page you would bookmark or cite? Search
          quality raters look at the main content of a page — the part that actually fulfills the
          page’s purpose — and judge effort, originality, skill, and accuracy. Raters do not set your
          rank. Google uses their feedback to check whether its systems are working. You still want
          the same qualities, because those systems are aimed at the same idea of quality.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            <strong className="text-[var(--ss-ink)]">Effort.</strong> Someone did the work: a real
            process, a worked example, a checklist you can run, or a correction of a common mistake.
            Generating a pile of pages from a keyword list, with no review, is the example Google
            gives of little or no effort.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Originality.</strong> The page should contain
            something a reader cannot already get by opening the source you learned from. Citing
            Google is required. Pasting Google’s page into your own words, sentence by sentence, is
            not original.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Skill.</strong> The writing has to be clear
            enough to use. A topic does not always need a specialist credential. A driveway-snow
            story can be useful without a degree. Money, health, and safety topics need a higher bar.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Accuracy.</strong> Informational pages should
            match the facts. For topics that can affect someone’s money, health, or safety — Google
            calls these “Your Money or Your Life” — the page needs to be highly accurate and aligned
            with well-established expert consensus.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Who, how, and why</h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Google asks publishers to be able to answer three questions. Who created the page. How it
          was created. Why it exists.
        </p>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <strong className="text-[var(--ss-ink)]">Who.</strong> Readers should be able to see who is
          responsible. A byline should lead to a real about page. ShelfSEO is the publisher of this
          guide. We do not attach a made-up person, a stock portrait, or a credential we cannot show.
          Google calls fabricated creator profiles a form of deception, and deception is a low-quality
          signal.
        </p>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <strong className="text-[var(--ss-ink)]">How.</strong> If a reader would wonder whether a
          machine wrote the page, say so. AI is allowed as a research and drafting tool. It is not a
          fact source. Models predict likely words. Every claim that matters has to be checked against
          a primary source or against work you actually did. This page says that in the box at the top.
        </p>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <strong className="text-[var(--ss-ink)]">Why.</strong> The allowed reason is that a real
          reader, including someone who already knows your company, can use the page. The disallowed
          reason is producing the page mainly to collect search visits. Using automation for that
          purpose is a spam-policy violation, not a gray area. Google also says that writing to a
          target word count, chasing a trend you would not otherwise cover, or changing a date when
          the page did not change, are signs you are publishing for the search engine.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Run this check before you publish</h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Use one live URL. Do not average it across the whole site. Answer in writing. If you cannot
          answer, the page is not ready.
        </p>
        <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>What decision can the reader make when they finish, without opening another site?</li>
          <li>What on this page comes from our own work, customers, or a primary source we name?</li>
          <li>Which sentences are only a rewrite of another article? Cut or replace them.</li>
          <li>Does the title describe the page, or does it promise a result we cannot deliver?</li>
          <li>Who is accountable, and does that name or company page exist?</li>
          <li>If AI drafted any of it, what did a person verify, and against which source?</li>
          <li>Would we send this link to a customer who asked the question in email?</li>
          <li>Are we publishing this because the topic is ours, or because a keyword tool listed it?</li>
          <li>Is this one page, or the first of many pages that differ only by a city or a synonym?</li>
          <li>If we update the date, did the substance change?</li>
        </ol>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          A “no” on items 2, 5, 6, or 9 is a stop. Fix the page or do not publish it. A thin page that
          exists only to rank is worse than no page: Google’s spam policies cover large sets of
          unoriginal pages whether a person or a model wrote them.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">A publishing process that stays inside the rules</h2>
        <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            <strong className="text-[var(--ss-ink)]">Start from a question you already answer.</strong>{" "}
            Sales calls, support email, and the free SEO report are better sources than a list of
            head terms. If you have never done the work, do not write the guide yet.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Name the reader and the outcome.</strong> “A
            dentist in Queens can tell whether a city page is a real location page or a swapped
            template” is an outcome. “Rank for dentist SEO” is not a page purpose.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Gather primary sources first.</strong> For search
            rules, that means Google’s documentation, not a recap of a recap. For your own services,
            that means prices, process, and proof you can show. Link the source. Do not paste it.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Write the parts only you can write.</strong> The
            steps you actually run, the mistakes you see on client sites, the limits of your offer.
            ShelfSEO’s limit on this topic: we do not guarantee a position, and we do not invent
            rankings, reviews, or offices.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Have a person check facts.</strong> AI can outline
            and draft. A person has to confirm numbers, policy statements, and examples. If you cannot
            staff that review, publish fewer pages.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Show the byline, the method, and the date you reviewed it.</strong>{" "}
            Update the date when the policy or your process changes. Leave it alone when you are only
            nervous about freshness.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Link onward to a real next step.</strong> A
            checker, a contact path, or a related guide is fine. The answer still has to be on the
            page. A page that withholds the answer so the reader must call is a poor page.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Put the URL in your existing sitemap.</strong> You
            do not need a new sitemap file for every article. Google recrawls a sitemap it already
            knows. Request indexing for the specific new URL when it matters.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Shortcuts that conflict with the policy</h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>Publishing many pages that differ only by city, service, or synonym.</li>
          <li>Rewriting someone else’s article and changing a few words.</li>
          <li>Adding a fake expert, fake review, or fake “as seen in” line.</li>
          <li>Hiding keyword lists in the page, including white text and tiny type.</li>
          <li>Promising “guaranteed number one” or a release date nobody has confirmed.</li>
          <li>Changing timestamps on unchanged pages to look fresh.</li>
          <li>Covering a topic only because it is trending and you have no experience with it.</li>
        </ul>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          The matching spam rules — scaled content abuse, scraping, keyword stuffing, doorway abuse,
          and hidden text — are spelled out in the{" "}
          <Link href="/learn/google-spam-policies" className="font-semibold text-[var(--ss-blue)]">
            spam-policy guide
          </Link>
          . Read that before you brief a writer or an automation tool.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">How ShelfSEO applies this</h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Our own site is the example. The{" "}
          <Link href="/company-facts" className="font-semibold text-[var(--ss-blue)]">
            company facts page
          </Link>{" "}
          lists NAP, services, and portfolio proof we can stand behind. It does not invent rankings or
          reviews. The{" "}
          <Link href="/what-is-shelfseo" className="font-semibold text-[var(--ss-blue)]">
            definition page
          </Link>{" "}
          says what ShelfSEO is not, because answer engines mix us up with other products. This guide
          exists because customers ask what they are allowed to publish. The{" "}
          <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)]">
            free SEO checker
          </Link>{" "}
          is one check of one site per email, not an endless doorway of near-duplicate reports.
        </p>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          If you want the same standard applied to your site — which pages to keep, which to merge,
          and which to stop publishing — start with the checker or call us. A content program we run
          follows this page. We will not staff a factory of city clones.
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
