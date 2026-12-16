/** White-label weekly win digest preview (no outbound email until secrets). */

export type DigestWin = {
  type: "citation" | "diff" | "traffic" | "order";
  title: string;
  detail: string;
};

export type AgencyDigestPreview = {
  agencyName: string;
  clientDomain: string;
  weekLabel: string;
  logoPlaceholder: string;
  wins: DigestWin[];
  htmlPreview: string;
};

export function sampleAgencyDigest(opts?: {
  agencyName?: string;
  clientDomain?: string;
}): AgencyDigestPreview {
  const agencyName = opts?.agencyName ?? "Peakline Agency";
  const clientDomain = opts?.clientDomain ?? "shop.northline.example";
  const weekLabel = "Week of Dec 9–15, 2026";
  const wins: DigestWin[] = [
    {
      type: "citation",
      title: "New Perplexity citation",
      detail: "Waterproof trail under $150 — product URL cited",
    },
    {
      type: "diff",
      title: "Offer + FAQ schema shipped",
      detail: "GitHub PR #48 merged after human approve (Auto-approve OFF)",
    },
    {
      type: "traffic",
      title: "AI-referred sessions",
      detail: "+18% estimated AI referral sessions (sample)",
    },
    {
      type: "order",
      title: "Attributed orders",
      detail: "$1,840* sample until Shopify webhook bound",
    },
  ];

  const htmlPreview = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>${agencyName} · AI Win Digest</title></head>
<body style="font-family:Georgia,serif;background:#F2F6FC;color:#07111F;padding:24px">
  <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #C5D3E8;padding:28px">
    <p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#008CA3">${agencyName}</p>
    <h1 style="font-size:22px;margin:8px 0 4px">Weekly AI wins for ${clientDomain}</h1>
    <p style="color:#4A5B73;font-size:14px">${weekLabel}</p>
    <ul style="padding-left:18px;line-height:1.6;font-size:14px">
      ${wins.map((w) => `<li><strong>${w.title}</strong> — ${w.detail}</li>`).join("\n      ")}
    </ul>
    <p style="font-size:12px;color:#4A5B73;margin-top:24px">Powered by ShelfSEO · sample until email + live APIs are bound</p>
  </div>
</body>
</html>`;

  return {
    agencyName,
    clientDomain,
    weekLabel,
    logoPlaceholder: "/agency-logo.svg (upload TODO)",
    wins,
    htmlPreview,
  };
}
