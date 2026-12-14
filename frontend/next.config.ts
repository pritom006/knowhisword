import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self)" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

/**
 * While demo mode is on (same rule as `site.demoMode`), the site holds sample content and a role
 * switcher, so every response asks search engines not to index it. This is decided at build time;
 * setting NEXT_PUBLIC_DEMO_MODE=false and redeploying removes the header.
 */
const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
const demoHeaders = demoMode ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : [];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: [...securityHeaders, ...demoHeaders] }];
  },
};

export default nextConfig;
