export const legalPages = {
  "about": {
    slug: "about",
    title: "About ShelfSEO",
    description: "ShelfSEO is a New York City-based digital growth company. We help local businesses, startups, ecommerce brands, agencies, and established companies improve...",
    body: "ShelfSEO is a New York City-based digital growth company. We help local businesses, startups, ecommerce brands, agencies, and established companies improve SEO, websites, mobile apps, custom software, and AI systems. Our model is simple: diagnose clearly, price a fixed scope, get approval, deliver in a dashboard, and support what we ship.",
  },
  "privacy": {
    slug: "privacy",
    title: "Privacy policy",
    description: "ShelfSEO collects contact and project information you submit through forms, plus standard server logs needed to operate the website. We use this informatio...",
    body: "ShelfSEO collects contact and project information you submit through forms, plus standard server logs needed to operate the website. We use this information to respond to inquiries, deliver services, and improve our site. We do not sell personal information. Contact hello@shelfseo.com for privacy requests.",
  },
  "terms": {
    slug: "terms",
    title: "Terms of service",
    description: "By using shelfseo.com you agree to use the site lawfully and understand that published content is informational. Service engagements are governed by a writ...",
    body: "By using shelfseo.com you agree to use the site lawfully and understand that published content is informational. Service engagements are governed by a written proposal or service agreement. Website materials may change without notice.",
  },
  "cookies": {
    slug: "cookies",
    title: "Cookie policy",
    description: "ShelfSEO may use essential cookies for site functionality and optional analytics cookies to understand aggregate traffic. You can control cookies through y...",
    body: "ShelfSEO may use essential cookies for site functionality and optional analytics cookies to understand aggregate traffic. You can control cookies through your browser settings. Non-essential analytics are used only when enabled.",
  },
  "security": {
    slug: "security",
    title: "Security",
    description: "We use secure development practices, least-privilege access, and human approval before production deployments. Client credentials are handled through appro...",
    body: "We use secure development practices, least-privilege access, and human approval before production deployments. Client credentials are handled through approved secure channels. Report security concerns to hello@shelfseo.com.",
  },
  "data-processing": {
    slug: "data-processing",
    title: "Data processing",
    description: "When ShelfSEO processes customer or end-user data while delivering services, we act according to the written agreement and applicable instructions. We limi...",
    body: "When ShelfSEO processes customer or end-user data while delivering services, we act according to the written agreement and applicable instructions. We limit access to personnel who need it for delivery and support.",
  },
  "refund": {
    slug: "refund",
    title: "Refund policy",
    description: "Digital service fees for completed discovery, audits, and accepted milestones are generally non-refundable. If a scoped milestone cannot be delivered as ag...",
    body: "Digital service fees for completed discovery, audits, and accepted milestones are generally non-refundable. If a scoped milestone cannot be delivered as agreed, we will remediate or discuss a fair adjustment before further billing.",
  },
  "accessibility": {
    slug: "accessibility",
    title: "Accessibility",
    description: "ShelfSEO aims to make this website usable with assistive technologies and clear contrast. If you encounter an accessibility barrier, email hello@shelfseo.c...",
    body: "ShelfSEO aims to make this website usable with assistive technologies and clear contrast. If you encounter an accessibility barrier, email hello@shelfseo.com and we will work to address it.",
  },
  "service-agreement": {
    slug: "service-agreement",
    title: "Service agreement",
    description: "Projects begin after written scope, commercial terms, and kickoff. ShelfSEO delivers against the agreed milestones. Out-of-scope requests are handled throu...",
    body: "Projects begin after written scope, commercial terms, and kickoff. ShelfSEO delivers against the agreed milestones. Out-of-scope requests are handled through the project change policy. Client approval is required before production deployment unless otherwise agreed.",
  },
  "project-change": {
    slug: "project-change",
    title: "Project change policy",
    description: "Changes to scope, timeline, or deliverables require written confirmation and may adjust fees. We document change requests so budgets stay transparent and a...",
    body: "Changes to scope, timeline, or deliverables require written confirmation and may adjust fees. We document change requests so budgets stay transparent and approvals remain clear.",
  },
  "maintenance-policy": {
    slug: "maintenance-policy",
    title: "Maintenance policy",
    description: "Maintenance retainers cover the services listed in the active plan. Emergency work outside plan limits may be billed separately. Clients remain responsible...",
    body: "Maintenance retainers cover the services listed in the active plan. Emergency work outside plan limits may be billed separately. Clients remain responsible for providing timely access, content, and approvals.",
  },
} as const;

export type LegalSlug = keyof typeof legalPages;
