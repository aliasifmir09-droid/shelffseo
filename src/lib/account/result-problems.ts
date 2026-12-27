import type { CustomerDomainSnapshot } from "@/lib/auth/reports";
import type { OpsIssue } from "@/lib/ops/types";

export type ResultProblem = {
  id: string;
  title: string;
  detail: string;
};

export function formatResultNumber(value: number | null) {
  if (value == null) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

export function issueBucket(severity: string) {
  const value = severity.toLowerCase();
  if (value === "critical" || value === "high") return "error";
  if (value === "medium" || value === "low") return "warning";
  return "pass";
}

export function plainIssue(issue: Pick<OpsIssue, "id" | "title" | "detail">) {
  if (issue.id?.startsWith("site-")) {
    return { title: issue.title, detail: issue.detail };
  }
  const title = issue.title.toLowerCase();
  if (title.includes("structured data") || title.includes("json-ld") || issue.id === "no-schema") {
    return {
      title: "Google cannot read the business details on this page",
      detail: "The page is missing the hidden business details Google uses for richer search results.",
    };
  }
  if (title.includes("missing title") || title.includes("no title")) {
    return {
      title: "The page has no title",
      detail: "Google uses the page title as the blue headline in search results.",
    };
  }
  if (issue.id === "title-length" || title.includes("title length")) {
    return {
      title: "The page title is too short or too long",
      detail: "Google may cut off a title that does not fit the usual length.",
    };
  }
  if (
    issue.id === "no-description" ||
    title === "missing meta description" ||
    title.includes("no short description")
  ) {
    return {
      title: "The page has no short description",
      detail: "Google often shows this short description under the page title.",
    };
  }
  if (issue.id === "description-length" || title.includes("description length")) {
    return {
      title: "The short description is too short or too long",
      detail: "Google may rewrite or cut off a description that does not fit the usual length.",
    };
  }
  if (title === "missing h1" || title.includes("no main heading") || issue.id === "no-h1") {
    return {
      title: "The page has no main heading",
      detail: "The main heading tells visitors and Google what the page is about.",
    };
  }
  if (issue.id === "dup-h1" || title.includes("more than one h1")) {
    return {
      title: "The page has more than one main heading",
      detail: "One clear main heading makes the page easier for visitors and Google to understand.",
    };
  }
  if (issue.id === "canonical-mismatch" || title.includes("different homepage address")) {
    return {
      title: "Google is pointed at a different homepage address",
      detail: issue.detail || "The main address on the page does not match the page that opened.",
    };
  }
  if (issue.id === "no-canonical" || title.includes("canonical")) {
    return {
      title: "The page does not say which address is the main one",
      detail: "A canonical address tells Google which copy of the page to show.",
    };
  }
  if (issue.id === "missing-alt" || title.includes("pictures have no description")) {
    return {
      title: "Some pictures have no description",
      detail: issue.detail || "Screen readers and Google use a short description for each picture.",
    };
  }
  if (issue.id === "duplicate-home" || title.includes("second address")) {
    return {
      title: "The homepage also opens at a second address",
      detail: issue.detail || "Google can find the same homepage at more than one address.",
    };
  }
  if (issue.id === "noindex" || title.includes("noindex")) {
    return {
      title: "The page asks Google not to show it",
      detail: "A noindex tag tells Google to leave this page out of search results.",
    };
  }
  if (issue.id === "http-status" || title.includes("error status")) {
    return {
      title: "The page did not open normally",
      detail: "Visitors and Google need the page to load without an error.",
    };
  }
  if (issue.id === "thin-content" || title.includes("thin visible")) {
    return {
      title: "The page has very little text",
      detail: "A short page gives visitors and Google less to understand.",
    };
  }
  if (issue.title === "The page opened normally") {
    return { title: "The homepage opened normally", detail: issue.detail };
  }
  if (issue.title === "The page has a title that fits") {
    return { title: "The homepage title fits", detail: issue.detail };
  }
  if (issue.title === "The short description fits") {
    return { title: "The homepage short description fits", detail: issue.detail };
  }
  if (issue.title === "The page has one main heading") {
    return { title: "The homepage has one main heading", detail: issue.detail };
  }
  if (issue.title === "Google is allowed to show this page") {
    return { title: "Google is allowed to show the homepage", detail: issue.detail };
  }
  return { title: issue.title, detail: issue.detail };
}

export function fixAction(issue: Pick<OpsIssue, "id" | "title">) {
  const id = issue.id || "";
  const title = issue.title.toLowerCase();
  if (id === "site-broken-pages" || id === "site-broken-links" || id === "http-status" || title.includes("do not open") || title.includes("broken")) {
    return "Open each listed address and restore the page, or point the link at a page that loads.";
  }
  if (id === "site-missing-title" || title.includes("no title")) {
    return "Give each listed page its own title that names the service and the place.";
  }
  if (id === "site-long-title" || id === "title-length" || title.includes("title")) {
    return "Keep the title short enough to show in full, and make each page title different.";
  }
  if (id === "site-missing-alt" || id === "missing-alt" || title.includes("picture")) {
    return "Add a short description to each picture that has none.";
  }
  if (id === "site-missing-description" || id === "no-description" || title.includes("description")) {
    return "Write one short description for each listed page, in plain words a customer would search.";
  }
  if (id === "site-missing-h1" || id === "no-h1" || title.includes("no main heading")) {
    return "Add one main heading that says what the page is about.";
  }
  if (id === "site-multi-h1" || id === "dup-h1" || title.includes("more than one")) {
    return "Keep one main heading on the page and turn the extra headings into normal section headings.";
  }
  if (id === "duplicate-home" || title.includes("second address")) {
    return "Keep one homepage address and redirect the other address, such as index.html, to that homepage.";
  }
  if (id === "site-no-sitemap" || title.includes("sitemap")) {
    return "Publish a sitemap that lists the pages customers should find, and keep blocked pages out of it.";
  }
  if (id === "site-no-robots") {
    return "Add a robots.txt file that lets Google crawl the public pages.";
  }
  if (id === "site-noindex-sitemap" || id === "noindex" || title.includes("noindex")) {
    return "Remove the noindex tag from pages that should appear in Google, or take those pages out of the sitemap.";
  }
  if (id === "site-duplicate-title") {
    return "Give each page a different title so Google can tell the pages apart.";
  }
  if (id === "no-schema" || title.includes("business details") || title.includes("structured data")) {
    return "Add the business name, address, phone, and page type in the hidden details Google reads.";
  }
  if (id === "no-canonical" || id === "canonical-mismatch" || title.includes("canonical") || title.includes("main address")) {
    return "Set one main address for the page and make the other copies point to it.";
  }
  if (id === "thin-content" || title.includes("little text")) {
    return "Add the facts a customer needs on this page: what you do, where, and how to reach you.";
  }
  return "Fix this on the listed page, then run the check again.";
}

export function openPageIssues<T extends { severity: string }>(issues: T[]) {
  return issues.filter((issue) => issueBucket(issue.severity) !== "pass");
}

const PRIORITY: Record<string, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
  pass: 4,
};

