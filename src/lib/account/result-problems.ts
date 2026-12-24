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
  if (title.includes("meta description") || title.includes("short description")) {
    return {
      title: "The page has no short description",
      detail: "Google often shows this short description under the page title.",
    };
  }
  if (title === "missing h1" || title.includes("no main heading")) {
    return {
      title: "The page has no main heading",
      detail: "The main heading tells visitors and Google what the page is about.",
    };
  }
  return { title: issue.title, detail: issue.detail };
}

export function googleProblems(snapshot: CustomerDomainSnapshot | null | undefined): ResultProblem[] {
  if (!snapshot) return [];
  const problems: ResultProblem[] = [];
  if (snapshot.top3 === 0 && (snapshot.organicKeywords ?? 0) > 0) {
    problems.push({
      id: "google-not-top3",
      title: "This website is not in the top 3 on Google",
      detail: `Google shows it for ${formatResultNumber(snapshot.organicKeywords)} searches, and none of those are in the top 3. Most visitors click the first few results.`,
    });
  }
  const places = snapshot.keywords
    .map((row) => row.position)
    .filter((position): position is number => position != null);
  const best = places.length ? Math.min(...places) : null;
  if (best != null && best > 10) {
    const page = Math.ceil(best / 10);
    problems.push({
      id: "google-past-page-1",
      title: "The best Google place in this list is still past page 1",
      detail: `The highest place here is ${best}, about page ${page}. People rarely go past the first page.`,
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
      title: "Google visits are low",
      detail: `Estimated visits from Google are about ${formatResultNumber(snapshot.estimatedTraffic)} a month, even though the website appears for ${formatResultNumber(snapshot.organicKeywords)} searches.`,
    });
  }
  return problems;
}

export function googleProblemIssues(
  snapshot: CustomerDomainSnapshot | null | undefined,
): OpsIssue[] {
  return googleProblems(snapshot).map((problem) => ({
    id: problem.id,
    severity: "high",
    title: problem.title,
    detail: problem.detail,
    status: "open",
  }));
}

export function reportQueueIssues(
  issues: OpsIssue[],
  snapshot: CustomerDomainSnapshot | null | undefined,
): OpsIssue[] {
  const pageIssues = issues.filter((issue) => issueBucket(issue.severity) !== "pass");
  return [...googleProblemIssues(snapshot), ...pageIssues];
}
