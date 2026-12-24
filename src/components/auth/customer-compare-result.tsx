"use client";

import Link from "next/link";
import {
  byFixPriority,
  compareHeadline,
  issueBucket,
  issuesOnlyOnLeft,
  openPageIssues,
  passedChecks,
  plainIssue,
} from "@/lib/account/result-problems";
import type { CustomerCompareScan } from "@/lib/auth/reports";

type PageIssue = {
  id?: string;
  title: string;
  severity: string;
  detail: string;
};

function IssueList({
  issues,
  empty,
}: {
  issues: PageIssue[];
  empty: string;
}) {
  if (!issues.length) {
    return <p className="ss-dash-muted">{empty}</p>;
  }
  return (
    <ul className="ss-dash-issue-rows">
      {byFixPriority(issues).map((issue) => {
        const plain = plainIssue({
          id: issue.id || "",
          title: issue.title,
          detail: issue.detail,
        });
        const serious = issueBucket(issue.severity) === "error";
        return (
          <li key={`${issue.id || issue.title}-${issue.severity}`}>
            <span className={`ss-dash-sev is-${serious ? "hot" : "mid"}`}>
              {serious ? "Serious" : "Smaller"}
            </span>
            <div>
              <strong>{plain.title}</strong>
              <p>{plain.detail}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function PassedList({ issues, empty }: { issues: PageIssue[]; empty: string }) {
  const passed = passedChecks(issues);
  if (!passed.length) return <p className="ss-dash-muted">{empty}</p>;
  return (
    <ul className="ss-dash-passed">
      {passed.map((issue) => (
        <li key={issue.id || issue.title}>
          {plainIssue({ id: issue.id || "", title: issue.title, detail: issue.detail }).title}
        </li>
      ))}
    </ul>
  );
}

function phoneSpeedLine(score: number | null | undefined) {
  if (typeof score === "number") return `Phone speed ${score} out of 100`;
  return "Phone speed was not measured";
}

export function CustomerCompareResult({
  yourHost,
  yourScore,
  yourIssues,
  yourPhoneSpeed,
  compare,
  showContact,
}: {
  yourHost: string;
  yourScore: number | null;
  yourIssues: PageIssue[];
  yourPhoneSpeed?: number | null;
  compare: CustomerCompareScan;
  showContact: boolean;
}) {
  const yourOpen = byFixPriority(openPageIssues(yourIssues));
  const theirOpen = openPageIssues(compare.issues);
  const theyDoBetter = issuesOnlyOnLeft(yourIssues, compare.issues);
  const youDoBetter = issuesOnlyOnLeft(compare.issues, yourIssues);
  const shared = yourOpen.filter((issue) =>
    theirOpen.some(
      (other) => (other.id || other.title).toLowerCase() === (issue.id || issue.title).toLowerCase(),
    ),
  );
  const fixFirst = yourOpen.filter((issue) => issueBucket(issue.severity) === "error");

  return (
    <div className="ss-dash-compare-board">
      <p className="ss-dash-compare-lead">
        {compareHeadline(yourHost, yourScore, compare.hostname, compare.score)}
      </p>
      <div className="ss-dash-compare-result">
        <div>
          <p className="ss-dash-crumb">Your website</p>
          <strong>{yourHost}</strong>
          <p>{yourScore == null ? "—" : yourScore}/100</p>
          <p className="ss-dash-muted">
            {yourOpen.length} page problem{yourOpen.length === 1 ? "" : "s"}
          </p>
          <p className="ss-dash-muted">{phoneSpeedLine(yourPhoneSpeed)}</p>
        </div>
        <div>
          <p className="ss-dash-crumb">Other website</p>
          <strong>{compare.hostname}</strong>
          <p>{compare.score}/100</p>
          <p className="ss-dash-muted">
            {theirOpen.length} page problem{theirOpen.length === 1 ? "" : "s"}
          </p>
          <p className="ss-dash-muted">{phoneSpeedLine(compare.phoneSpeed)}</p>
        </div>
      </div>
      <p className="ss-dash-muted">
        {fixFirst.length
          ? `Fix ${fixFirst.length === 1 ? "this serious homepage problem" : `these ${fixFirst.length} serious homepage problems`} first: ${fixFirst
              .map((issue) =>
                plainIssue({
                  id: issue.id || "",
                  title: issue.title,
                  detail: issue.detail,
                }).title,
              )
              .join("; ")}.`
          : "No serious homepage problem to fix first."}
      </p>
      <div className="ss-dash-compare-split">
        <div>
          <p className="ss-dash-crumb">What the other website does better</p>
          <IssueList
            issues={theyDoBetter}
            empty="Nothing. Your homepage has no page problem that the other website already fixed."
          />
        </div>
        <div>
          <p className="ss-dash-crumb">What you already do better</p>
          <IssueList
            issues={youDoBetter}
            empty="Nothing. The other homepage has no page problem that yours already fixed."
          />
        </div>
      </div>
      {shared.length ? (
        <div>
          <p className="ss-dash-crumb">Problems on both websites</p>
          <IssueList issues={shared} empty="" />
        </div>
      ) : null}
      <div className="ss-dash-compare-split">
        <div>
          <p className="ss-dash-crumb">What already passed on your homepage</p>
          <PassedList
            issues={yourIssues}
            empty="This saved check does not list the passed homepage checks yet."
          />
        </div>
        <div>
          <p className="ss-dash-crumb">What already passed on the other homepage</p>
          <PassedList
            issues={compare.issues}
            empty="This saved comparison does not list the passed homepage checks yet."
          />
        </div>
      </div>
      <p className="ss-dash-muted">
        This compares the two homepages. It does not show who ranks higher on Google.
        Phone speed is shown only when Google measured it. Keyword and competitor research
        stay locked. Contact ShelfSEO for the solution.
      </p>
      {showContact ? (
        <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
          <Link href="/contact" className="ss-lock-btn ss-lock-btn-primary">
            Request the fix
          </Link>
          <a href="tel:+19174605550" className="ss-lock-btn">
            Call (917) 460-5550
          </a>
        </div>
      ) : null}
    </div>
  );
}
