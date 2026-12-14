import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/not-found-content";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** For notFound() inside the site, e.g. an invalid verse: the site layout already supplies header and footer. */
export default function SiteNotFound() {
  return <NotFoundContent />;
}
