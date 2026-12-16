import type { AutopilotStep } from "@/components/workspace/autopilot-runner-panel";

/** Queued sample plan — never invents payment keys or live secrets. */
export function buildAutopilotSampleSteps(prompt: string): AutopilotStep[] {
  const short =
    prompt.length > 72 ? `${prompt.slice(0, 69).trim()}…` : prompt.trim();

  return [
    {
      id: "ap-code-page",
      domain: "code",
      title: "Scaffold modern product landing structure",
      detail: `Generate semantic page sections from: “${short}”. Bind commercial fields to live props only.`,
      state: "pending",
    },
    {
      id: "ap-seo-schema",
      domain: "seo",
      title: "Fix Product JSON-LD + metadata gaps",
      detail:
        "Ship Product/Offer schema and title/description from storefront props—omit unverified return windows.",
      state: "pending",
      todoNote:
        "Bind returnWindowDays from policy CMS before adding MerchantReturnPolicy.",
    },
    {
      id: "ap-seo-ucp",
      domain: "seo",
      title: "Add /.well-known/ucp readiness profile",
      detail:
        "Create UCP 2026-01-11 shopping service boilerplate with null endpoints until store config is confirmed.",
      state: "pending",
      todoNote:
        "Confirm REST/MCP/A2A base URL and real PSP handler IDs — never invent keys.",
    },
    {
      id: "ap-python-audit",
      domain: "python",
      title: "Run Python schema/props validator",
      detail:
        "Execute ShelfSEO helper script to validate JSON-LD against ground-truth catalog export.",
      state: "pending",
    },
    {
      id: "ap-deploy-preview",
      domain: "deploy",
      title: "Prepare preview deploy (approval required)",
      detail:
        "Stage preview build. Live production deploy always pauses for explicit human approval.",
      state: "pending",
      previewUrl: "https://shelfseo.com/workspace?preview=1",
      todoNote:
        "Auto-approve never covers production deploy or missing secrets.",
    },
  ];
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Simulate ordered execution. Safe steps may auto-complete when
 * autoApproveSafeSteps is true; deploy always awaits approval unless
 * the caller later approves. TODO steps stay marked todo.
 */
export async function runAutopilotSimulation(
  steps: AutopilotStep[],
  autoApproveSafeSteps: boolean,
  onUpdate: (next: AutopilotStep[]) => void,
): Promise<AutopilotStep[]> {
  let current: AutopilotStep[] = steps.map((s) => ({
    ...s,
    state: "pending",
  }));
  onUpdate(current);

  for (let i = 0; i < current.length; i++) {
    const step = current[i];
    current = current.map((s, idx) =>
      idx === i ? { ...s, state: "running" as const } : s,
    );
    onUpdate(current);
    await sleep(650);

    if (step.domain === "deploy") {
      current = current.map((s, idx) =>
        idx === i ? { ...s, state: "awaiting_approval" as const } : s,
      );
      onUpdate(current);
      break;
    }

    if (step.todoNote && !autoApproveSafeSteps) {
      // Surface TODO clearly; still mark done for the safe file scaffold.
      current = current.map((s, idx) =>
        idx === i
          ? {
              ...s,
              state: "done" as const,
              detail: `${s.detail} TODO markers left in place (Auto-approve OFF).`,
            }
          : s,
      );
    } else if (step.todoNote && autoApproveSafeSteps) {
      current = current.map((s, idx) =>
        idx === i
          ? {
              ...s,
              state: "todo" as const,
              detail: `${s.detail} Safe steps advanced, but this TODO still blocks inventing secrets.`,
            }
          : s,
      );
    } else {
      current = current.map((s, idx) =>
        idx === i ? { ...s, state: "done" as const } : s,
      );
    }
    onUpdate(current);
  }

  return current;
}
