"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";

export function CustomerToolFrame({
  site,
  title,
  children,
}: {
  site: string;
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="ss-dash ss-dash-tool-page">
      {open ? (
        <button
          type="button"
          className="ss-dash-backdrop"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <aside className={open ? "ss-dash-side is-open" : "ss-dash-side"} aria-label="Dashboard">
        <div className="ss-dash-side-head">
          <BrandLogo href="/" size="sm" tone="dark" />
          <button
            type="button"
            className="ss-dash-side-close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X size={18} />
          </button>
        </div>
        <p className="ss-dash-side-title">Workspace</p>
        <nav className="ss-dash-side-nav" aria-label="Dashboard sections">
          <Link href="/account" className="ss-dash-side-link">
            Overview
          </Link>
          <Link href="/account" className="ss-dash-side-link is-active">
            Reports
          </Link>
          <Link href="/account" className="ss-dash-side-link">
            All tools
          </Link>
        </nav>
        <p className="ss-dash-side-title">This website</p>
        <p className="ss-dash-muted" style={{ padding: "0 12px" }}>
          {site}
        </p>
      </aside>
      <div className="ss-dash-main">
        <header className="ss-dash-top">
          <button
            type="button"
            className="ss-dash-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={18} />
          </button>
          <div className="ss-dash-site">
            <span className="ss-dash-site-dot" aria-hidden />
            <strong>{site}</strong>
            <em className="ss-dash-live">Live</em>
          </div>
          <Link href="/account" className="ss-dash-btn-ghost">
            Back to report
          </Link>
        </header>
        <div className="ss-dash-body">
          <div className="ss-dash-page-head">
            <div>
              <p className="ss-dash-crumb">Home · Reports · {title}</p>
              <h1>{title}</h1>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
