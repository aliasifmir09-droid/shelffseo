"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function OnboardingForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initialUrl = params.get("url") || "https://example.com";

  const [url, setUrl] = useState(initialUrl);
  const [country, setCountry] = useState("US");
  const [language, setLanguage] = useState("en");
  const [device, setDevice] = useState("desktop");
  const [business, setBusiness] = useState("ecommerce");

  function start(e: React.FormEvent) {
    e.preventDefault();
    const withProto = /^https?:\/\//i.test(url.trim())
      ? url.trim()
      : `https://${url.trim()}`;
    const q = new URLSearchParams({
      url: withProto,
      country,
      language,
      device,
      business,
    });
    router.push(`/scan?${q.toString()}`);
  }

  return (
    <form
      onSubmit={start}
      className="mt-8 space-y-5 rounded-2xl border border-[var(--ss-border)] bg-white p-6 shadow-[0_1px_0_rgba(16,24,40,0.04)]"
    >
      <div>
        <label className="text-xs font-semibold text-[var(--ss-slate)]">
          Website
        </label>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="mt-1 h-11 w-full rounded-xl border border-[var(--ss-border)] px-3 text-sm focus:border-[var(--ss-brand)] focus:outline-none"
          required
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Country">
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="h-11 w-full rounded-xl border border-[var(--ss-border)] px-3 text-sm"
          >
            <option value="US">United States</option>
            <option value="GB">United Kingdom</option>
            <option value="CA">Canada</option>
            <option value="AU">Australia</option>
          </select>
        </Field>
        <Field label="Language">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="h-11 w-full rounded-xl border border-[var(--ss-border)] px-3 text-sm"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </Field>
        <Field label="Device">
          <select
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            className="h-11 w-full rounded-xl border border-[var(--ss-border)] px-3 text-sm"
          >
            <option value="desktop">Desktop</option>
            <option value="mobile">Mobile</option>
          </select>
        </Field>
        <Field label="Business type">
          <select
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            className="h-11 w-full rounded-xl border border-[var(--ss-border)] px-3 text-sm"
          >
            <option value="ecommerce">Ecommerce / Shopify</option>
            <option value="saas">SaaS</option>
            <option value="agency">Agency</option>
            <option value="local">Multi-location / local</option>
          </select>
        </Field>
      </div>
      <p className="rounded-xl bg-[var(--ss-canvas)] px-3 py-2 text-xs text-[var(--ss-slate)]">
        Next: connect Search Console, Analytics, Shopify, or GitHub is optional
        after your first report. Auto-approve stays OFF.
      </p>
      <button
        type="submit"
        className="h-11 w-full rounded-xl bg-[var(--ss-brand)] text-sm font-semibold text-white hover:bg-[#1D4ED8]"
      >
        Start crawl
      </button>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-[var(--ss-slate)]">
        {label}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
