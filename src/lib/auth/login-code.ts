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
