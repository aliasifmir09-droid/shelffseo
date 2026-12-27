"use client";

import { useEffect, useState } from "react";

const QUERIES = ["seo audit", "local seo", "title tags", "site speed"];
const CHECKS = ["Title tags", "Headings", "Internal links", "Mobile layout"];

type Phase = "typing" | "searching" | "analyzing" | "done";

function statusLabel(phase: Phase) {
  if (phase === "typing") return "Typing a search";
  if (phase === "searching") return "Searching";
  if (phase === "analyzing") return "Analyzing data";
  return "Analysis ready";
}

function SearchDesk({
  typed,
  phase,
  doneCount,
  compact = false,
}: {
  typed: string;
  phase: Phase;
  doneCount: number;
  compact?: boolean;
}) {
  return (
    <div className={`ss-searchdesk is-${phase}${compact ? " is-compact" : ""}`}>
      <div className="ss-searchdesk-head">
        <p className="ss-searchdesk-kicker">Search analysis</p>
        <span className="ss-searchdesk-live">
          <i />
          Live
        </span>
      </div>
      <div className={`ss-searchbox${phase === "typing" ? "" : " is-live"}`}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16.5 20.5 21" />
        </svg>
        <span className="ss-searchbox-text">{typed || " "}</span>
        <span className="ss-searchbox-caret" />
        {compact ? null : <span className="ss-searchbox-go">Search</span>}
      </div>
      <p className={`ss-searchdesk-status is-${phase}`}>{statusLabel(phase)}</p>
      <ul className="ss-searchdesk-checks">
        {CHECKS.map((label, index) => {
          const state =
            index < doneCount
              ? "is-done"
              : phase === "analyzing" && index === doneCount
                ? "is-active"
                : "";
          return (
            <li key={label} className={state}>
              <span className="ss-searchdesk-mark" />
              <span>{label}</span>
              <span className="ss-searchdesk-bar">
                <i />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DataDesk({
  typed,
  phase,
  doneCount,
}: {
  typed: string;
  phase: Phase;
  doneCount: number;
}) {
  const rows = [
    { key: "Query", value: typed || "Waiting" },
    {
      key: "Titles",
      value: doneCount > 0 ? "Read" : phase === "analyzing" ? "Reading" : "Waiting",
    },
    {
      key: "Headings",
      value: doneCount > 1 ? "Read" : doneCount === 1 ? "Reading" : "Waiting",
    },
    {
      key: "Links",
      value: doneCount > 2 ? "Mapped" : doneCount === 2 ? "Mapping" : "Waiting",
    },
    {
      key: "Mobile",
      value: doneCount > 3 ? "Checked" : doneCount === 3 ? "Checking" : "Waiting",
    },
  ];

  return (
    <div className={`ss-searchdesk ss-datadesk is-${phase}`}>
      <div className="ss-searchdesk-head">
        <p className="ss-searchdesk-kicker">Page data</p>
        <span className="ss-searchdesk-live">
          <i />
          Reading
        </span>
      </div>
      <ul className="ss-datadesk-rows">
        {rows.map((row, index) => {
          const active = phase === "analyzing" && index === doneCount + 1;
          const ready = index === 0 ? typed.length > 0 : index <= doneCount;
          return (
            <li
              key={row.key}
              className={`${active ? "is-active" : ""}${ready ? " is-ready" : ""}`}
            >
              <span>{row.key}</span>
              <strong>{row.value}</strong>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function LoginBackdrop() {
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => resolve(), ms);
        timers.push(id);
      });

    async function run() {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setTyped(QUERIES[0]);
        setPhase("done");
        setDoneCount(CHECKS.length);
        return;
      }

      let index = 0;
      while (!cancelled) {
        const query = QUERIES[index % QUERIES.length];
        setPhase("typing");
        setDoneCount(0);
        setTyped("");

        for (let i = 1; i <= query.length; i += 1) {
          await wait(90);
          if (cancelled) return;
          setTyped(query.slice(0, i));
        }

        await wait(380);
        if (cancelled) return;
        setPhase("searching");
        await wait(780);
        if (cancelled) return;
        setPhase("analyzing");

        for (let step = 1; step <= CHECKS.length; step += 1) {
          await wait(640);
          if (cancelled) return;
          setDoneCount(step);
        }

        setPhase("done");
        await wait(1500);
        index += 1;
      }
    }

    void run();
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div className={`ss-login-analyze is-${phase}`} aria-hidden>
      <div className="ss-login-aurora ss-login-aurora-a" />
      <div className="ss-login-aurora ss-login-aurora-b" />
      <div className="ss-login-aurora ss-login-aurora-c" />
      <div className="ss-login-grid" />
      <div className="ss-login-halo" />
      <div className="ss-searchdesk-slot ss-searchdesk-left">
        <SearchDesk typed={typed} phase={phase} doneCount={doneCount} />
      </div>
      <div className="ss-searchdesk-slot ss-searchdesk-right">
        <DataDesk typed={typed} phase={phase} doneCount={doneCount} />
      </div>
      <div className="ss-searchdesk-phone">
        <SearchDesk typed={typed} phase={phase} doneCount={doneCount} compact />
      </div>
      <div className="ss-login-chip ss-login-chip-a">title</div>
      <div className="ss-login-chip ss-login-chip-b">h1</div>
      <div className="ss-login-chip ss-login-chip-c">link</div>
      <div className="ss-login-chip ss-login-chip-d">meta</div>
    </div>
  );
}