export function byFixPriority<T extends { severity: string }>(issues: T[]) {
  return [...issues].sort(
    (left, right) =>
      (PRIORITY[left.severity.toLowerCase()] ?? 3) - (PRIORITY[right.severity.toLowerCase()] ?? 3),
  );
}

export function passedChecks<T extends { id?: string; severity: string }>(issues: T[]) {
  const specific = issues.filter(
    (issue) => issueBucket(issue.severity) === "pass" && issue.id !== "live-ok",
  );
  if (specific.length) return specific;
  return issues.filter((issue) => issue.id === "live-ok");
}

function issueKey(issue: { id?: string; title: string }) {
  return (issue.id || issue.title).trim().toLowerCase();
}

export function compareHeadline(
  yourHost: string,
  yourScore: number | null,
  otherHost: string,
  otherScore: number,
) {
  if (yourScore == null) {
    return `${otherHost} page setup is ${otherScore} out of 100. This is the homepage check, not Google rank.`;
  }
  if (yourScore > otherScore) {
    return `Your homepage check is ahead of ${otherHost}. ${yourHost} is ${yourScore} out of 100, and ${otherHost} is ${otherScore}. This is the page check, not Google rank.`;
  }
  if (yourScore < otherScore) {
    return `${otherHost} scores higher on the homepage check. ${otherHost} is ${otherScore} out of 100, and ${yourHost} is ${yourScore}. This is the page check, not Google rank.`;
  }
  return `Both homepage checks scored ${yourScore} out of 100. This is the page check, not Google rank.`;
}

export function issuesOnlyOnLeft<T extends { id?: string; title: string; severity: string }>(
  left: T[],
  right: { id?: string; title: string; severity: string }[],
) {
  const rightKeys = new Set(openPageIssues(right).map(issueKey));
  return openPageIssues(left).filter((issue) => !rightKeys.has(issueKey(issue)));
}

export function keywordLooksLikeThisSite(row: {
  noindex?: boolean;
  pageMentionsQuery?: boolean | null;
}) {
  if (row.noindex) return false;
  if (row.pageMentionsQuery === false) return false;
  return true;
}

export function googleProblems(snapshot: CustomerDomainSnapshot | null | undefined): ResultProblem[] {
  if (!snapshot) return [];
  const problems: ResultProblem[] = [];
  if (snapshot.top3 === 0 && (snapshot.organicKeywords ?? 0) > 0) {
    problems.push({
      id: "google-not-top3",
      title: "This website is not in the top 3 for the searches in this estimate",
      detail: `A search-data provider estimates that Google shows this website for ${formatResultNumber(snapshot.organicKeywords)} searches, and none of those are in the top 3. That is a ranking estimate, not a page defect.`,
    });
  }
  const places = snapshot.keywords
    .filter((row) => keywordLooksLikeThisSite(row))
    .map((row) => row.position)
    .filter((position): position is number => position != null);
  const best = places.length ? Math.min(...places) : null;
  if (best != null && best > 10) {
    const page = Math.ceil(best / 10);
    problems.push({
      id: "google-past-page-1",
      title: "The closest matching search in this list is still past page 1",
      detail: `The highest place among searches the live page actually mentions is ${best}, about page ${page}. People rarely go past the first page.`,
    });
  }
  if (
    snapshot.top3 === 0 &&
    snapshot.estimatedTraffic != null &&
    snapshot.organicKeywords != null &&
    snapshot.organicKeywords > 0
  ) {
    problems.push({
      id: "google-visits-low",
      title: "Estimated Google visits are low",
      detail: `Estimated visits from Google are about ${formatResultNumber(snapshot.estimatedTraffic)} a month, even though the website appears for ${formatResultNumber(snapshot.organicKeywords)} searches. These visit numbers are estimates, not Search Console clicks.`,
    });
  }
  return problems;
}

export function googleProblemIssues(
  snapshot: CustomerDomainSnapshot | null | undefined,
): OpsIssue[] {
  void snapshot;
  return [];
}

export function reportQueueIssues(
  issues: OpsIssue[],
  snapshot: CustomerDomainSnapshot | null | undefined,
): OpsIssue[] {
  void snapshot;
  return issues.filter((issue) => issueBucket(issue.severity) !== "pass");
}
