/** Full-spectrum AI engine visibility matrix (sample until live probes). */

export type EnginePresence = "cited" | "mentioned" | "missing" | "unknown";

export type EngineRow = {
  engine: string;
  surface: string;
  presence: EnginePresence;
  rivalWins: string;
  action: string;
};

export const AI_ENGINE_MATRIX_SAMPLE: EngineRow[] = [
  {
    engine: "ChatGPT",
    surface: "Answers / shopping",
    presence: "mentioned",
    rivalWins: "shop.salomon.example",
    action: "Constraint titles + Offer schema",
  },
  {
    engine: "Gemini",
    surface: "AI Mode / answers",
    presence: "missing",
    rivalWins: "www.hoka.example",
    action: "ReturnPolicy + Merchant facts",
  },
  {
    engine: "Perplexity",
    surface: "Citations",
    presence: "cited",
    rivalWins: "—",
    action: "Keep AXP /llms.txt fresh",
  },
  {
    engine: "Google AI Overviews",
    surface: "US Search",
    presence: "mentioned",
    rivalWins: "roundup.example",
    action: "FAQPage on Overview queries",
  },
  {
    engine: "Claude",
    surface: "Answers",
    presence: "missing",
    rivalWins: "lasportiva.example",
    action: "Public spec page + citations",
  },
  {
    engine: "Microsoft Copilot",
    surface: "Bing / Copilot",
    presence: "unknown",
    rivalWins: "shop.salomon.example",
    action: "Brand facts + LocalBusiness",
  },
  {
    engine: "Google AI Mode",
    surface: "Search AI Mode",
    presence: "missing",
    rivalWins: "www.hoka.example",
    action: "Shopping feed readiness",
  },
  {
    engine: "DeepSeek",
    surface: "Answers",
    presence: "missing",
    rivalWins: "—",
    action: "llms.txt + clear Product JSON-LD",
  },
  {
    engine: "Grok",
    surface: "Answers",
    presence: "mentioned",
    rivalWins: "shop.salomon.example",
    action: "Hallucination guard overrides",
  },
  {
    engine: "Meta AI",
    surface: "Answers",
    presence: "unknown",
    rivalWins: "www.hoka.example",
    action: "Off-site citation seeding",
  },
];

export function matrixScore(rows: EngineRow[] = AI_ENGINE_MATRIX_SAMPLE) {
  const weight = { cited: 10, mentioned: 5, missing: 0, unknown: 2 };
  const total = rows.reduce((sum, r) => sum + weight[r.presence], 0);
  return Math.round((total / (rows.length * 10)) * 100);
}
