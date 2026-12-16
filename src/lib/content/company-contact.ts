/**
 * Public contact details. Set via env for live acquisition.
 * Never publish 555 placeholders — leave blank until real values exist.
 */
export const companyContact = {
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "hello@shelfseo.com",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "",
  phoneHref: process.env.NEXT_PUBLIC_BUSINESS_PHONE
    ? `tel:${process.env.NEXT_PUBLIC_BUSINESS_PHONE.replace(/[^\d+]/g, "")}`
    : "mailto:hello@shelfseo.com",
  addressLine: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "",
  hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "Weekdays · by appointment (ET)",
  responseTime:
    process.env.NEXT_PUBLIC_RESPONSE_TIME ||
    "We respond to new project inquiries within one business day (ET).",
  /** Calendly, Cal.com, or HubSpot Meetings URL */
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL || "",
  calendarEmbed: process.env.NEXT_PUBLIC_CALENDAR_EMBED || "",
  locationStatement:
    process.env.NEXT_PUBLIC_SERVICE_AREA ||
    "Headquarters: New York, NY · Serving businesses across the United States",
};

export function hasLivePhone() {
  return Boolean(companyContact.phone.trim());
}

export function hasLiveCalendar() {
  return Boolean(companyContact.calendarUrl.trim() || companyContact.calendarEmbed.trim());
}
