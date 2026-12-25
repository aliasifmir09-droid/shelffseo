import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
      "connect-src 'self' https:",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/free-url-test",
        destination: "/free-seo-checker",
        permanent: true,
      },
      {
        source: "/free-seo-report",
        destination: "/free-seo-checker",
        permanent: true,
      },
      {
        source: "/dashboard",
        destination: "/account",
        permanent: false,
      },
      {
        source: "/dashboard/:path*",
        destination: "/account",
        permanent: false,
      },
      // Canonical winners for overlapping commercial intents (audit P1).
      { source: "/seo/enterprise-seo", destination: "/enterprise-seo", permanent: true },
      { source: "/seo/ecommerce-seo", destination: "/ecommerce-seo", permanent: true },
      { source: "/seo/saas-seo", destination: "/saas-seo", permanent: true },
      { source: "/seo/b2b-seo", destination: "/b2b-seo", permanent: true },
      { source: "/seo/ai-search-visibility", destination: "/ai-search-visibility", permanent: true },
      { source: "/seo/nyc-local-seo", destination: "/nyc-local-seo", permanent: true },
      { source: "/seo/national-seo", destination: "/national-seo", permanent: true },
      { source: "/seo/shopify-seo", destination: "/shopify-seo", permanent: true },
      { source: "/seo/wordpress-seo", destination: "/wordpress-seo", permanent: true },
      { source: "/seo/google-business-profile", destination: "/google-business-profile", permanent: true },
      {
        source: "/websites/website-redesign",
        destination: "/website-redesign",
        permanent: true,
      },
      { source: "/websites/shopify-websites", destination: "/shopify-website-design", permanent: true },
      { source: "/websites/wordpress-websites", destination: "/wordpress-website", permanent: true },
      // Retired /company/[slug] knowledge pages. /company itself stays live.
      {
        source: "/company/:slug",
        destination: "/about",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
