import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/free-url-test",
        destination: "/free-seo-report",
        permanent: true,
      },
      // Canonical winners for overlapping commercial intents (audit P1).
      { source: "/seo/enterprise-seo", destination: "/enterprise-seo", permanent: true },
      { source: "/seo/ecommerce-seo", destination: "/ecommerce-seo", permanent: true },
      { source: "/seo/saas-seo", destination: "/saas-seo", permanent: true },
      { source: "/seo/b2b-seo", destination: "/b2b-seo", permanent: true },
      { source: "/seo/ai-search-visibility", destination: "/ai-search-visibility", permanent: true },
      { source: "/seo/nyc-local-seo", destination: "/nyc-local-seo", permanent: true },
      { source: "/seo/national-seo", destination: "/national-seo", permanent: true },
      {
        source: "/websites/website-redesign",
        destination: "/website-redesign",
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
