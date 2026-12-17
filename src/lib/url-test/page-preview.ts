/** SERP + Open Graph / Twitter card preview for the free SEO report. */

export type PagePreview = {
  title: string;
  description: string;
  displayUrl: string;
  canonical: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  twitterCard: string | null;
  source: "live" | "sample";
  titleChars: number;
  descriptionChars: number;
  titleOk: boolean;
  descriptionOk: boolean;
  ogComplete: boolean;
  notes: string[];
};

const TITLE_SOFT_MAX = 60;
const DESC_SOFT_MAX = 160;

function truncateForSerp(text: string, softMax: number): string {
  if (text.length <= softMax) return text;
  const cut = text.slice(0, softMax - 1).replace(/\s+\S*$/, "");
  return `${cut || text.slice(0, softMax - 1)}…`;
}

export function buildPagePreview(input: {
  url: string;
  title?: string | null;
  description?: string | null;
  canonical?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  twitterCard?: string | null;
  source: "live" | "sample";
}): PagePreview {
  let hostname = "example.com";
  let path = "/";
  try {
    const u = new URL(input.url);
    hostname = u.hostname.replace(/^www\./, "");
    path = u.pathname || "/";
  } catch {
    /* keep defaults */
  }

  const pathLabel =
    path.length > 1
      ? path
          .split("/")
          .filter(Boolean)
          .slice(0, 3)
          .map((s) => s.replace(/[-_]/g, " "))
          .join(" · ")
      : "Home";

  const title =
    (input.title || "").trim() ||
    (input.source === "sample"
      ? `${hostname} — ${pathLabel}`
      : "(missing title)");
  const description =
    (input.description || "").trim() ||
    (input.source === "sample"
      ? `Sample meta description for ${hostname}. Live DataForSEO fills real title/description when secrets are bound.`
      : "(missing meta description)");

  const ogTitle = input.ogTitle?.trim() || null;
  const ogDescription = input.ogDescription?.trim() || null;
  const ogImage = input.ogImage?.trim() || null;
  const twitterCard = input.twitterCard?.trim() || null;

  const titleChars = title.startsWith("(") ? 0 : title.length;
  const descriptionChars = description.startsWith("(")
    ? 0
    : description.length;
  const titleOk = titleChars >= 30 && titleChars <= TITLE_SOFT_MAX;
  const descriptionOk =
    descriptionChars >= 70 && descriptionChars <= DESC_SOFT_MAX;
  const ogComplete = Boolean(ogTitle && ogDescription && ogImage);

  const notes: string[] = [];
  if (input.source === "sample") {
    notes.push(
      "Sample preview — bind DataForSEO for live title/description from the page.",
    );
  }
  if (!titleOk && titleChars > 0) {
    notes.push(
      titleChars < 30
        ? "Title is short — aim ~30–60 characters for SERP clarity."
        : "Title may truncate in Google (~60 character soft limit).",
    );
  }
  if (!descriptionOk && descriptionChars > 0) {
    notes.push(
      descriptionChars < 70
        ? "Meta description is thin — aim ~70–160 characters."
        : "Meta description may truncate (~160 character soft limit).",
    );
  }
  if (!ogComplete) {
    notes.push(
      "Open Graph incomplete — add og:title, og:description, and og:image for share previews.",
    );
  }
  if (!twitterCard) {
    notes.push("No twitter:card detected — cards fall back to Open Graph.");
  }

  return {
    title,
    description,
    displayUrl: `https://${hostname}${path === "/" ? "" : path}`,
    canonical: input.canonical || null,
    ogTitle,
    ogDescription,
    ogImage,
    twitterCard,
    source: input.source,
    titleChars,
    descriptionChars,
    titleOk,
    descriptionOk,
    ogComplete,
    notes,
  };
}

export function serpTitleDisplay(preview: PagePreview): string {
  return truncateForSerp(preview.title, TITLE_SOFT_MAX);
}

export function serpDescriptionDisplay(preview: PagePreview): string {
  return truncateForSerp(preview.description, DESC_SOFT_MAX);
}

/** Deterministic sample OG gaps for demo hosts (honest — not a live fetch). */
export function samplePagePreview(url: string): PagePreview {
  let hostname = "example.com";
  try {
    hostname = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    /* keep */
  }
  return buildPagePreview({
    url,
    title: `${hostname} | Professional services`,
    description: `Welcome to ${hostname}. Explore services, get a free quote, and see how we help businesses grow online across the United States.`,
    canonical: url,
    ogTitle: null,
    ogDescription: null,
    ogImage: null,
    twitterCard: null,
    source: "sample",
  });
}
