/** Site-wide configuration. Values that differ per environment come from env vars. */
export const site = {
  name: "KnowHisWords",
  domain: "knowhiswords.com",
  tagline: "Understand the Bible, one verse at a time.",
  description:
    "Choose any verse of the Bible and read it in the World English Bible, with a plain-English explanation, a version for children, its historical context and how it applies to everyday life.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  contactEmail: "hello@knowhiswords.com",
  translation: {
    name: "World English Bible",
    short: "WEB",
    note: "The World English Bible is in the public domain.",
  },
  /**
   * Demo mode shows the "Preview as" bar and simulates sign-in and payment.
   * Turn it off once real authentication and billing are connected.
   */
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
} as const;

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
