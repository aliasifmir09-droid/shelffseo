/** Visual proof card from fetched HTML — not a rendered browser screenshot. */

export type PageSnapshot = {
  mode: "live" | "demo";
  title: string | null;
  h1: string | null;
  description: string | null;
  ogImage: string | null;
  fetchedAt: string;
  note: string;
};

function attr(tag: string, name: string): string | null {
  const re = new RegExp(
    `${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i",
  );
  const m = tag.match(re);
  return m ? m[1] ?? m[2] ?? m[3] ?? null : null;
}

export function buildPageSnapshot(input: {
  html: string;
  pageUrl: string;
  mode: "live" | "demo";
}): PageSnapshot {
  const title =
    input.html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
      ?.replace(/\s+/g, " ")
      .trim() || null;

  const h1 =
    input.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
      ?.replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim() || null;

  let description: string | null = null;
  const metaDesc = input.html.match(
    /<meta[^>]+name=["']description["'][^>]*>/i,
  );
  if (metaDesc) description = attr(metaDesc[0], "content");

  let ogImage: string | null = null;
  const ogRe =
    /<meta[^>]+property=["']og:image["'][^>]*>/gi;
  let om: RegExpExecArray | null;
  while ((om = ogRe.exec(input.html))) {
    const content = attr(om[0], "content");
    if (content) {
      try {
        ogImage = new URL(content, input.pageUrl).toString();
      } catch {
        ogImage = content;
      }
      break;
    }
  }

  return {
    mode: input.mode,
    title,
    h1,
    description,
    ogImage,
    fetchedAt: new Date().toISOString(),
    note:
      input.mode === "live"
        ? "Snapshot from fetched HTML + og:image (not a full browser screenshot)."
        : "Sample snapshot — live hosts show fetched title/H1/og:image.",
  };
}

export function samplePageSnapshot(pageUrl: string): PageSnapshot {
  let host = "website";
  try {
    host = new URL(pageUrl).hostname;
  } catch {
    /* keep */
  }
  return {
    mode: "demo",
    title: `${host} | Sample page title`,
    h1: `Welcome to ${host}`,
    description: `Sample meta description for ${host}.`,
    ogImage: null,
    fetchedAt: new Date().toISOString(),
    note: "Sample snapshot — no rendered screenshot invented for demo hosts.",
  };
}
