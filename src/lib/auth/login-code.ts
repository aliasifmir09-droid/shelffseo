export function loginCodeFromText(text: string) {
  const raw = text.trim();
  if (!raw) return "";
  if (/^\d{6}$/.test(raw)) return raw;

  const fromLink = raw.match(/copy-code(?:\?[^#\s]*code=|#)(\d{6})/i);
  if (fromLink?.[1]) return fromLink[1];

  const labeled = raw.match(
    /(?:login code|your code|code is|code)[:\s#-]*(\d{6})\b/i,
  );
  if (labeled?.[1]) return labeled[1];

  const lines = raw
    .split(/\n/)
    .map((line) => line.trim())
    .filter((line) => /^\d{6}$/.test(line));
  if (lines.length === 1) return lines[0];

  const groups = [...raw.matchAll(/(?:^|[^\d])(\d{6})(?!\d)/g)].map(
    (match) => match[1],
  );
  return groups.length === 1 ? groups[0] : "";
}

export function loginCodeFromLocation(location: {
  hash: string;
  search: string;
}) {
  const query = new URLSearchParams(location.search).get("code") || "";
  const hash = location.hash.replace(/^#/, "");
  return loginCodeFromText(query) || loginCodeFromText(hash);
}

export async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
}
