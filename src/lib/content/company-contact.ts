/**
 * Public contact details for ShelfSEO.
 * Defaults match the shared NYC HQ address (same as Petshiwu) and live business phone.
 * Env vars can still override in production if needed.
 */

const DEFAULT_PHONE = "9174605550";
const DEFAULT_ADDRESS = "37-68 74th St, Jackson Heights, NY 11372";

function digitsOnly(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function formatUsPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return raw.trim();
}

const phoneRaw = process.env.NEXT_PUBLIC_BUSINESS_PHONE || DEFAULT_PHONE;
const phoneDigits = digitsOnly(phoneRaw);
const telHref = phoneDigits.startsWith("+")
  ? `tel:${phoneDigits}`
  : phoneDigits.length === 10
    ? `tel:+1${phoneDigits}`
    : `tel:${phoneDigits}`;

export const companyContact = {
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "hello@shelfseo.com",
  phone: formatUsPhone(phoneRaw),
  phoneHref: telHref,
  addressLine: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || DEFAULT_ADDRESS,
  streetAddress: "37-68 74th St",
  addressLocality: "Jackson Heights",
  addressRegion: "NY",
  postalCode: "11372",
  addressCountry: "US",
  hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "Weekdays · by appointment (ET)",
  responseTime:
    process.env.NEXT_PUBLIC_RESPONSE_TIME ||
    "Request a call — we contact you within one business day (ET). No self-serve meeting links.",
  /** Optional legacy calendar URLs — unused; ShelfSEO calls leads instead. */
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL || "",
  calendarEmbed: process.env.NEXT_PUBLIC_CALENDAR_EMBED || "",
  locationStatement:
    process.env.NEXT_PUBLIC_SERVICE_AREA ||
    "HQ: 37-68 74th St, Jackson Heights, NY 11372 · Serving businesses across the United States",
};

export function hasLivePhone() {
  return Boolean(companyContact.phone.trim());
}

/** Always false — product choice: call-back only, no visitor booking calendar. */
export function hasLiveCalendar() {
  return false;
}
