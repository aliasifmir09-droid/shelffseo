const intents = [
  "same-day flower delivery",
  "private jet charter",
  "business card printing",
  "pet supplies online",
  "local SEO NYC",
  "AI answer visibility",
  "Detected → Verified",
  "websites built to be found",
];

/**
 * Continuous scrolling intent strip — decorative, aria-hidden duplicate for seamless loop.
 */
export function IntentMarquee() {
  const row = [...intents, ...intents];
  return (
    <div className="ss-marquee border-y border-white/10 bg-[var(--ss-near-black)] text-white" aria-hidden>
      <div className="ss-marquee-track">
        {row.map((intent, index) => (
          <span key={`${intent}-${index}`} className="ss-marquee-item">
            <span className="ss-marquee-dot" />
            {intent}
          </span>
        ))}
      </div>
    </div>
  );
}
