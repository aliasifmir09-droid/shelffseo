const intents = [
  "Google rankings",
  "AI answer citations",
  "technical SEO fixes",
  "schema + entities",
  "local pack visibility",
  "query → page mapping",
  "Detected → Verified",
  "ChatGPT / Perplexity / Gemini",
  "organic keyword growth",
  "websites built to be found",
];

/**
 * Continuous scrolling intent strip — dual tracks for denser liveliness.
 */
export function IntentMarquee() {
  const row = [...intents, ...intents];
  return (
    <div className="ss-marquee border-y border-white/10 bg-[var(--ss-near-black)] text-white" aria-hidden>
      <div className="ss-marquee-track">
        {row.map((intent, index) => (
          <span key={`a-${intent}-${index}`} className="ss-marquee-item">
            <span className="ss-marquee-dot" />
            {intent}
          </span>
        ))}
      </div>
      <div className="ss-marquee-track ss-marquee-track-reverse mt-2">
        {row.map((intent, index) => (
          <span key={`b-${intent}-${index}`} className="ss-marquee-item">
            <span className="ss-marquee-dot ss-marquee-dot-teal" />
            {intent}
          </span>
        ))}
      </div>
    </div>
  );
}
